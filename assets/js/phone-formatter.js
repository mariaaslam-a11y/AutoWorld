// Country-Specific Phone Number Formatter
window.AutoWorldPhoneFormatter = (function() {
  'use strict';

  // Country phone number configurations
  const countryConfigs = {
    'PK': {
      name: 'Pakistan',
      code: '+92',
      flag: '🇵🇰',
      pattern: /^(\d{2})(\d{7,8})$/,
      format: '$1-$2',
      placeholder: '30X-XXXXXXX',
      maxLength: 11,
      validation: {
        minLength: 10,
        maxLength: 11,
        regex: /^3[0-9]\d{8,9}$/
      }
    },
    'US': {
      name: 'United States',
      code: '+1',
      flag: '🇺🇸',
      pattern: /^(\d{3})(\d{3})(\d{4})$/,
      format: '($1) $2-$3',
      placeholder: '(555) 123-4567',
      maxLength: 10,
      validation: {
        minLength: 10,
        maxLength: 10,
        regex: /^[2-9]\d{2}[2-9]\d{6}$/
      }
    },
    'GB': {
      name: 'United Kingdom',
      code: '+44',
      flag: '🇬🇧',
      pattern: /^(\d{4})(\d{3})(\d{3})$/,
      format: '$1 $2 $3',
      placeholder: '07123 456 789',
      maxLength: 11,
      validation: {
        minLength: 10,
        maxLength: 11,
        regex: /^07[1-9]\d{8,9}$/
      }
    },
    'CA': {
      name: 'Canada',
      code: '+1',
      flag: '🇨🇦',
      pattern: /^(\d{3})(\d{3})(\d{4})$/,
      format: '($1) $2-$3',
      placeholder: '(416) 123-4567',
      maxLength: 10,
      validation: {
        minLength: 10,
        maxLength: 10,
        regex: /^[2-9]\d{2}[2-9]\d{6}$/
      }
    },
    'AU': {
      name: 'Australia',
      code: '+61',
      flag: '🇦🇺',
      pattern: /^(\d{1})(\d{4})(\d{4})$/,
      format: '$1 $2 $3',
      placeholder: '4 1234 5678',
      maxLength: 9,
      validation: {
        minLength: 9,
        maxLength: 9,
        regex: /^4\d{8}$/
      }
    },
    'DE': {
      name: 'Germany',
      code: '+49',
      flag: '🇩🇪',
      pattern: /^(\d{3})(\d{7,8})$/,
      format: '$1 $2',
      placeholder: '151 12345678',
      maxLength: 11,
      validation: {
        minLength: 10,
        maxLength: 11,
        regex: /^1[5-9]\d{8,9}$/
      }
    },
    'FR': {
      name: 'France',
      code: '+33',
      flag: '🇫🇷',
      pattern: /^(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})$/,
      format: '$1 $2 $3 $4 $5',
      placeholder: '6 12 34 56 78',
      maxLength: 9,
      validation: {
        minLength: 9,
        maxLength: 9,
        regex: /^[67]\d{8}$/
      }
    },
    'IN': {
      name: 'India',
      code: '+91',
      flag: '🇮🇳',
      pattern: /^(\d{5})(\d{5})$/,
      format: '$1 $2',
      placeholder: '98765 43210',
      maxLength: 10,
      validation: {
        minLength: 10,
        maxLength: 10,
        regex: /^[6-9]\d{9}$/
      }
    },
    'SA': {
      name: 'Saudi Arabia',
      code: '+966',
      flag: '🇸🇦',
      pattern: /^(\d{2})(\d{8})$/,
      format: '$1 $2',
      placeholder: '50 1234567',
      maxLength: 10,
      validation: {
        minLength: 9,
        maxLength: 10,
        regex: /^5[0-9]\d{7,8}$/
      }
    },
    'AE': {
      name: 'United Arab Emirates',
      code: '+971',
      flag: '🇦🇪',
      pattern: /^(\d{2})(\d{7})$/,
      format: '$1 $2',
      placeholder: '50 1234567',
      maxLength: 9,
      validation: {
        minLength: 9,
        maxLength: 9,
        regex: /^5[0-9]\d{7}$/
      }
    }
  };

  let currentCountry = 'PK';

  function init() {
    // Auto-initialize phone inputs
    document.addEventListener('DOMContentLoaded', function() {
      initializeAllPhoneInputs();
    });
  }

  function initializeAllPhoneInputs() {
    const phoneInputs = document.querySelectorAll('[data-phone-formatter]');
    phoneInputs.forEach(input => {
      createPhoneFormatter(input);
    });
  }

  function createPhoneFormatter(container) {
    const inputId = container.id || 'phone-' + Date.now();
    const defaultCountry = container.dataset.defaultCountry || 'PK';
    
    // Create HTML structure
    const html = `
      <div class="phone-input-container" id="${inputId}-container">
        <div class="phone-country-selector">
          <select class="country-select" id="${inputId}-country">
            ${generateCountryOptions(defaultCountry)}
          </select>
          <div class="country-code" id="${inputId}-code">${countryConfigs[defaultCountry].code}</div>
          <input 
            type="tel" 
            class="phone-input" 
            id="${inputId}-input"
            placeholder="${countryConfigs[defaultCountry].placeholder}"
            maxlength="${countryConfigs[defaultCountry].maxLength}"
          >
        </div>
        <div class="formatted-phone-display" id="${inputId}-display" style="display: none;"></div>
        <div class="phone-validation-message" id="${inputId}-validation" style="display: none;"></div>
      </div>
    `;
    
    container.innerHTML = html;
    
    // Setup event listeners
    setupEventListeners(inputId, defaultCountry);
  }

  function generateCountryOptions(selectedCountry) {
    return Object.entries(countryConfigs)
      .map(([code, config]) => `
        <option value="${code}" ${code === selectedCountry ? 'selected' : ''}>
          ${config.flag} ${config.name}
        </option>
      `)
      .join('');
  }

  function setupEventListeners(inputId, defaultCountry) {
    const countrySelect = document.getElementById(`${inputId}-country`);
    const phoneInput = document.getElementById(`${inputId}-input`);
    const codeDisplay = document.getElementById(`${inputId}-code`);
    
    currentCountry = defaultCountry;
    
    // Country change event
    countrySelect.addEventListener('change', function() {
      const newCountry = this.value;
      updateCountry(inputId, newCountry);
    });
    
    // Phone input events
    phoneInput.addEventListener('input', function() {
      formatPhoneNumber(inputId, this.value);
    });
    
    phoneInput.addEventListener('blur', function() {
      validatePhoneNumber(inputId, this.value);
    });
    
    phoneInput.addEventListener('keypress', function(e) {
      // Only allow numbers
      if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Enter'].includes(e.key)) {
        e.preventDefault();
      }
    });
  }

  function updateCountry(inputId, countryCode) {
    const config = countryConfigs[countryCode];
    const phoneInput = document.getElementById(`${inputId}-input`);
    const codeDisplay = document.getElementById(`${inputId}-code`);
    const display = document.getElementById(`${inputId}-display`);
    const validation = document.getElementById(`${inputId}-validation`);
    
    // Update country code display
    codeDisplay.textContent = config.code;
    
    // Update input placeholder and maxlength
    phoneInput.placeholder = config.placeholder;
    phoneInput.maxLength = config.maxLength;
    
    // Clear existing validation
    display.style.display = 'none';
    validation.style.display = 'none';
    
    // Clear input if it doesn't match new country format
    if (phoneInput.value) {
      phoneInput.value = '';
    }
    
    currentCountry = countryCode;
  }

  function formatPhoneNumber(inputId, value) {
    const config = countryConfigs[currentCountry];
    const display = document.getElementById(`${inputId}-display`);
    const validation = document.getElementById(`${inputId}-validation`);
    
    // Remove all non-digit characters
    const cleanValue = value.replace(/\D/g, '');
    
    // Apply formatting if pattern exists
    let formattedValue = cleanValue;
    if (config.pattern && cleanValue.length >= config.validation.minLength) {
      formattedValue = cleanValue.replace(config.pattern, config.format);
    }
    
    // Show formatted display
    if (formattedValue) {
      display.textContent = `${config.code} ${formattedValue}`;
      display.style.display = 'block';
    } else {
      display.style.display = 'none';
    }
    
    // Hide validation message while typing
    validation.style.display = 'none';
  }

  function validatePhoneNumber(inputId, value) {
    const config = countryConfigs[currentCountry];
    const validation = document.getElementById(`${inputId}-validation`);
    const cleanValue = value.replace(/\D/g, '');
    
    validation.style.display = 'block';
    
    // Check if empty
    if (!cleanValue) {
      validation.className = 'phone-validation-message warning';
      validation.textContent = 'Phone number is required';
      return false;
    }
    
    // Check length
    if (cleanValue.length < config.validation.minLength) {
      validation.className = 'phone-validation-message invalid';
      validation.textContent = `Phone number must be at least ${config.validation.minLength} digits`;
      return false;
    }
    
    if (cleanValue.length > config.validation.maxLength) {
      validation.className = 'phone-validation-message invalid';
      validation.textContent = `Phone number cannot exceed ${config.validation.maxLength} digits`;
      return false;
    }
    
    // Check pattern
    if (!config.validation.regex.test(cleanValue)) {
      validation.className = 'phone-validation-message invalid';
      validation.textContent = 'Invalid phone number format for ' + config.name;
      return false;
    }
    
    // Valid
    validation.className = 'phone-validation-message valid';
    validation.textContent = 'Valid phone number for ' + config.name;
    return true;
  }

  function getFormattedNumber(inputId) {
    const config = countryConfigs[currentCountry];
    const phoneInput = document.getElementById(`${inputId}-input`);
    const cleanValue = phoneInput.value.replace(/\D/g, '');
    
    if (!cleanValue || !validatePhoneNumber(inputId, phoneInput.value)) {
      return null;
    }
    
    let formattedValue = cleanValue;
    if (config.pattern) {
      formattedValue = cleanValue.replace(config.pattern, config.format);
    }
    
    return {
      countryCode: config.code,
      country: config.name,
      formatted: `${config.code} ${formattedValue}`,
      raw: cleanValue,
      international: `${config.code}${cleanValue}`
    };
  }

  function setCountry(inputId, countryCode) {
    const countrySelect = document.getElementById(`${inputId}-country`);
    if (countrySelect && countryConfigs[countryCode]) {
      countrySelect.value = countryCode;
      updateCountry(inputId, countryCode);
    }
  }

  // Public API
  return {
    init: init,
    createPhoneFormatter: createPhoneFormatter,
    getFormattedNumber: getFormattedNumber,
    setCountry: setCountry,
    countryConfigs: countryConfigs
  };
})();

// Auto-initialize
window.AutoWorldPhoneFormatter.init();
