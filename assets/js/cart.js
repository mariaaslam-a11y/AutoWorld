// AutoWorld Cart Management System
window.AutoWorldCart = (function() {
  'use strict';

  // Cart configuration
  const config = {
    storageKey: 'autoworld_cart',
    taxRate: 0.17, // 17% tax
    currency: 'PKR'
  };

  // Initialize cart
  function init() {
    if (!localStorage.getItem(config.storageKey)) {
      localStorage.setItem(config.storageKey, JSON.stringify([]));
    }
  }

  // Get cart items
  function getCartItems() {
    try {
      return JSON.parse(localStorage.getItem(config.storageKey) || '[]');
    } catch (e) {
      console.error('Error reading cart:', e);
      return [];
    }
  }

  // Save cart items
  function saveCartItems(items) {
    try {
      localStorage.setItem(config.storageKey, JSON.stringify(items));
      updateCartCount();
      return true;
    } catch (e) {
      console.error('Error saving cart:', e);
      return false;
    }
  }

  // Add item to cart
  function addItem(item) {
    const items = getCartItems();
    const existingItem = items.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      existingItem.quantity += item.quantity || 1;
    } else {
      items.push({
        id: item.id || 'unknown-' + Date.now(),
        name: item.name || 'Unknown Car',
        price: item.price || 0,
        image: item.image || 'https://picsum.photos/seed/car-' + (item.id || 'default') + '/80/80',
        brand: item.brand || 'Unknown Brand',
        category: item.category || item.type || 'Car',
        type: item.type || 'car',
        quantity: item.quantity || 1,
        addedAt: new Date().toISOString()
      });
    }
    
    saveCartItems(items);
    showNotification(`${(item.name || 'Item')} added to cart!`);
    return true;
  }

  // Remove item from cart
  function removeItem(itemId) {
    const items = getCartItems();
    const filteredItems = items.filter(item => item.id !== itemId);
    saveCartItems(filteredItems);
    return true;
  }

  // Update item quantity
  function updateQuantity(itemId, quantity) {
    console.log('Updating quantity:', {itemId, quantity});
    
    if (quantity <= 0) {
      console.log('Quantity is 0 or less, removing item');
      return removeItem(itemId);
    }
    
    const items = getCartItems();
    const item = items.find(cartItem => cartItem.id === itemId);
    
    if (item) {
      const oldQuantity = item.quantity;
      item.quantity = quantity;
      saveCartItems(items);
      
      // Show feedback
      if (quantity > oldQuantity) {
        showNotification(`Quantity increased to ${quantity}`, 'success');
      } else if (quantity < oldQuantity) {
        showNotification(`Quantity decreased to ${quantity}`, 'info');
      }
      
      // Update cart display
      renderCart();
      updateCartCount();
      
      console.log('Quantity updated successfully:', {itemId, oldQuantity, newQuantity: quantity});
      return true;
    }
    
    console.error('Item not found for quantity update:', itemId);
    return false;
  }

  // Clear entire cart
  function clearCart() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
      saveCartItems([]);
      showNotification('Cart cleared successfully!');
      return true;
    }
    return false;
  }

  // Get cart total
  function getCartTotal() {
    const items = getCartItems();
    return items.reduce((total, item) => total + ((item.price || 0) * (item.quantity || 1)), 0);
  }

  // Get cart summary
  function getCartSummary() {
    const items = getCartItems();
    const subtotal = getCartTotal();
    const itemCount = items.reduce((count, item) => count + (item.quantity || 1), 0);
    const tax = subtotal * config.taxRate;
    const total = subtotal + tax;
    
    // Calculate savings (demo: 10% savings on all items)
    const savings = subtotal * 0.1;
    const discountedTotal = subtotal - savings;
    
    return {
      items: items,
      itemCount: itemCount,
      subtotal: subtotal,
      tax: tax,
      total: total,
      savings: savings,
      discountedTotal: discountedTotal,
      totalSavings: savings
    };
  }

  // Render cart on page
  function renderCart() {
    const container = document.getElementById('cartItems');
    const emptyMessage = document.getElementById('cartEmpty');
    const quickActions = document.getElementById('quickActions');
    
    if (!container) return;
    
    const items = getCartItems();
    
    if (items.length === 0) {
      if (emptyMessage) emptyMessage.style.display = 'block';
      if (quickActions) quickActions.style.display = 'none';
      container.innerHTML = '';
      return;
    }
    
    if (emptyMessage) emptyMessage.style.display = 'none';
    if (quickActions) quickActions.style.display = 'block';
    
    container.innerHTML = items.map(item => 
      '<div class="card mb-3 cart-item-card">' +
        '<div class="card-body">' +
          '<div class="row align-items-center">' +
            '<div class="col-md-2">' +
              '<img src="' + (item.image || 'https://picsum.photos/seed/car-' + item.id + '/80/80') + '" alt="' + (item.name || 'Car') + '" class="img-fluid rounded" style="max-height: 80px; object-fit: cover;" onerror="this.src=\'https://picsum.photos/seed/car-' + item.id + '/80/80\'">' +
            '</div>' +
            '<div class="col-md-4">' +
              '<h6 class="fw-semibold">' + (item.name || 'Unknown Car') + '</h6>' +
              '<small class="text-muted">' + (item.brand || 'Unknown Brand') + '</small>' +
              '<div class="mt-2">' +
                '<span class="badge bg-primary">' + (item.category || item.type || 'Car') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="col-md-2">' +
              '<div class="fw-semibold">' + (window.AutoWorldData ? window.AutoWorldData.formatPKR(item.price || 0) : config.currency + ' ' + (item.price || 0).toLocaleString()) + '</div>' +
              '<small class="text-muted">per item</small>' +
            '</div>' +
            '<div class="col-md-2">' +
              '<div class="d-flex align-items-center justify-content-center">' +
                '<button class="btn btn-sm btn-outline-secondary quantity-btn-minus" onclick="window.AutoWorldCart.updateQuantity(\'' + item.id + '\', ' + (item.quantity - 1) + ')" ' + (item.quantity <= 1 ? 'disabled' : '') + ' title="Decrease quantity">' +
                  '<i class="bi bi-dash"></i>' +
                '</button>' +
                '<div class="quantity-display mx-3 px-2 bg-light rounded">' +
                  '<span class="fw-bold text-primary">' + (item.quantity || 1) + '</span>' +
                '</div>' +
                '<button class="btn btn-sm btn-outline-secondary quantity-btn-plus" onclick="window.AutoWorldCart.updateQuantity(\'' + item.id + '\', ' + (item.quantity + 1) + ')" title="Increase quantity">' +
                  '<i class="bi bi-plus"></i>' +
                '</button>' +
              '</div>' +
            '</div>' +
            '<div class="col-md-2 text-end">' +
              '<div class="fw-semibold text-primary">' + (window.AutoWorldData ? window.AutoWorldData.formatPKR((item.price || 0) * (item.quantity || 1)) : config.currency + ' ' + ((item.price || 0) * (item.quantity || 1)).toLocaleString()) + '</div>' +
              '<button class="btn btn-sm btn-outline-danger remove-btn mt-2" onclick="window.AutoWorldCart.removeItem(\'' + item.id + '\')">' +
                '<i class="bi bi-trash"></i>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    ).join('');
    
    // Update cart count
    updateCartCount();
  }

  // Update cart count in navbar
  function updateCartCount() {
    const items = getCartItems();
    const totalItems = items.reduce((count, item) => count + (item.quantity || 1), 0);
    
    // Update any cart count badges
    const cartBadges = document.querySelectorAll('.cart-count');
    cartBadges.forEach(badge => {
      badge.textContent = totalItems;
      badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
    });
    
    // Update cart icon in navbar if it exists
    const cartLinks = document.querySelectorAll('[data-aw-nav="cart"]');
    cartLinks.forEach(link => {
      const icon = link.querySelector('.bi-cart3');
      if (icon && totalItems > 0) {
        // Add badge to cart icon
        let badge = icon.nextElementSibling;
        if (!badge || !badge.classList.contains('cart-count')) {
          badge = document.createElement('span');
          badge.className = 'cart-count badge bg-danger rounded-pill';
          badge.style.cssText = 'position: absolute; top: -8px; right: -8px; font-size: 0.7rem; display: inline-block;';
          icon.parentNode.style.position = 'relative';
          icon.parentNode.appendChild(badge);
        }
        badge.textContent = totalItems;
      }
    });
  }

  // Show notification
  function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.cart-notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3 cart-notification`;
    notification.style.cssText = 'z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
      <i class="bi bi-check-circle me-2"></i>${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
  }

  // Add to cart function for global use
  function addToCart(id, type, name, image, price, brand) {
    return addItem({
      id: id,
      type: type,
      name: name,
      image: image,
      price: price,
      brand: brand,
      quantity: 1
    });
  }

  // Initialize on page load
  function initCart() {
    init();
    renderCart();
    updateCartCount();
  }

  // Public API
  return {
    init: initCart,
    getCartItems: getCartItems,
    addItem: addItem,
    removeItem: removeItem,
    updateQuantity: updateQuantity,
    clearCart: clearCart,
    getCartTotal: getCartTotal,
    getCartSummary: getCartSummary,
    renderCart: renderCart,
    updateCartCount: updateCartCount,
    showNotification: showNotification,
    addToCart: addToCart
  };
})();

// Initialize cart when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing cart...');
  if (typeof window.AutoWorldCart !== 'undefined') {
    window.AutoWorldCart.init();
    console.log('✅ Cart initialized successfully');
  } else {
    console.error('❌ AutoWorldCart not available during initialization');
  }
});

// Also initialize immediately in case DOM is already loaded
if (document.readyState === 'loading') {
  // DOM is still loading, wait for DOMContentLoaded
  console.log('DOM is still loading...');
} else {
  // DOM is already loaded, initialize immediately
  console.log('DOM already loaded, initializing cart immediately...');
  if (typeof window.AutoWorldCart !== 'undefined') {
    window.AutoWorldCart.init();
    console.log('✅ Cart initialized immediately');
  } else {
    console.error('❌ AutoWorldCart not available for immediate initialization');
  }
}

// Make addToCart globally available with fallback
window.addToCart = function(id, type, name, image, price, brand) {
  console.log('addToCart called with:', {id, type, name, image, price, brand});
  
  // Try to initialize cart if not available
  if (typeof window.AutoWorldCart === 'undefined') {
    console.log('Cart not initialized, trying to initialize...');
    if (typeof window.AutoWorldCart === 'undefined') {
      console.error('❌ Cart system failed to load');
      alert('Cart system is not available. Please refresh the page and try again.');
      return false;
    }
  }
  
  if (typeof window.AutoWorldCart !== 'undefined') {
    console.log('AutoWorldCart is available, calling addToCart...');
    try {
      const result = window.AutoWorldCart.addToCart(id, type, name, image, price, brand);
      console.log('addToCart result:', result);
      return result;
    } catch (error) {
      console.error('Error in addToCart:', error);
      alert('Error adding item to cart. Please try again.');
      return false;
    }
  }
  
  console.error('Cart system not loaded');
  alert('Cart system is loading... Please try again in a moment.');
  return false;
};

// Test function
window.testCart = function() {
  console.log('Testing cart system...');
  console.log('AutoWorldCart available:', typeof window.AutoWorldCart !== 'undefined');
  console.log('addToCart function available:', typeof window.addToCart !== 'undefined');
  
  if (typeof window.AutoWorldCart !== 'undefined') {
    console.log('Cart items:', window.AutoWorldCart.getCartItems());
    console.log('Cart total:', window.AutoWorldCart.getCartTotal());
  }
  
  return typeof window.AutoWorldCart !== 'undefined';
};
