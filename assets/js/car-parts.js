window.AutoWorldCarParts=(function(){
  function escapeHtml(s){
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;')
      .replaceAll('"','&quot;')
      .replaceAll("'",'&#039;');
  }

  function getCategoryIcon(category) {
    var icons = {
      'Engine': '<i class="bi bi-gear-fill"></i>',
      'Brakes': '<i class="bi bi-shield-fill-exclamation"></i>',
      'Filters': '<i class="bi bi-funnel-fill"></i>',
      'Electrical': '<i class="bi bi-lightning-fill"></i>',
      'Accessories': '<i class="bi bi-box-fill"></i>',
      'Fluids': '<i class="bi bi-droplet-fill"></i>'
    };
    return icons[category] || '<i class="bi bi-tools"></i>';
  }

  function getCategoryClass(category) {
    return category.toLowerCase().replace(' ', '-');
  }

  function generateStars(rating) {
    var fullStars = Math.floor(rating);
    var hasHalfStar = rating % 1 !== 0;
    var stars = '';
    
    for (var i = 0; i < fullStars; i++) {
      stars += '<i class="bi bi-star-fill text-warning"></i>';
    }
    if (hasHalfStar) {
      stars += '<i class="bi bi-star-half text-warning"></i>';
    }
    for (var i = Math.ceil(rating); i < 5; i++) {
      stars += '<i class="bi bi-star text-warning"></i>';
    }
    
    return stars;
  }

  function card(p){
    var fits=(p.fits || []).map(escapeHtml).join(', ') || 'All models';
    var categoryClass = getCategoryClass(p.category);
    var categoryIcon = getCategoryIcon(p.category);
    
    // Generate random rating between 3.5 and 5.0
    var rating = (Math.random() * 1.5 + 3.5).toFixed(1);
    var reviews = Math.floor(Math.random() * 200 + 50);
    
    // Generate delivery info
    var deliveryDays = Math.floor(Math.random() * 4 + 1);
    var deliveryText = deliveryDays === 1 ? 'Next Day Delivery' : deliveryDays + ' Days Delivery';
    var isExpress = deliveryDays <= 2;
    
    return ''
      +'<div class="col-md-6 col-lg-4 col-xl-3">'
      +  '<div class="card aw-parts-card h-100 aw-reveal">'
      +    '<div class="aw-parts-image-wrapper">'
      +      '<img src="'+p.image+'" class="aw-parts-image" alt="'+escapeHtml(p.name)+'"/>'
      +      '<div class="aw-parts-category">'+categoryIcon+' '+escapeHtml(p.category)+'</div>'
      +      '<div class="aw-parts-price">'+window.AutoWorldData.formatPKR(p.price)+'</div>'
      +      (isExpress ? '<div class="aw-parts-express"><i class="bi bi-lightning-fill"></i> Express</div>' : '')
      +    '</div>'
      +    '<div class="aw-parts-body d-flex flex-column">'
      +      '<div class="aw-parts-name">'+escapeHtml(p.name)+'</div>'
      +      '<div class="aw-parts-fits">'
      +        '<span class="aw-parts-fits-icon"><i class="bi bi-car-front-fill"></i></span>'
      +        '<span>Fits: '+fits+'</span>'
      +      '</div>'
      +      '<div class="aw-parts-reviews">'
      +        '<div class="aw-parts-rating">'+generateStars(rating)+'</div>'
      +        '<div class="aw-parts-reviews-text">'+rating+' ('+reviews+' reviews)</div>'
      +      '</div>'
      +      '<div class="aw-parts-delivery">'
      +        '<span class="aw-parts-delivery-icon"><i class="bi bi-truck"></i></span>'
      +        '<span class="aw-parts-delivery-text">'+deliveryText+'</span>'
      +      '</div>'
      +      '<div class="mt-auto">'
      +        '<div class="aw-parts-badge '+categoryClass+'">'+escapeHtml(p.category)+'</div>'
      +        '<div class="aw-parts-actions">'
      +          '<button class="btn btn-primary aw-add-to-cart" data-part="'+encodeURIComponent(p.name)+'" data-price="'+p.price+'">'
      +            '<span class="aw-cart-icon"><i class="bi bi-cart-fill"></i></span> Add to Cart'
      +          '</button>'
      +          '<button class="btn btn-success aw-buy-now" data-part="'+encodeURIComponent(p.name)+'" data-price="'+p.price+'">'
      +            '<span class="aw-buy-icon"><i class="bi bi-bolt-fill"></i></span> Buy Now'
      +          '</button>'
      +        '</div>'
      +      '</div>'
      +    '</div>'
      +  '</div>'
      +'</div>';
  }

  function render(){
    var grid=document.getElementById('partsGrid');
    if(!grid){return;}

    var list=window.AutoWorldData.carParts || [];
    grid.innerHTML=list.map(card).join('') || '<div class="aw-muted">No parts found.</div>';

    // Add event listeners for buttons
    setTimeout(function() {
      // Add to Cart buttons
      document.querySelectorAll('.aw-add-to-cart').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var partName = decodeURIComponent(this.dataset.part);
          var price = this.dataset.price;
          showNotification(partName + ' added to cart!', 'success');
        });
      });

      // Buy Now buttons
      document.querySelectorAll('.aw-buy-now').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var partName = decodeURIComponent(this.dataset.part);
          var price = this.dataset.price;
          showNotification('Processing order for ' + partName + '...', 'info');
        });
      });
    }, 100);

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      setTimeout(function(){
        window.AutoWorldReveal.revealAll();
      }, 100);
    }
  }

  function showNotification(message, type) {
    // Create notification element
    var notification = document.createElement('div');
    notification.className = 'aw-notification aw-notification-' + type;
    notification.innerHTML = '<span class="aw-notification-icon">' + 
      (type === 'success' ? '<i class="bi bi-check-circle-fill text-success"></i>' : type === 'info' ? '<i class="bi bi-info-circle-fill text-info"></i>' : '<i class="bi bi-exclamation-triangle-fill text-warning"></i>') + 
      '</span> ' + message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show with animation
    setTimeout(function() {
      notification.classList.add('aw-notification-show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(function() {
      notification.classList.remove('aw-notification-show');
      setTimeout(function() {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  return {render:render};
})();
