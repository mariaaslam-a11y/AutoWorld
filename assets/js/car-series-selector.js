// Car Series Selector System
window.AutoWorldCarSeries = (function() {
  'use strict';

  // Car series configurations with variants
  const carSeriesData = {
    'honda-civic': {
      name: 'Honda Civic',
      series: [
        {
          id: 'civic-standard',
          name: 'Standard',
          price: 4500000,
          features: ['1.8L Engine', 'Manual Transmission', 'Basic Infotainment', 'Fabric Seats'],
          specs: { power: '141 HP', torque: '174 Nm', fuel: '15.2 km/l', transmission: 'Manual' },
          badge: 'base',
          popular: false
        },
        {
          id: 'civic-vti',
          name: 'VTi',
          price: 5200000,
          features: ['1.8L Turbo', 'CVT Transmission', '7-inch Display', 'Leather Seats', 'Push Start'],
          specs: { power: '170 HP', torque: '220 Nm', fuel: '14.5 km/l', transmission: 'CVT' },
          badge: 'popular',
          popular: true
        },
        {
          id: 'civic-rs',
          name: 'RS Turbo',
          price: 6500000,
          features: ['1.5L Turbo', '6-Speed Manual', 'Sport Mode', 'Brembo Brakes', 'Full Body Kit'],
          specs: { power: '180 HP', torque: '240 Nm', fuel: '13.8 km/l', transmission: 'Manual' },
          badge: 'sport',
          popular: false
        },
        {
          id: 'civic-touring',
          name: 'Touring',
          price: 5800000,
          features: ['1.5L Turbo', 'CVT', 'Honda Sensing', 'Sunroof', 'Premium Audio'],
          specs: { power: '173 HP', torque: '220 Nm', fuel: '14.2 km/l', transmission: 'CVT' },
          badge: 'premium',
          popular: false
        }
      ]
    },
    'toyota-corolla': {
      name: 'Toyota Corolla',
      series: [
        {
          id: 'corolla-xl',
          name: 'XL',
          price: 4200000,
          features: ['1.6L Engine', 'Manual Transmission', 'Basic Audio', 'Fabric Seats'],
          specs: { power: '121 HP', torque: '154 Nm', fuel: '16.0 km/l', transmission: 'Manual' },
          badge: 'base',
          popular: false
        },
        {
          id: 'corolla-gli',
          name: 'GLi',
          price: 4800000,
          features: ['1.6L Engine', 'Automatic', 'Touch Screen', 'Alloy Wheels'],
          specs: { power: '121 HP', torque: '154 Nm', fuel: '15.5 km/l', transmission: 'Automatic' },
          badge: 'popular',
          popular: true
        },
        {
          id: 'corolla-altis',
          name: 'Altis',
          price: 5500000,
          features: ['1.8L Engine', 'CVT', 'Leather Seats', 'Smart Entry', 'Climate Control'],
          specs: { power: '138 HP', torque: '173 Nm', fuel: '14.8 km/l', transmission: 'CVT' },
          badge: 'premium',
          popular: false
        },
        {
          id: 'corolla-altis-gr',
          name: 'Altis GR',
          price: 6200000,
          features: ['1.8L Turbo', '6-Speed Manual', 'Sport Suspension', 'GR Body Kit', 'Recaro Seats'],
          specs: { power: '165 HP', torque: '205 Nm', fuel: '13.5 km/l', transmission: 'Manual' },
          badge: 'sport',
          popular: false
        }
      ]
    },
    'suzuki-swift': {
      name: 'Suzuki Swift',
      series: [
        {
          id: 'swift-vx',
          name: 'VX',
          price: 2800000,
          features: ['1.2L Engine', 'Manual', 'Basic Features', 'Fabric Seats'],
          specs: { power: '82 HP', torque: '113 Nm', fuel: '18.5 km/l', transmission: 'Manual' },
          badge: 'base',
          popular: false
        },
        {
          id: 'swift-vxl',
          name: 'VXL',
          price: 3200000,
          features: ['1.2L Engine', 'Automatic', 'Touch Screen', 'Alloy Wheels', 'Keyless Entry'],
          specs: { power: '82 HP', torque: '113 Nm', fuel: '17.8 km/l', transmission: 'Automatic' },
          badge: 'popular',
          popular: true
        },
        {
          id: 'swift-sport',
          name: 'Sport',
          price: 3800000,
          features: ['1.2L Boosterjet', '6-Speed Manual', 'Sport Mode', 'Body Kit', 'Sports Seats'],
          specs: { power: '140 HP', torque: '230 Nm', fuel: '16.2 km/l', transmission: 'Manual' },
          badge: 'sport',
          popular: false
        }
      ]
    },
    'hyundai-elantra': {
      name: 'Hyundai Elantra',
      series: [
        {
          id: 'elantra-s',
          name: 'S',
          price: 4200000,
          features: ['1.6L Engine', 'Manual', 'Basic Features', 'Fabric Seats'],
          specs: { power: '128 HP', torque: '165 Nm', fuel: '15.0 km/l', transmission: 'Manual' },
          badge: 'base',
          popular: false
        },
        {
          id: 'elantra-s-plus',
          name: 'S Plus',
          price: 4800000,
          features: ['1.6L Engine', '6-Speed Auto', 'Touch Screen', 'Alloy Wheels'],
          specs: { power: '128 HP', torque: '165 Nm', fuel: '14.5 km/l', transmission: 'Automatic' },
          badge: 'popular',
          popular: true
        },
        {
          id: 'elantra-sport',
          name: 'Sport',
          price: 5500000,
          features: ['1.6L Turbo', '7-Speed DCT', 'Panoramic Sunroof', 'Wireless Charging'],
          specs: { power: '201 HP', torque: '264 Nm', fuel: '13.2 km/l', transmission: 'DCT' },
          badge: 'sport',
          popular: false
        },
        {
          id: 'elantra-ultimate',
          name: 'Ultimate',
          price: 6200000,
          features: ['1.6L Turbo', '7-Speed DCT', 'Premium Audio', 'Heated Seats', 'HUD'],
          specs: { power: '201 HP', torque: '264 Nm', fuel: '13.2 km/l', transmission: 'DCT' },
          badge: 'premium',
          popular: false
        }
      ]
    },
    'kia-picanto': {
      name: 'Kia Picanto',
      series: [
        {
          id: 'picanto-m',
          name: 'M',
          price: 2200000,
          features: ['1.0L Engine', 'Manual', 'Basic Features', 'Fabric Seats'],
          specs: { power: '67 HP', torque: '96 Nm', fuel: '20.0 km/l', transmission: 'Manual' },
          badge: 'base',
          popular: false
        },
        {
          id: 'picanto-h',
          name: 'H',
          price: 2600000,
          features: ['1.2L Engine', 'Automatic', 'Touch Screen', 'Alloy Wheels'],
          specs: { power: '83 HP', torque: '122 Nm', fuel: '18.5 km/l', transmission: 'Automatic' },
          badge: 'popular',
          popular: true
        },
        {
          id: 'picanto-x-line',
          name: 'X-Line',
          price: 2900000,
          features: ['1.2L Engine', 'Automatic', 'SUV Styling', 'Roof Rails', 'Fog Lights'],
          specs: { power: '83 HP', torque: '122 Nm', fuel: '18.0 km/l', transmission: 'Automatic' },
          badge: 'limited',
          popular: false
        }
      ]
    }
  };

  let currentCarId = null;
  let currentSeries = null;

  function init() {
    // Auto-initialize series selectors
    document.addEventListener('DOMContentLoaded', function() {
      initializeAllSeriesSelectors();
    });
  }

  function initializeAllSeriesSelectors() {
    const seriesSelectors = document.querySelectorAll('[data-car-series-selector]');
    seriesSelectors.forEach(selector => {
      createSeriesSelector(selector);
    });
  }

  function createSeriesSelector(container) {
    const carId = container.dataset.carSeriesSelector;
    const defaultSeries = container.dataset.defaultSeries;
    
    if (!carId || !carSeriesData[carId]) {
      console.warn('Car series data not found for:', carId);
      return;
    }

    currentCarId = carId;
    const carData = carSeriesData[carId];

    // Create HTML structure
    const html = `
      <div class="car-series-container">
        <label class="series-label">
          <i class="bi bi-layers me-2"></i>
          Select Series/Variant
        </label>
        <div class="series-selector-wrapper">
          <select class="series-dropdown" id="series-dropdown-${carId}">
            ${generateSeriesOptions(carData.series, defaultSeries)}
          </select>
        </div>
        <div class="loading-indicator" id="loading-${carId}">
          <div class="loading-spinner"></div>
          Loading series information...
        </div>
        <div id="series-info-${carId}"></div>
      </div>
    `;

    container.innerHTML = html;

    // Setup event listeners
    setupSeriesListeners(carId);
    
    // Show default series info if specified
    if (defaultSeries) {
      setTimeout(() => {
        showSeriesInfo(carId, defaultSeries);
      }, 100);
    }
  }

  function generateSeriesOptions(series, defaultSeries) {
    return series.map(s => {
      const badge = getBadgeHTML(s.badge, s.popular);
      return `
        <option value="${s.id}" data-price="${s.price}" ${s.id === defaultSeries ? 'selected' : ''}>
          ${s.name} - ${window.AutoWorldData ? window.AutoWorldData.formatPKR(s.price) : 'PKR ' + s.price.toLocaleString()} ${badge}
        </option>
      `;
    }).join('');
  }

  function getBadgeHTML(badge, isPopular) {
    if (isPopular) return '🔥 POPULAR';
    if (badge === 'sport') return '⚡ SPORT';
    if (badge === 'premium') return '💎 PREMIUM';
    if (badge === 'limited') return '⭐ LIMITED';
    return '';
  }

  function setupSeriesListeners(carId) {
    const dropdown = document.getElementById(`series-dropdown-${carId}`);
    
    if (!dropdown) return;

    dropdown.addEventListener('change', function() {
      const selectedSeries = this.value;
      showSeriesInfo(carId, selectedSeries);
      
      // Trigger custom event
      const event = new CustomEvent('seriesChanged', {
        detail: {
          carId: carId,
          seriesId: selectedSeries,
          seriesData: getSeriesData(carId, selectedSeries)
        }
      });
      container.dispatchEvent(event);
    });
  }

  function showSeriesInfo(carId, seriesId) {
    const infoContainer = document.getElementById(`series-info-${carId}`);
    const loadingIndicator = document.getElementById(`loading-${carId}`);
    const seriesData = getSeriesData(carId, seriesId);
    
    if (!seriesData || !infoContainer) return;

    // Show loading
    if (loadingIndicator) {
      loadingIndicator.classList.add('show');
    }

    // Simulate loading delay for better UX
    setTimeout(() => {
      if (loadingIndicator) {
        loadingIndicator.classList.remove('show');
      }

      const infoHTML = generateSeriesInfoHTML(carId, seriesData);
      infoContainer.innerHTML = infoHTML;
      
      // Update price in parent elements if they exist
      updatePriceElements(carId, seriesData);
      
      currentSeries = seriesId;
    }, 300);
  }

  function getSeriesData(carId, seriesId) {
    const carData = carSeriesData[carId];
    if (!carData) return null;
    
    return carData.series.find(s => s.id === seriesId);
  }

  function generateSeriesInfoHTML(carId, seriesData) {
    const carData = carSeriesData[carId];
    const formattedPrice = window.AutoWorldData ? 
      window.AutoWorldData.formatPKR(seriesData.price) : 
      'PKR ' + seriesData.price.toLocaleString();

    return `
      <div class="series-info-card">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <h6>
            ${carData.name} ${seriesData.name}
            ${getSeriesBadge(seriesData.badge, seriesData.popular)}
          </h6>
          <div class="series-price-tag">
            ${formattedPrice}
          </div>
        </div>
        
        <div class="series-features">
          ${seriesData.features.map(feature => `
            <div class="series-feature">
              <i class="bi bi-check-circle"></i>
              <span>${feature}</span>
            </div>
          `).join('')}
        </div>
        
        <div class="series-comparison">
          <div class="series-comparison-item">
            <h6>Engine Power</h6>
            <div class="value">${seriesData.specs.power}</div>
          </div>
          <div class="series-comparison-item">
            <h6>Torque</h6>
            <div class="value">${seriesData.specs.torque}</div>
          </div>
          <div class="series-comparison-item">
            <h6>Fuel Economy</h6>
            <div class="value">${seriesData.specs.fuel}</div>
          </div>
          <div class="series-comparison-item">
            <h6>Transmission</h6>
            <div class="value">${seriesData.specs.transmission}</div>
          </div>
        </div>
      </div>
    `;
  }

  function getSeriesBadge(badge, isPopular) {
    if (isPopular) return '<span class="series-badge popular">🔥 POPULAR</span>';
    if (badge === 'sport') return '<span class="series-badge">⚡ SPORT</span>';
    if (badge === 'premium') return '<span class="series-badge">💎 PREMIUM</span>';
    if (badge === 'limited') return '<span class="series-badge limited">⭐ LIMITED</span>';
    return '';
  }

  function updatePriceElements(carId, seriesData) {
    // Update price displays in parent elements
    const priceElements = document.querySelectorAll(`[data-price-for="${carId}"]`);
    priceElements.forEach(element => {
      const formattedPrice = window.AutoWorldData ? 
        window.AutoWorldData.formatPKR(seriesData.price) : 
        'PKR ' + seriesData.price.toLocaleString();
      element.textContent = formattedPrice;
    });

    // Update hidden inputs for forms
    const hiddenInputs = document.querySelectorAll(`input[name="car_series"][data-car="${carId}"]`);
    hiddenInputs.forEach(input => {
      input.value = seriesData.id;
    });
  }

  function getSelectedSeries(carId) {
    const dropdown = document.getElementById(`series-dropdown-${carId}`);
    return dropdown ? dropdown.value : null;
  }

  function setSelectedSeries(carId, seriesId) {
    const dropdown = document.getElementById(`series-dropdown-${carId}`);
    if (dropdown) {
      dropdown.value = seriesId;
      showSeriesInfo(carId, seriesId);
    }
  }

  function addCarSeries(carId, carData) {
    carSeriesData[carId] = carData;
  }

  function getAvailableCars() {
    return Object.keys(carSeriesData);
  }

  function getCarSeriesData(carId) {
    return carSeriesData[carId];
  }

  // Public API
  return {
    init: init,
    createSeriesSelector: createSeriesSelector,
    getSelectedSeries: getSelectedSeries,
    setSelectedSeries: setSelectedSeries,
    addCarSeries: addCarSeries,
    getAvailableCars: getAvailableCars,
    getCarSeriesData: getCarSeriesData,
    carSeriesData: carSeriesData
  };
})();

// Auto-initialize
window.AutoWorldCarSeries.init();
