// Popup script for Ad Blocker Popup Remover
document.addEventListener('DOMContentLoaded', function() {
    const manualRemoveBtn = document.getElementById('manualRemove');
    const counterElement = document.getElementById('counter');
    
    // Initialize popup
    initPopup();
    
    // Manual popup removal button
    manualRemoveBtn.addEventListener('click', function() {
        manualRemoveBtn.textContent = '🔍 Checking...';
        manualRemoveBtn.disabled = true;
        
        // Execute content script to manually check for popups
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            chrome.scripting.executeScript({
                target: {tabId: tabs[0].id},
                function: manualPopupCheck
            }, function() {
                manualRemoveBtn.textContent = '🔍 Manual Popup Check';
                manualRemoveBtn.disabled = false;
            });
        });
    });
    
    function initPopup() {
        // Get popup removal count from storage
        chrome.storage.local.get(['popupCount'], function(result) {
            const count = result.popupCount || 0;
            counterElement.textContent = count;
        });
        
        // Listen for messages from content script
        chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
            if (request.action === 'popupRemoved') {
                // Update counter
                chrome.storage.local.get(['popupCount'], function(result) {
                    const newCount = (result.popupCount || 0) + 1;
                    chrome.storage.local.set({popupCount: newCount}, function() {
                        counterElement.textContent = newCount;
                    });
                });
            }
        });
    }
});

// Function to be injected into the page for manual popup checking
function manualPopupCheck() {
    // Common selectors for ad blocker detection popups
    const popupSelectors = [
        '[id*="admiral"]',
        '[class*="admiral"]',
        '[data-admiral]',
        '.admiral-overlay',
        '.admiral-popup',
        '[id*="adblock"]',
        '[class*="adblock"]',
        '[id*="ad-block"]',
        '[class*="ad-block"]',
        '[id*="adblocker"]',
        '[class*="adblocker"]',
        '.overlay[style*="position: fixed"]',
        '.popup[style*="position: fixed"]',
        '.modal[style*="position: fixed"]',
        '[style*="position: fixed"][style*="z-index: 999"]',
        '[style*="position: fixed"][style*="z-index: 1000"]'
    ];
    
    let removedCount = 0;
    
    // Check for elements with specific selectors
    popupSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            if (element && element.parentNode) {
                element.style.display = 'none';
                element.remove();
                removedCount++;
            }
        });
    });
    
    // Additional checks for text-based detection
    const allElements = document.querySelectorAll('*');
    allElements.forEach(element => {
        const style = window.getComputedStyle(element);
        const elementStyle = element.style;
        
        // Check for fixed position overlays with high z-index
        if ((style.position === 'fixed' || elementStyle.position === 'fixed') &&
            (parseInt(style.zIndex) > 100 || parseInt(elementStyle.zIndex) > 100)) {
            
            // Check for ad blocker related text
            const text = element.textContent.toLowerCase();
            if (text.includes('adblocker') || 
                text.includes('ad blocker') ||
                text.includes('disable your adblocker') ||
                text.includes('it looks like you are using an adblocker') ||
                text.includes('powered by') ||
                text.includes('admiral')) {
                
                if (element && element.parentNode) {
                    element.style.display = 'none';
                    element.remove();
                    removedCount++;
                }
            }
        }
    });
    
    // Notify popup about removed elements
    if (removedCount > 0) {
        chrome.runtime.sendMessage({
            action: 'popupRemoved',
            count: removedCount
        });
        
        // Show notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 10000;
            font-family: Arial, sans-serif;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        `;
        notification.textContent = `Removed ${removedCount} popup(s)!`;
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
} 