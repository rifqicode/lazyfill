// State
let currentProfile = null;
let profiles = [];
let settings = {
  skipPasswords: true,
  onlyEmpty: false
};

// DOM Elements - Main View
const mainView = document.getElementById('mainView');
const profilesView = document.getElementById('profilesView');
const profileSelect = document.getElementById('profileSelect');
const manageProfilesBtn = document.getElementById('manageProfilesBtn');
const quickEmail = document.getElementById('quickEmail');
const quickPhone = document.getElementById('quickPhone');
const quickName = document.getElementById('quickName');
const fillPageBtn = document.getElementById('fillPageBtn');
const skipPasswordsCheck = document.getElementById('skipPasswordsCheck');
const onlyEmptyCheck = document.getElementById('onlyEmptyCheck');

// DOM Elements - Profiles View
const backBtn = document.getElementById('backBtn');
const profilesList = document.getElementById('profilesList');
const profileEditor = document.getElementById('profileEditor');
const newProfileBtn = document.getElementById('newProfileBtn');

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  renderMainView();
  setupEventListeners();
});

// Load data from storage
async function loadData() {
  const data = await chrome.storage.sync.get(['profiles', 'currentProfile', 'settings']);
  
  profiles = data.profiles || [
    {
      id: 'default',
      name: 'Default',
      fields: {
        email: 'qa@test.com',
        phone: '08123456789',
        name: 'John QA',
      }
    }
  ];
  
  currentProfile = data.currentProfile || profiles[0].id;
  settings = data.settings || settings;
  
  // Save default if first time
  if (!data.profiles) {
    await saveData();
  }
}

// Save data to storage
async function saveData() {
  await chrome.storage.sync.set({
    profiles,
    currentProfile,
    settings
  });
}

// Render main view
function renderMainView() {
  // Populate profile selector
  profileSelect.innerHTML = profiles.map(p => 
    `<option value="${p.id}" ${p.id === currentProfile ? 'selected' : ''}>${p.name}</option>`
  ).join('');
  
  // Get current profile data
  const profile = profiles.find(p => p.id === currentProfile);
  if (profile) {
    quickEmail.value = profile.fields.email || '';
    quickPhone.value = profile.fields.phone || '';
    quickName.value = profile.fields.name || '';
  }
  
  // Set checkboxes
  skipPasswordsCheck.checked = settings.skipPasswords;
  onlyEmptyCheck.checked = settings.onlyEmpty;
}

// Setup event listeners
function setupEventListeners() {
  // Main view
  profileSelect.addEventListener('change', async (e) => {
    currentProfile = e.target.value;
    await saveData();
    renderMainView();
  });
  
  manageProfilesBtn.addEventListener('click', () => {
    showProfilesView();
  });
  
  // Update profile when quick edit fields change
  [quickEmail, quickPhone, quickName].forEach(input => {
    input.addEventListener('change', async () => {
      const profile = profiles.find(p => p.id === currentProfile);
      if (profile) {
        profile.fields.email = quickEmail.value;
        profile.fields.phone = quickPhone.value;
        profile.fields.name = quickName.value;
        await saveData();
      }
    });
  });
  
  fillPageBtn.addEventListener('click', async () => {
    const profile = profiles.find(p => p.id === currentProfile);
    if (profile) {
      // Send message to content script
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      await chrome.tabs.sendMessage(tab.id, {
        action: 'fillPage',
        profile: profile,
        settings: settings
      });
      
      showSuccessMessage('Page filled! ⚡');
    }
  });
  
  skipPasswordsCheck.addEventListener('change', async () => {
    settings.skipPasswords = skipPasswordsCheck.checked;
    await saveData();
  });
  
  onlyEmptyCheck.addEventListener('change', async () => {
    settings.onlyEmpty = onlyEmptyCheck.checked;
    await saveData();
  });
  
  // Profiles view
  backBtn.addEventListener('click', () => {
    showMainView();
  });
  
  newProfileBtn.addEventListener('click', () => {
    createNewProfile();
  });
}

// Show profiles view
function showProfilesView() {
  mainView.style.display = 'none';
  profilesView.style.display = 'flex';
  renderProfilesList();
}

