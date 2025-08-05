# Ad Blocker Popup Remover Chrome Extension

A Chrome extension that automatically detects and removes ad blocker detection popups and overlays from websites.

## Features

- 🛡️ **Automatic Detection**: Continuously monitors for ad blocker detection popups
- 🎯 **Smart Targeting**: Specifically targets Admiral and other common ad blocker detection services
- ⚡ **Real-time Removal**: Removes popups as soon as they appear
- 🔍 **Manual Check**: Button to manually trigger popup detection and removal
- 📊 **Statistics**: Tracks how many popups have been removed
- 🎨 **Beautiful UI**: Modern, gradient-based popup interface

## Installation

### Method 1: Load as Unpacked Extension (Recommended)

1. **Download the Extension**
   - Download all files from this directory
   - Extract them to a folder on your computer

2. **Create Icons** (Required)
   - Create three icon files: `icon16.png`, `icon48.png`, and `icon128.png`
   - You can use any image editor (Paint, GIMP, Photoshop, Canva)
   - Use a simple shield or block symbol design
   - Save them in the extension directory

3. **Load in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the folder containing your extension files
   - The extension should now appear in your extensions list

4. **Enable the Extension**
   - Click the toggle switch to enable the extension
   - The extension icon should appear in your Chrome toolbar

### Method 2: Create Icons Online

If you don't have an image editor, you can create simple icons online:

1. Go to [Canva](https://canva.com) or [Figma](https://figma.com)
2. Create a new design with dimensions 16x16, 48x48, and 128x128 pixels
3. Add a simple shield or block symbol
4. Download as PNG and rename to the required filenames

## How It Works

The extension uses multiple detection methods:

1. **CSS Selector Detection**: Looks for elements with Admiral-related classes and IDs
2. **Text-based Detection**: Searches for common ad blocker detection phrases
3. **Position-based Detection**: Identifies fixed-position overlays with high z-index
4. **DOM Monitoring**: Watches for dynamically added popup elements

## Usage

### Automatic Mode
- The extension works automatically once enabled
- It will continuously monitor and remove popups in the background
- No user interaction required

### Manual Mode
- Click the extension icon in the toolbar
- Click "Manual Popup Check" to trigger immediate detection
- View statistics of removed popups

## Supported Popup Types

The extension specifically targets:

- **Admiral** ad blocker detection service
- Generic ad blocker detection popups
- Overlays with "disable your adblocker" messages
- Fixed-position modals with high z-index
- Popups containing Admiral branding

## Troubleshooting

### Extension Not Working
1. Make sure the extension is enabled in `chrome://extensions/`
2. Check that all icon files are present and properly named
3. Refresh the webpage you're testing on
4. Try the manual popup check button

### Popups Still Appearing
1. Some websites may use advanced detection methods
2. Try refreshing the page
3. Use the manual check button
4. The extension may need updates for new detection methods

### Icons Not Showing
1. Ensure all three icon files exist: `icon16.png`, `icon48.png`, `icon128.png`
2. Check that the files are actual PNG images, not text files
3. Reload the extension in `chrome://extensions/`

## Privacy

This extension:
- Only runs on websites you visit
- Does not collect or transmit any personal data
- Does not track your browsing history
- Only removes popup elements from the page

## Technical Details

- **Manifest Version**: 3 (Latest Chrome extension standard)
- **Permissions**: 
  - `activeTab`: Access to current tab
  - `scripting`: Execute scripts in tabs
  - `storage`: Store popup removal statistics
- **Content Script**: Automatically injected on all websites
- **Popup Interface**: Modern HTML/CSS/JavaScript interface

## Updates

To update the extension:
1. Download the latest version
2. Replace the old files with new ones
3. Go to `chrome://extensions/`
4. Click the refresh icon on the extension
5. The extension will reload with the latest version

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Ensure all files are properly named and in the correct directory
3. Try disabling and re-enabling the extension
4. Check that the website you're testing on isn't using new detection methods

## License

This extension is provided as-is for personal use. Feel free to modify and distribute as needed. 