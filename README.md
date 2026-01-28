# LazyFill - Chrome Extension

> 😴 Autofiller to help QA and developers work faster

LazyFill is a smart form autofiller Chrome extension designed to speed up testing and development workflows. It allows you to create profiles with predefined values and quickly fill forms with a single click or keyboard shortcut.

## Features

### 🎯 Profile Management
- **Multiple Profiles**: Create unlimited profiles for different testing scenarios
- **Quick Edit**: Modify common fields (email, phone, name) directly from the popup
- **Custom Fields**: Add any custom field you need for your specific use case
- **Sync Across Devices**: All your profiles are synced across your Chrome browsers using `chrome.storage.sync`

### ⚡ Smart Auto-Fill
- **Intelligent Field Detection**: Automatically detects form fields by name, id, placeholder, and labels
- **Multi-Language Support**: Works with both English and Bahasa Indonesia field names
- **Auto-Generated Values**: If a field is not in your profile, it generates random but realistic data
- **Flexible Options**:
  - Skip password fields (optional)
  - Only fill empty fields (optional)

### ⌨️ Quick Access
- **Keyboard Shortcut**: Press `Ctrl+Shift+F` (or `Cmd+Shift+F` on Mac) to fill the current page
- **Context Menu**: Right-click and select "LazyFill: Fill this page"
- **Popup Button**: Click the fill button in the extension popup

### 🌐 Supported Fields

The extension supports auto-filling the following fields (with both English and Indonesian keywords):

- **Basic Info**: Email, Phone, Name (First/Last/Full)

Made with ❤️ for QA testers and developers
