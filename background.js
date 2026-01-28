// Initialize on install
chrome.runtime.onInstalled.addListener(() => {
  console.log("LazyFill extension installed");
  
  // Create context menu
  chrome.contextMenus.create({
    id: "lazyfill-fill-page",
    title: "LazyFill: Fill this page",
    contexts: ["page"]
  });
});

// Handle keyboard shortcut
chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'fill-forms') {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Get current profile and settings
    const data = await chrome.storage.sync.get(['profiles', 'currentProfile', 'settings']);
    const currentProfile = data.currentProfile || 'default';
    const profile = data.profiles?.find(p => p.id === currentProfile);
    const settings = data.settings || { skipPasswords: true, onlyEmpty: false };
    
    if (profile) {
      try {
        await chrome.tabs.sendMessage(tab.id, {
          action: 'fillPage',
          profile: profile,
          settings: settings
        });
      } catch (error) {
        console.error('Error sending message to content script:', error);
      }
    }
  }
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "lazyfill-fill-page") {
    // Get current profile and settings
    const data = await chrome.storage.sync.get(['profiles', 'currentProfile', 'settings']);
    const currentProfile = data.currentProfile || 'default';
    const profile = data.profiles?.find(p => p.id === currentProfile);
    const settings = data.settings || { skipPasswords: true, onlyEmpty: false };
    
    if (profile) {
      await chrome.tabs.sendMessage(tab.id, {
        action: 'fillPage',
        profile: profile,
        settings: settings
      });
    }
  }
});