// Ad Blocker Popup Remover Content Script
(function() {
    'use strict';

    // Common selectors for ad blocker detection popups
    const popupSelectors = [
        // Admiral (common ad blocker detection service)
        '[id*="admiral"]',
        '[class*="admiral"]',
        '[data-admiral]',
        '.admiral-overlay',
        '.admiral-popup',
        
        // Generic ad blocker detection patterns
        '[id*="adblock"]',
        '[class*="adblock"]',
        '[id*="ad-block"]',
        '[class*="ad-block"]',
        '[id*="adblocker"]',
        '[class*="adblocker"]',
        
        // Common overlay patterns
        '.overlay[style*="position: fixed"]',
        '.popup[style*="position: fixed"]',
        '.modal[style*="position: fixed"]',
        '[style*="position: fixed"][style*="z-index: 999"]',
        '[style*="position: fixed"][style*="z-index: 1000"]',
        
        // Text-based detection
        'div:contains("adblocker")',
        'div:contains("ad blocker")',
        'div:contains("disable your adblocker")',
        'div:contains("It looks like you are using an adblocker")',
        
        // Admiral specific text patterns
        'div:contains("POWERED BY")',
        'div:contains("Admiral")'
    ];

    // Function to check if element contains specific text
    function containsText(element, text) {
        return element.textContent.toLowerCase().includes(text.toLowerCase());
    }

    // Function to remove popup elements
    function removePopup(element) {
        if (element && element.parentNode) {
            element.style.display = 'none';
            element.remove();
            console.log('Ad Blocker Popup Remover: Removed popup element');
        }
    }

    // Function to check and remove popups
    function checkAndRemovePopups() {
        // Check for elements with specific selectors
        popupSelectors.forEach(selector => {
            if (selector.includes(':contains')) {
                // Handle text-based selectors
                const text = selector.match(/:contains\("([^"]+)"\)/)[1];
                const allElements = document.querySelectorAll('div, section, article, aside');
                allElements.forEach(element => {
                    if (containsText(element, text)) {
                        // Check if it looks like a popup (fixed position, overlay, etc.)
                        const style = window.getComputedStyle(element);
                        if (style.position === 'fixed' || 
                            style.zIndex > 100 || 
                            element.style.position === 'fixed' ||
                            element.style.zIndex > 100) {
                            removePopup(element);
                        }
                    }
                });
            } else {
                // Handle regular CSS selectors
                const elements = document.querySelectorAll(selector);
                elements.forEach(removePopup);
            }
        });

        // Additional checks for common popup patterns
        const allElements = document.querySelectorAll('*');
        allElements.forEach(element => {
            const style = window.getComputedStyle(element);
            const elementStyle = element.style;
            
            // Check for fixed position overlays with high z-index
            if ((style.position === 'fixed' || elementStyle.position === 'fixed') &&
                (parseInt(style.zIndex) > 100 || parseInt(elementStyle.zIndex) > 100)) {
                
                // Check for ad blocker related text
                if (containsText(element, 'adblocker') || 
                    containsText(element, 'ad blocker') ||
                    containsText(element, 'disable your adblocker') ||
                    containsText(element, 'It looks like you are using an adblocker') ||
                    containsText(element, 'POWERED BY') ||
                    containsText(element, 'Admiral')) {
                    removePopup(element);
                }
            }
        });
    }

    // Function to handle dynamic content
    function observeDOM() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    // Check for new popups when DOM changes
                    setTimeout(checkAndRemovePopups, 100);
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Initialize the popup remover
    function init() {
        // Initial check
        checkAndRemovePopups();
        
        // Set up periodic checks
        setInterval(checkAndRemovePopups, 2000);
        
        // Observe DOM changes
        observeDOM();
        
        // Additional check after page load
        window.addEventListener('load', function() {
            setTimeout(checkAndRemovePopups, 1000);
        });
        
        console.log('Ad Blocker Popup Remover: Extension loaded and active');
    }

    // Start the extension when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(); 