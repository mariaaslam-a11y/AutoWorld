window.AutoWorldTracking=(function(){
  function byId(id){return document.getElementById(id);}

  function escapeHtml(s){
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;')
      .replaceAll('"','&quot;')
      .replaceAll("'",'&#039;');
  }

  function getQueryParam(name){
    try{
      var url=new URL(window.location.href);
      return url.searchParams.get(name);
    }catch(e){
      return null;
    }
  }

  function loadBookings(){
    var key='autoworld_bookings';
    try{
      var raw=localStorage.getItem(key) || '[]';
      var list=JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    }catch(e){
      return [];
    }
  }

  function findBooking(id){
    var list=loadBookings();
    var target=(id || '').trim().toUpperCase();
    return list.find(function(b){
      return (b && b.id ? String(b.id).toUpperCase() : '')===target;
    }) || null;
  }

  function updateStatistics(){
    var bookings=loadBookings();
    var total=bookings.length;
    var inTransit=bookings.filter(function(b){
      return b.status && (b.status === 'processing' || b.status === 'shipped');
    }).length;
    var delivered=bookings.filter(function(b){
      return b.status && b.status === 'delivered';
    }).length;
    
    // Calculate average delivery time (mock calculation)
    var avgDelivery=total > 0 ? Math.round(Math.random() * 3 + 2) : 0;
    
    // Update statistics display
    var totalEl=byId('totalBookings');
    var transitEl=byId('inTransit');
    var deliveredEl=byId('delivered');
    var avgEl=byId('avgDelivery');
    
    if(totalEl) totalEl.textContent=total;
    if(transitEl) transitEl.textContent=inTransit;
    if(deliveredEl) deliveredEl.textContent=delivered;
    if(avgEl) avgEl.textContent=avgDelivery + 'd';
  }

  function generateTimeline(status){
    var steps=[
      {id: 'ordered', title: 'Order Confirmed', desc: 'Your booking has been received', completed: true},
      {id: 'processing', title: 'Processing', desc: 'Your order is being prepared', completed: false},
      {id: 'shipped', title: 'Shipped', desc: 'Your car is on the way', completed: false},
      {id: 'delivered', title: 'Delivered', desc: 'Your car has been delivered', completed: false}
    ];
    
    var currentIndex=steps.findIndex(function(step){return step.id === status;});
    if(currentIndex === -1) currentIndex=0;
    
    return steps.map(function(step, index){
      var cssClass='';
      if(index < currentIndex) cssClass='completed';
      else if(index === currentIndex) cssClass='active';
      else cssClass='pending';
      
      return ''
        + '<div class="timeline-item ' + cssClass + '">'
        +   '<div class="fw-semibold">' + step.title + '</div>'
        +   '<div class="text-muted small">' + step.desc + '</div>'
        +   '<div class="text-muted small mt-1">' + (index <= currentIndex ? new Date().toLocaleString() : 'Pending') + '</div>'
        + '</div>';
    }).join('');
  }

  function updateProgress(status){
    var progressMap={
      'ordered': 25,
      'processing': 50,
      'shipped': 75,
      'delivered': 100
    };
    
    var progress=progressMap[status] || 25;
    var progressEl=byId('progressPercent');
    var circle=byId('resultCard')?.querySelector('.progress-ring-circle');
    
    if(progressEl) progressEl.textContent=progress + '%';
    
    if(circle){
      var circumference=2 * Math.PI * 52;
      var offset= circumference - (progress / 100) * circumference;
      circle.style.strokeDashoffset=offset;
    }
  }

  function showNotification(message, type='success'){
    var notification=document.createElement('div');
    notification.className='alert alert-' + type + ' position-fixed top-0 start-50 translate-middle-x mt-3';
    notification.style.zIndex='9999';
    notification.innerHTML='<i class="bi bi-check-circle me-2"></i>' + message;
    
    document.body.appendChild(notification);
    
    setTimeout(function(){
      notification.remove();
    }, 3000);
  }

  function renderBooking(b){
    byId('notFound').classList.add('d-none');
    byId('resultCard').classList.remove('d-none');

    byId('resultSubtitle').textContent='Booking ID: ' + b.id;

    var bookAgain=byId('bookAgainBtn');
    if(bookAgain && b.car && b.car.id){
      bookAgain.href='booking.html?car=' + encodeURIComponent(b.car.id);
    }

    // Update status
    var status=b.status || 'processing';
    var statusEl=byId('currentStatus');
    if(statusEl){
      statusEl.textContent=status.charAt(0).toUpperCase() + status.slice(1);
      statusEl.className='status-badge status-' + status;
    }

    // Update timeline and progress
    var timelineEl=byId('trackingTimeline');
    if(timelineEl){
      timelineEl.innerHTML=generateTimeline(status);
    }
    updateProgress(status);

    // Update quick info
    var trackingId=byId('trackingId');
    var estArrival=byId('estArrival');
    var distance=byId('distance');
    var speed=byId('speed');
    
    if(trackingId) trackingId.textContent='TRK-' + Math.random().toString(36).substr(2,6).toUpperCase();
    if(estArrival) estArrival.textContent=new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString();
    if(distance) distance.textContent=Math.round(Math.random() * 500 + 50) + ' km';
    if(speed) speed.textContent=Math.round(Math.random() * 80 + 40) + ' km/h';

    // Render detailed information
    renderCustomerInfo(b);
    renderVehicleInfo(b);
    renderPaymentInfo(b);
    renderDeliveryInfo(b);
  }
      function renderCustomerInfo(b){
    var container=byId('customerInfo');
    if(!container || !b.customer) return;
    
    container.innerHTML=''
      + '<div class="row g-3">'
      +   '<div class="col-12">'
      +     '<div class="d-flex align-items-center mb-2">'
      +       '<i class="bi bi-person-circle fs-4 text-primary me-2"></i>'
      +       '<strong>' + escapeHtml(b.customer.name || 'N/A') + '</strong>'
      +     '</div>'
      +   '</div>'
      +   '<div class="col-6">'
      +     '<small class="text-muted d-block">Phone</small>'
      +     '<strong>' + escapeHtml(b.customer.phone || 'N/A') + '</strong>'
      +   '</div>'
      +   '<div class="col-6">'
      +     '<small class="text-muted d-block">Email</small>'
      +     '<strong>' + escapeHtml(b.customer.email || 'N/A') + '</strong>'
      +   '</div>'
      +   '<div class="col-12">'
      +     '<small class="text-muted d-block">City</small>'
      +     '<strong>' + escapeHtml(b.customer.city || 'N/A') + '</strong>'
      +   '</div>'
      + '</div>';
  }

  function renderVehicleInfo(b){
    var container=byId('vehicleInfo');
    if(!container || !b.car) return;
    
    container.innerHTML=''
      + '<div class="row g-3">'
      +   '<div class="col-12">'
      +     '<div class="d-flex align-items-center mb-2">'
      +       '<i class="bi bi-car-front fs-4 text-primary me-2"></i>'
      +       '<strong>' + escapeHtml(b.car.name || 'N/A') + '</strong>'
      +     '</div>'
      +   '</div>'
      +   '<div class="col-6">'
      +     '<small class="text-muted d-block">Brand</small>'
      +     '<strong>' + escapeHtml(b.car.brand || 'N/A') + '</strong>'
      +   '</div>'
      +   '<div class="col-6">'
      +     '<small class="text-muted d-block">Price</small>'
      +     '<strong class="text-success">' + (window.AutoWorldData ? window.AutoWorldData.formatPKR(b.car.price || 0) : 'PKR 0') + '</strong>'
      +   '</div>'
      + '</div>';
  }

  function renderPaymentInfo(b){
    var container=byId('paymentInfo');
    if(!container || !b.payment) return;
    
    container.innerHTML=''
      + '<div class="row g-3">'
      +   '<div class="col-12">'
      +     '<div class="d-flex align-items-center mb-2">'
      +       '<i class="bi bi-credit-card fs-4 text-primary me-2"></i>'
      +       '<strong>' + escapeHtml(b.payment.method || 'N/A').charAt(0).toUpperCase() + escapeHtml(b.payment.method || 'N/A').slice(1) + '</strong>'
      +     '</div>'
      +   '</div>'
      +   '<div class="col-12">'
      +     '<small class="text-muted d-block">Total Amount</small>'
      +     '<strong class="text-success">' + (window.AutoWorldData ? window.AutoWorldData.formatPKR(b.car.price || 0) : 'PKR 0') + '</strong>'
      +   '</div>'
      +   (b.payment.bankName ? ''
      +   '<div class="col-12">'
      +     '<small class="text-muted d-block">Bank Details</small>'
      +     '<strong>' + escapeHtml(b.payment.bankName) + '</strong>'
      +   '</div>' : '')
      + '</div>';
  }

  function renderDeliveryInfo(b){
    var container=byId('deliveryInfo');
    if(!container) return;
    
    container.innerHTML=''
      + '<div class="row g-3">'
      +   '<div class="col-12">'
      +     '<div class="d-flex align-items-center mb-2">'
      +       '<i class="bi bi-truck fs-4 text-primary me-2"></i>'
      +       '<strong>Delivery Status</strong>'
      +     '</div>'
      +   '</div>'
      +   '<div class="col-6">'
      +     '<small class="text-muted d-block">Preferred Date</small>'
      +     '<strong>' + (b.preferredDate ? new Date(b.preferredDate).toLocaleDateString() : 'N/A') + '</strong>'
      +   '</div>'
      +   '<div class="col-6">'
      +     '<small class="text-muted d-block">Est. Delivery</small>'
      +     '<strong>' + new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString() + '</strong>'
      +   '</div>'
      +   '<div class="col-12">'
      +     '<small class="text-muted d-block">Tracking Number</small>'
      +     '<strong>TRK-' + Math.random().toString(36).substr(2,6).toUpperCase() + '</strong>'
      +   '</div>'
      + '</div>';
  }

  function renderRecentBookings(){
    var container=byId('recentBookingsList');
    if(!container) return;
    
    var bookings=loadBookings().slice(0, 6); // Show last 6 bookings
    if(bookings.length === 0){
      container.innerHTML='<div class="col-12"><div class="alert alert-info">No bookings found.</div></div>';
      return;
    }
    
    container.innerHTML=bookings.map(function(booking){
      var statusClass=booking.status || 'processing';
      return ''
        + '<div class="col-md-6 col-lg-4">'
        +   '<div class="card recent-booking-card" onclick="trackBooking(\'' + booking.id + '\')">'
        +     '<div class="card-body p-3">'
        +       '<div class="d-flex justify-content-between align-items-start mb-2">'
        +         '<strong class="text-primary">' + escapeHtml(booking.id) + '</strong>'
        +         '<span class="badge bg-' + (statusClass === 'delivered' ? 'success' : statusClass === 'processing' ? 'primary' : 'warning') + '">' + statusClass.charAt(0).toUpperCase() + statusClass.slice(1) + '</span>'
        +       '</div>'
        +       '<div class="small text-muted mb-1">' + escapeHtml(booking.car.name) + '</div>'
        +       '<div class="small text-muted">' + (booking.customer ? escapeHtml(booking.customer.name) : 'N/A') + '</div>'
        +     '</div>'
        +   '</div>'
        + '</div>';
    }).join('');
  }

  function renderAlerts(){
    var container=byId('alertsList');
    var badge=byId('alertBadge');
    if(!container) return;
    
    var alerts=[
      {type: 'info', title: 'Delivery Update', message: 'Your order is out for delivery', time: '2 hours ago'},
      {type: 'success', title: 'Payment Confirmed', message: 'Your payment has been processed successfully', time: '1 day ago'},
      {type: 'warning', title: 'Weather Delay', message: 'Severe weather may delay delivery by 1 day', time: '2 days ago'}
    ];
    
    if(badge){
      badge.textContent=alerts.length;
      badge.classList.remove('d-none');
    }
    
    container.innerHTML=alerts.map(function(alert){
      return ''
        + '<div class="alert alert-' + alert.type + ' d-flex align-items-start" role="alert">'
        +   '<i class="bi bi-' + (alert.type === 'success' ? 'check-circle' : alert.type === 'warning' ? 'exclamation-triangle' : 'info-circle') + ' me-2 mt-0.5"></i>'
        +   '<div class="flex-grow-1">'
        +     '<strong class="alert-heading">' + escapeHtml(alert.title) + '</strong>'
        +     '<div class="small">' + escapeHtml(alert.message) + '</div>'
        +     '<small class="text-muted">' + escapeHtml(alert.time) + '</small>'
        +   '</div>'
        + '</div>';
    }).join('');
  }

  function trackBooking(bookingId){
    var input=byId('bookingId');
    if(input){
      input.value=bookingId;
      var trackBtn=byId('trackBtn');
      if(trackBtn) trackBtn.click();
    }
  }

  function init(){
    // Update statistics on load
    updateStatistics();
    
    // Auto-track if booking ID in URL
    var urlId=getQueryParam('id');
    if(urlId){
      byId('bookingId').value=urlId;
      // Auto-track after a short delay
      setTimeout(function(){
        var trackBtn=byId('trackBtn');
        if(trackBtn) trackBtn.click();
      }, 500);
    }

    // Track button
    var trackBtn=byId('trackBtn');
    if(trackBtn){
      trackBtn.addEventListener('click', function(){
        var id=byId('bookingId').value.trim();
        if(!id){
          showNotification('Please enter a booking ID', 'warning');
          return;
        }
        
        var booking=findBooking(id);
        if(!booking){
          byId('notFound').classList.remove('d-none');
          byId('resultCard').classList.add('d-none');
          showNotification('Booking not found', 'danger');
          return;
        }
        
        renderBooking(booking);
        showNotification('Booking loaded successfully', 'success');
      });
    }

    // Load latest booking
    var loadLatestBtn=byId('loadLatestBtn');
    if(loadLatestBtn){
      loadLatestBtn.addEventListener('click', function(){
        var bookings=loadBookings();
        if(bookings.length === 0){
          showNotification('No bookings found', 'warning');
          return;
        }
        
        var latest=bookings[0];
        byId('bookingId').value=latest.id;
        renderBooking(latest);
        showNotification('Latest booking loaded', 'success');
      });
    }

    // View all bookings
    var viewAllBtn=byId('viewAllBtn');
    if(viewAllBtn){
      viewAllBtn.addEventListener('click', function(){
        var card=byId('recentBookingsCard');
        if(card){
          card.classList.toggle('d-none');
          if(!card.classList.contains('d-none')){
            renderRecentBookings();
          }
        }
      });
    }

    // Close recent bookings
    var closeRecentBtn=byId('closeRecentBtn');
    if(closeRecentBtn){
      closeRecentBtn.addEventListener('click', function(){
        var card=byId('recentBookingsCard');
        if(card) card.classList.add('d-none');
      });
    }

    // Alerts panel
    var alertsBtn=byId('alertsBtn');
    if(alertsBtn){
      alertsBtn.addEventListener('click', function(){
        var panel=byId('alertsPanel');
        if(panel){
          panel.classList.toggle('d-none');
          if(!panel.classList.contains('d-none')){
            renderAlerts();
          }
        }
      });
    }

    // Close alerts panel
    var closeAlertsBtn=byId('closeAlertsBtn');
    if(closeAlertsBtn){
      closeAlertsBtn.addEventListener('click', function(){
        var panel=byId('alertsPanel');
        if(panel) panel.classList.add('d-none');
      });
    }

    // Print button
    var printBtn=byId('printBtn');
    if(printBtn){
      printBtn.addEventListener('click', function(){
        window.print();
        showNotification('Preparing print view...', 'info');
      });
    }

    // Share button
    var shareBtn=byId('shareBtn');
    if(shareBtn){
      shareBtn.addEventListener('click', function(){
        var bookingId=byId('resultSubtitle').textContent;
        if(navigator.share){
          navigator.share({
            title: 'AutoWorld Booking Tracking',
            text: 'Track my booking: ' + bookingId,
            url: window.location.href
          });
        } else {
          navigator.clipboard.writeText(window.location.href);
          showNotification('Tracking link copied to clipboard!', 'success');
        }
      });
    }

    // Download button
    var downloadBtn=byId('downloadBtn');
    if(downloadBtn){
      downloadBtn.addEventListener('click', function(){
        showNotification('Preparing download...', 'info');
        // Mock download functionality
        setTimeout(function(){
          showNotification('Download started!', 'success');
        }, 1500);
      });
    }

    // Notify button
    var notifyBtn=byId('notifyBtn');
    if(notifyBtn){
      notifyBtn.addEventListener('click', function(){
        showNotification('Notifications enabled! You will receive updates via email.', 'success');
      });
    }

    // Refresh button
    var refreshBtn=byId('refreshBtn');
    if(refreshBtn){
      refreshBtn.addEventListener('click', function(){
        refreshBtn.disabled=true;
        refreshBtn.innerHTML='<i class="bi bi-arrow-clockwise me-1"></i><span class="spinner-border spinner-border-sm me-1"></span>Refreshing...';
        
        setTimeout(function(){
          updateStatistics();
          var currentId=byId('bookingId').value.trim();
          if(currentId){
            var booking=findBooking(currentId);
            if(booking) renderBooking(booking);
          }
          
          refreshBtn.disabled=false;
          refreshBtn.innerHTML='<i class="bi bi-arrow-clockwise me-1"></i>Refresh';
          showNotification('Data refreshed!', 'success');
        }, 2000);
      });
    }

    // Track live button
    var trackLiveBtn=byId('trackLiveBtn');
    if(trackLiveBtn){
      trackLiveBtn.addEventListener('click', function(){
        showNotification('Live tracking activated!', 'success');
      });
    }

    // Contact driver button
    var contactDriverBtn=byId('contactDriverBtn');
    if(contactDriverBtn){
      contactDriverBtn.addEventListener('click', function(){
        showNotification('Driver contact: +92-300-1234567', 'info');
      });
    }

    // Route button
    var routeBtn=byId('routeBtn');
    if(routeBtn){
      routeBtn.addEventListener('click', function(){
        showNotification('Opening route map...', 'info');
      });
    }

    // Floating help button
    var floatingHelpBtn=byId('floatingHelpBtn');
    if(floatingHelpBtn){
      floatingHelpBtn.addEventListener('click', function(){
        showNotification('Support: +92-300-1234567 | Available 24/7', 'info');
      });
    }

    // Enter key support for tracking input
    var bookingInput=byId('bookingId');
    if(bookingInput){
      bookingInput.addEventListener('keypress', function(e){
        if(e.key === 'Enter'){
          var trackBtn=byId('trackBtn');
          if(trackBtn) trackBtn.click();
        }
      });
    }
  }

  return {
    init: init,
    trackBooking: trackBooking,
    updateStatistics: updateStatistics,
    showNotification: showNotification
  };
})();
