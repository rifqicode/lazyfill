console.log("LazyFill content script loaded on", window.location.href);

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'fillPage') {
    fillPage(request.profile, request.settings);
    sendResponse({ success: true });
  }
  return true;
});

// Fill page with profile data
function fillPage(profile, settings) {
  const userConfigValue = profile.fields;
  const skipPasswords = settings.skipPasswords;
  const onlyEmpty = settings.onlyEmpty;
  
  // Find all input, textarea, and select elements
  const elements = document.querySelectorAll('input, textarea, select');
  
  let filledCount = 0;
  
  elements.forEach(element => {
    if (element.disabled || element.readOnly) return;
    if (skipPasswords && element.type === 'password') return;
    if (onlyEmpty && element.value && element.value.trim() !== '') return;    
    if (element.type === 'hidden') return;
    if (element.type === 'file') return; // Skip file inputs - can't set value programmatically

    fillElement(element, userConfigValue);
    filledCount++;
  });
  
  console.log(`LazyFill: Filled ${filledCount} fields`);
  UTILS.showFillNotification(filledCount);
}

function fillElement(element, userConfigValue) {
  const elementType = element.type ? element.type.toLowerCase() : '';
  const tagName = element.tagName.toLowerCase();
  
  // Use element type or tag name for switching
  const inputType = tagName === 'select' ? 'select' : elementType;
  
  switch (inputType) {
    case 'select': {
      const options = Array.from(element.options).filter(opt => opt.value && opt.value !== '');
      if (options.length > 0) {
        let value = CONFIG.getValue(element.name, userConfigValue);
        
        // If config value exists and is found in options, use it
        if (value && options.some(opt => opt.value === value)) {
          element.value = value;
        } else {
          // Otherwise select randomly
          const randomOption = options[Math.floor(Math.random() * options.length)];
          element.value = randomOption.value;
        }
        UTILS.addVisualFeedback(element);
      }
      break;
    }
    
    case 'checkbox': {
      element.checked = Math.random() > 0.5;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'radio': {
      const radioName = element.name;
      if (radioName) {
        const radioGroup = document.querySelectorAll(`input[type="radio"][name="${radioName}"]`);
        if (radioGroup.length > 0 && !Array.from(radioGroup).some(r => r.checked)) {
          // Check for default value from config first
          let value = CONFIG.getValue(element.name, userConfigValue);
          let targetRadio = null;
          
          // If config value exists and is found in radio group, use it
          if (value) {
            targetRadio = Array.from(radioGroup).find(r => r.value === value);
          }
          
          // If not found, select randomly
          if (!targetRadio) {
            targetRadio = radioGroup[Math.floor(Math.random() * radioGroup.length)];
          }
          
          targetRadio.checked = true;
          UTILS.addVisualFeedback(targetRadio);
        }
      }
      break;
    }
    
    case 'date': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) value = UTILS.generateRandomDate();
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'number':
    case 'range': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) {
        const min = element.min ? parseInt(element.min) : 1;
        const max = element.max ? parseInt(element.max) : 100;
        value = UTILS.generateRandomNumber(min, max);
      }
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'email': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) value = UTILS.generateRandomEmail();
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'url': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) value = UTILS.generateRandomUrl();
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'tel':
    case 'phone': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) value = `08${UTILS.generateRandomNumber(10000000, 99999999)}`;
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'time': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) {
        const hours = String(UTILS.generateRandomNumber(0, 23)).padStart(2, '0');
        const minutes = String(UTILS.generateRandomNumber(0, 59)).padStart(2, '0');
        value = `${hours}:${minutes}`;
      }
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'month': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) {
        const year = UTILS.generateRandomNumber(2020, 2026);
        const month = String(UTILS.generateRandomNumber(1, 12)).padStart(2, '0');
        value = `${year}-${month}`;
      }
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'week': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) {
        const weekYear = UTILS.generateRandomNumber(2020, 2026);
        const weekNum = String(UTILS.generateRandomNumber(1, 52)).padStart(2, '0');
        value = `${weekYear}-W${weekNum}`;
      }
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    case 'color': {
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) {
        value = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
      }
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
    
    default: {
      // Handle text, textarea, and other input types
      let value = CONFIG.getValue(element.name, userConfigValue);
      if (value == null) value = UTILS.generateRandomWord();
      element.value = value;
      UTILS.addVisualFeedback(element);
      break;
    }
  }
}
