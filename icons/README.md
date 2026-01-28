# Icon Creation Guide

Since the extension uses the 😴 (sleeping face) emoji as its branding, you should create proper icon files.

## Required Icon Sizes

Create the following PNG files in this directory:
- `icon16.png` - 16x16 pixels (toolbar)
- `icon48.png` - 48x48 pixels (extensions page)
- `icon128.png` - 128x128 pixels (Chrome Web Store)

## Design Suggestions

### Option 1: Emoji-based
- Use the 😴 emoji on a colored background
- Background gradient: #667eea to #764ba2 (matching the UI)
- White emoji character

### Option 2: Custom Design
- Sleeping moon/star icon
- Lightning bolt (for the "fill" action)
- Form/document icon with "zzz" symbols

### Option 3: Text-based
- "LF" letters (LazyFill)
- Modern sans-serif font
- Purple gradient background

## Online Tools to Create Icons

1. **Favicon.io** (https://favicon.io/)
   - Text to icon generator
   - Emoji to icon generator
   - Free and easy to use

2. **Canva** (https://www.canva.com/)
   - Create custom icons
   - Free templates available
   - Export as PNG

3. **Figma** (https://www.figma.com/)
   - Professional design tool
   - Free for personal use

## Quick Method (Using Emoji)

1. Go to https://favicon.io/emoji-favicons/sleeping-face/
2. Download the generated icons
3. Rename them to icon16.png, icon48.png, icon128.png
4. Place them in this directory
5. Update manifest.json to reference them

## Update manifest.json

Once you have the icons, add this to manifest.json:

```json
{
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  "action": {
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png"
    }
  }
}
```

## Current State

The extension currently works without icons, but adding them will:
- Make it look more professional
- Easier to identify in the toolbar
- Required for Chrome Web Store submission
- Better user experience

## Placeholder

For now, Chrome will use a default extension icon. Add proper icons when you have time.