// Show main view
function showMainView() {
  profilesView.style.display = 'none';
  mainView.style.display = 'flex';
  renderMainView();
}

// Render profiles list
function renderProfilesList(selectedId = null) {
  profilesList.innerHTML = profiles.map(p => 
    `<div class="profile-item-wrapper">
      <button class="profile-item ${p.id === selectedId ? 'active' : ''}" data-id="${p.id}">${p.name}</button>
      ${p.id !== 'default' ? `<button class="profile-delete-btn" data-id="${p.id}" title="Delete profile">−</button>` : ''}
    </div>`
  ).join('');
  
  // Add click listeners for profile items
  profilesList.querySelectorAll('.profile-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      renderProfilesList(id);
      renderProfileEditor(id);
    });
  });
  
  // Add click listeners for delete buttons
  profilesList.querySelectorAll('.profile-delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      deleteProfile(id);
    });
  });
  
  // If a profile is selected, render its editor
  if (selectedId) {
    renderProfileEditor(selectedId);
  } else {
    profileEditor.innerHTML = '<p class="no-selection">← Select a profile to edit</p>';
  }
}

// Render profile editor
function renderProfileEditor(profileId) {
  const profile = profiles.find(p => p.id === profileId);
  if (!profile) return;
  
  const standardFields = ['email', 'phone', 'name', 'firstName', 'lastName', 'address', 'city', 'zipCode', 'country', 'company', 'username', 'website', 'province', 'age', 'dateOfBirth', 'gender', 'occupation', 'education'];
  const customFields = Object.entries(profile.fields).filter(([key]) => 
    !standardFields.includes(key)
  );
  
  profileEditor.innerHTML = `
    <div class="editor-content">
      <div class="editor-field">
        <label>Profile Name</label>
        <input type="text" id="profileName" value="${profile.name}" />
      </div>
      
      <div class="editor-field">
        <label>Email</label>
        <input type="text" id="fieldEmail" value="${profile.fields.email || ''}" />
      </div>
      
      <div class="editor-field">
        <label>Phone</label>
        <input type="text" id="fieldPhone" value="${profile.fields.phone || ''}" />
      </div>
      
      <div class="editor-field">
        <label>Name</label>
        <input type="text" id="fieldName" value="${profile.fields.name || ''}" />
      </div>
      
      <div class="custom-fields">
        <label style="font-size: 12px; font-weight: 500; color: #666; margin-bottom: 8px;">Custom Fields</label>
        <div id="customFieldsContainer">
          ${customFields.map(([key, value]) => `
            <div class="custom-field-row">
              <input type="text" class="custom-field-key" value="${key}" placeholder="Field name" />
              <input type="text" class="custom-field-value" value="${value}" placeholder="Value"/>
              <button class="remove-field-btn" data-key="${key}">×</button>
            </div>
          `).join('')}
        </div>

        <button class="add-field-btn" id="addCustomField">+ Add Custom Field</button>
      </div>
      
      <div class="editor-actions">
        <button class="btn btn-primary" id="saveProfile">Save</button>
        <button class="btn btn-secondary" id="duplicateProfile">Duplicate</button>
      </div>
    </div>
  `;
  
  // Add event listeners
  document.getElementById('saveProfile').addEventListener('click', () => saveProfile(profileId));
  document.getElementById('duplicateProfile').addEventListener('click', () => duplicateProfile(profileId));
  
  document.getElementById('addCustomField').addEventListener('click', () => addCustomField(profileId));
  
  document.querySelectorAll('.remove-field-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const key = e.target.dataset.key;
      removeCustomField(profileId, key);
    });
  });
}

