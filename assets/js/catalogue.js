window.AutoWorldCatalogue=(function(){
  function escapeHtml(s){
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;')
      .replaceAll('"','&quot;')
      .replaceAll("'",'&#039;');
  }

  function card(c){
    return ''
      +'<div class="col-md-6 col-lg-4 col-xl-3 aw-reveal">'
      +  '<div class="card aw-car-card h-100">'
      +    '<div class="aw-car-image-wrapper">'
      +      '<img src="'+c.image+'" class="aw-car-image" alt="'+escapeHtml(c.name)+'"/>'
      +      '<div class="aw-car-overlay">'
      +        '<div class="aw-car-brand">'+escapeHtml(c.brand)+'</div>'
      +        '<div class="aw-car-price">'+window.AutoWorldData.formatPKR(c.price)+'</div>'
      +        (c.category === 'New' ? '<div class="aw-car-badge new">New</div>' : '')
      +      '</div>'
      +    '</div>'
      +    '<div class="aw-car-body">'
      +      '<div class="aw-car-name">'+escapeHtml(c.name)+'</div>'
      +      '<div class="aw-car-features">'
      +        c.features.map(f=>'<span class="aw-car-feature">'+escapeHtml(f)+'</span>').join('')
      +      '</div>'
      +      '<div class="aw-car-actions">'
      +        '<button class="btn btn-success btn-sm" onclick="addToCartFromCatalogue(\''+c.id+'\', \''+escapeHtml(c.name)+'\', \''+c.image+'\', '+c.price+', \''+escapeHtml(c.brand)+'\')"><i class="bi bi-cart-plus"></i> Add to Cart</button>'
      +        '<a class="btn btn-primary btn-sm" href="booking.html?car='+c.id+'">Book</a>'
      +      '</div>'
      +    '</div>'
      +  '</div>'
      +'</div>';
  }

  function render(){
    var grid=document.getElementById('catalogueGrid');
    if(!grid){return;}
    var list=window.AutoWorldData.cars || [];
    grid.innerHTML=list.map(card).join('') || '<div class="aw-muted">No cars found.</div>';
    
    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      setTimeout(function(){
        window.AutoWorldReveal.revealAll();
      }, 100);
    }
  }

  // Add to cart function for catalogue page
  function addToCartFromCatalogue(carId, carName, carImage, carPrice, carBrand) {
    if (window.AutoWorldCart && window.AutoWorldCart.addItem) {
      const carItem = {
        id: carId,
        name: carName,
        image: carImage,
        price: carPrice,
        brand: carBrand,
        category: 'Car',
        quantity: 1
      };
      
      window.AutoWorldCart.addItem(carItem);
    } else {
      alert('Cart system is not available. Please refresh the page and try again.');
    }
  }

  function showQuoteOptions(carId) {
    const car = window.AutoWorldData.cars.find(c => c.id === carId);
    if (!car) return;

    // Create modal HTML
    const modalHtml = `
      <div class="modal fade" id="quoteModal" tabindex="-1" aria-labelledby="quoteModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header bg-primary text-white">
              <h5 class="modal-title" id="quoteModalLabel">
                <i class="bi bi-chat-quote me-2"></i>
                Get Quote - ${escapeHtml(car.name)}
              </h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="row">
                <div class="col-md-4">
                  <img src="${car.image}" class="img-fluid rounded" alt="${escapeHtml(car.name)}"/>
                  <div class="mt-2">
                    <span class="badge bg-success fs-6">${window.AutoWorldData.formatPKR(car.price)}</span>
                  </div>
                </div>
                <div class="col-md-8">
                  <form id="quoteForm">
                    <div class="row g-3">
                      <div class="col-12">
                        <h6 class="fw-semibold">Car Details</h6>
                        <div class="bg-light p-3 rounded">
                          <div class="row g-2">
                            <div class="col-6"><strong>Brand:</strong> ${escapeHtml(car.brand)}</div>
                            <div class="col-6"><strong>Model:</strong> ${escapeHtml(car.name)}</div>
                            <div class="col-6"><strong>Category:</strong> ${escapeHtml(car.category || 'N/A')}</div>
                            <div class="col-6"><strong>Price:</strong> ${window.AutoWorldData.formatPKR(car.price)}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="col-12">
                        <h6 class="fw-semibold">Customization Options</h6>
                        <div class="form-check mb-2">
                          <input class="form-check-input" type="checkbox" value="premium" id="premiumPackage" name="options">
                          <label class="form-check-label" for="premiumPackage">
                            Premium Package (+PKR 50,000)
                            <div class="small text-muted">Leather seats, sunroof, premium audio</div>
                          </label>
                        </div>
                        <div class="form-check mb-2">
                          <input class="form-check-input" type="checkbox" value="sport" id="sportPackage" name="options">
                          <label class="form-check-label" for="sportPackage">
                            Sport Package (+PKR 75,000)
                            <div class="small text-muted">Sport suspension, body kit, alloy wheels</div>
                          </label>
                        </div>
                        <div class="form-check mb-2">
                          <input class="form-check-input" type="checkbox" value="tech" id="techPackage" name="options">
                          <label class="form-check-label" for="techPackage">
                            Tech Package (+PKR 40,000)
                            <div class="small text-muted">Navigation, parking sensors, cruise control</div>
                          </label>
                        </div>
                        <div class="form-check mb-2">
                          <input class="form-check-input" type="checkbox" value="safety" id="safetyPackage" name="options">
                          <label class="form-check-label" for="safetyPackage">
                            Safety Package (+PKR 30,000)
                            <div class="small text-muted">Airbags, ABS, traction control</div>
                          </label>
                        </div>
                      </div>
                      
                      <div class="col-12">
                        <h6 class="fw-semibold">Color Preference</h6>
                        <select class="form-select" id="colorPreference" name="color">
                          <option value="">Select Color</option>
                          <option value="pearl-white">Pearl White</option>
                          <option value="metallic-black">Metallic Black</option>
                          <option value="silver">Silver</option>
                          <option value="navy-blue">Navy Blue</option>
                          <option value="red">Red</option>
                          <option value="gray">Gray</option>
                          <option value="beige">Beige</option>
                        </select>
                      </div>
                      
                      <div class="col-md-6">
                        <label class="form-label">Delivery Timeline</label>
                        <select class="form-select" id="deliveryTime" name="delivery">
                          <option value="immediate">Immediate (Available in stock)</option>
                          <option value="1week">1 Week</option>
                          <option value="2weeks">2 Weeks</option>
                          <option value="1month">1 Month</option>
                          <option value="custom">Custom (Specify below)</option>
                        </select>
                      </div>
                      
                      <div class="col-md-6">
                        <label class="form-label">Payment Method</label>
                        <select class="form-select" id="paymentMethod" name="payment">
                          <option value="full">Full Payment</option>
                          <option value="finance">Bank Financing</option>
                          <option value="lease">Lease Option</option>
                          <option value="installment">Installment Plan</option>
                        </select>
                      </div>
                      
                      <div class="col-12">
                        <label class="form-label">Additional Requirements</label>
                        <textarea class="form-control" id="additionalRequirements" name="requirements" rows="3" placeholder="Any specific requirements or questions..."></textarea>
                      </div>
                      
                      <div class="col-12">
                        <div class="alert alert-info">
                          <h6 class="alert-heading"><i class="bi bi-info-circle me-2"></i>Estimated Total</h6>
                          <div class="d-flex justify-content-between align-items-center">
                            <span>Base Price:</span>
                            <strong id="basePrice">${window.AutoWorldData.formatPKR(car.price)}</strong>
                          </div>
                          <div class="d-flex justify-content-between align-items-center">
                            <span>Additional Options:</span>
                            <strong id="optionsPrice">PKR 0</strong>
                          </div>
                          <hr>
                          <div class="d-flex justify-content-between align-items-center">
                            <h5 class="mb-0">Estimated Total:</h5>
                            <h5 class="mb-0 text-primary" id="totalPrice">${window.AutoWorldData.formatPKR(car.price)}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" class="btn btn-primary" onclick="submitQuote('${carId}')">
                <i class="bi bi-send me-2"></i>Request Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Remove existing modal if any
    const existingModal = document.getElementById('quoteModal');
    if (existingModal) {
      existingModal.remove();
    }

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('quoteModal'));
    modal.show();

    // Add event listeners for price calculation
    const checkboxes = document.querySelectorAll('input[name="options"]');
    const basePrice = car.price;
    
    function updatePrice() {
      let optionsTotal = 0;
      checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
          switch(checkbox.value) {
            case 'premium': optionsTotal += 50000; break;
            case 'sport': optionsTotal += 75000; break;
            case 'tech': optionsTotal += 40000; break;
            case 'safety': optionsTotal += 30000; break;
          }
        }
      });
      
      document.getElementById('optionsPrice').textContent = window.AutoWorldData.formatPKR(optionsTotal);
      document.getElementById('totalPrice').textContent = window.AutoWorldData.formatPKR(basePrice + optionsTotal);
    }

    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('change', updatePrice);
    });
  }

  function submitQuote(carId) {
    const car = window.AutoWorldData.cars.find(c => c.id === carId);
    if (!car) return;

    const form = document.getElementById('quoteForm');
    const formData = new FormData(form);
    
    // Collect selected options
    const selectedOptions = [];
    document.querySelectorAll('input[name="options"]:checked').forEach(checkbox => {
      selectedOptions.push(checkbox.value);
    });

    const quoteData = {
      carId: carId,
      carName: car.name,
      basePrice: car.price,
      options: selectedOptions,
      color: formData.get('color'),
      delivery: formData.get('delivery'),
      payment: formData.get('payment'),
      requirements: formData.get('requirements'),
      timestamp: new Date().toISOString()
    };

    // Save to localStorage for quote tracking
    let quotes = JSON.parse(localStorage.getItem('autoworld_quotes') || '[]');
    quotes.push(quoteData);
    localStorage.setItem('autoworld_quotes', JSON.stringify(quotes));

    // Show success message
    const modal = bootstrap.Modal.getInstance(document.getElementById('quoteModal'));
    modal.hide();

    // Show notification
    showNotification('Quote request submitted successfully! We will contact you within 24 hours.', 'success');

    // Log the quote data (in real app, this would be sent to server)
    console.log('Quote submitted:', quoteData);
  }

  function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.innerHTML = `
      <i class="bi bi-check-circle me-2"></i>${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 5000);
  }

  return {card, render, showQuoteOptions};
})();

// Make addToCartFromCatalogue globally available
function addToCartFromCatalogue(carId, carName, carImage, carPrice, carBrand) {
  if (window.AutoWorldCart && window.AutoWorldCart.addItem) {
    const carItem = {
      id: carId,
      name: carName,
      image: carImage,
      price: carPrice,
      brand: carBrand,
      category: 'Car',
      quantity: 1
    };
    
    window.AutoWorldCart.addItem(carItem);
  } else {
    alert('Cart system is not available. Please refresh the page and try again.');
  }
}