// Save profile
async function saveProfile(profileId) {
  const profile = profiles.find(p => p.id === profileId);
  if (!profile) return;
  
  // Update basic fields
  profile.name = document.getElementById('profileName').value;
  profile.fields.email = document.getElementById('fieldEmail').value;
  profile.fields.phone = document.getElementById('fieldPhone').value;
  profile.fields.name = document.getElementById('fieldName').value;
  profile.fields.firstName = document.getElementById('fieldFirstName').value;
  profile.fields.lastName = document.getElementById('fieldLastName').value;
  profile.fields.address = document.getElementById('fieldAddress').value;
  profile.fields.city = document.getElementById('fieldCity').value;
  profile.fields.zipCode = document.getElementById('fieldZipCode').value;
  profile.fields.country = document.getElementById('fieldCountry').value;
  profile.fields.province = document.getElementById('fieldProvince').value;
  profile.fields.company = document.getElementById('fieldCompany').value;
  profile.fields.username = document.getElementById('fieldUsername').value;
  profile.fields.website = document.getElementById('fieldWebsite').value;
  profile.fields.age = document.getElementById('fieldAge').value;
  profile.fields.dateOfBirth = document.getElementById('fieldDateOfBirth').value;
  profile.fields.gender = document.getElementById('fieldGender').value;
  profile.fields.occupation = document.getElementById('fieldOccupation').value;
  profile.fields.education = document.getElementById('fieldEducation').value;
  
  // Update custom fields
  const customFieldRows = document.querySelectorAll('.custom-field-row');
  
  // First, remove old custom fields
  const standardFields = ['email', 'phone', 'name', 'firstName', 'lastName', 'address', 'city', 'zipCode', 'country', 'company', 'username', 'website', 'province', 'age', 'dateOfBirth', 'gender', 'occupation', 'education'];
  Object.keys(profile.fields).forEach(key => {
    if (!standardFields.includes(key)) {
      delete profile.fields[key];
    }
  });
  
  // Then add current custom fields
  customFieldRows.forEach(row => {
    const key = row.querySelector('.custom-field-key').value.trim();
    const value = row.querySelector('.custom-field-value').value.trim();
    if (key) {
      profile.fields[key] = value;
    }
  });
  
  await saveData();
  showSuccessMessage('Profile saved! ✓');
  renderProfilesList(profileId);
}

// Duplicate profile
async function duplicateProfile(profileId) {
  const profile = profiles.find(p => p.id === profileId);
  if (!profile) return;
  
  const newProfile = {
    id: 'profile_' + Date.now(),
    name: profile.name + ' (Copy)',
    fields: { ...profile.fields }
  };
  
  profiles.push(newProfile);
  await saveData();
  renderProfilesList(newProfile.id);
  showSuccessMessage('Profile duplicated! ✓');
}

// Delete profile
async function deleteProfile(profileId) {
  if (profileId === 'default') return;
  
  if (!confirm('Are you sure you want to delete this profile?')) return;
  
  profiles = profiles.filter(p => p.id !== profileId);
  
  // If deleted profile was current, switch to default
  if (currentProfile === profileId) {
    currentProfile = 'default';
  }
  
  await saveData();
  renderProfilesList();
  showSuccessMessage('Profile deleted! ✓');
}

// Create new profile
async function createNewProfile() {
  const newProfile = {
    id: 'profile_' + Date.now(),
    name: 'New Profile',
    fields: {
      email: '',
      phone: '',
      name: '',
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      zipCode: '',
      country: '',
      company: '',
      username: '',
      website: '',
      province: '',
      age: '',
      dateOfBirth: '',
      gender: '',
      occupation: '',
      education: ''
    }
  };
  
  profiles.push(newProfile);
  await saveData();
  renderProfilesList(newProfile.id);
  showSuccessMessage('Profile created! ✓');
}

// Add custom field
function addCustomField(profileId) {
  const container = document.getElementById('customFieldsContainer');
  const newRow = document.createElement('div');
  newRow.className = 'custom-field-row';
  newRow.innerHTML = `
    <input type="text" class="custom-field-key" placeholder="Field name" />
    <input type="text" class="custom-field-value" placeholder="Value" />
    <button class="remove-field-btn">×</button>
  `;
  container.appendChild(newRow);
  
  newRow.querySelector('.remove-field-btn').addEventListener('click', () => {
    newRow.remove();
  });
}

// Remove custom field
function removeCustomField(profileId, key) {
  const profile = profiles.find(p => p.id === profileId);
  if (profile) {
    delete profile.fields[key];
    renderProfileEditor(profileId);
  }
}

// Show success message
function showSuccessMessage(message) {
  const msg = document.createElement('div');
  msg.className = 'success-msg';
  msg.textContent = message;
  document.body.appendChild(msg);
  
  setTimeout(() => {
    msg.remove();
  }, 2000);
}
