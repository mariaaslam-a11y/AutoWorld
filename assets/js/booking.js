window.AutoWorldBooking=(function(){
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

  function getSelectedPayment(){
    var el=document.querySelector('input[name="paymentMethod"]:checked');
    return el ? el.value : 'cash';
  }

  function togglePaymentFields(){
    var method=getSelectedPayment();
    var bank=byId('bankFields');
    var card=byId('cardFields');

    bank.classList.toggle('d-none', method!=='bank');
    card.classList.toggle('d-none', method!=='card');
  }

  function renderCar(car){
    var holder=byId('bookingCarCard');
    if(!holder){
      console.warn('bookingCarCard element not found');
      return;
    }

    if(!car){
      holder.innerHTML=''
        +'<div class="alert alert-warning">'
        +'<div class="fw-semibold">No Car Selected</div>'
        +'<div class="mt-2">Please select a car from the catalogue to proceed with booking.</div>'
        +'<a class="btn btn-primary mt-3" href="catalogue.html">Browse Catalogue</a>'
        +'</div>';
      return;
    }

    // Check if car has all required properties
    if(!car.id || !car.name || !car.brand || !car.price){
      console.error('Invalid car data:', car);
      holder.innerHTML=''
        +'<div class="alert alert-danger">'
        +'<div class="fw-semibold">Invalid Car Data</div>'
        +'<div class="mt-2">The selected car information is incomplete. Please select another car.</div>'
        +'<a class="btn btn-primary mt-3" href="catalogue.html">Browse Catalogue</a>'
        +'</div>';
      return;
    }

    holder.innerHTML=''
      +'<div class="fw-semibold">Selected Car</div>'
      +'<div class="aw-muted mt-2">'+escapeHtml(car.name)+' • '+escapeHtml(car.brand)+'</div>'
      +'<img class="mt-3 rounded aw-reveal aw-reveal-zoom" src="'+car.image+'" alt="'+escapeHtml(car.name)+'" style="width:100%; height:220px; object-fit:cover;"/>'
      +'<div class="mt-3">'
      +  '<div class="small aw-muted">Price</div>'
      +  '<div class="fw-semibold">'+window.AutoWorldData.formatPKR(car.price)+'</div>'
      +'</div>'
      +'<div class="d-flex flex-wrap gap-2 mt-3">'
      +  '<a class="btn btn-outline-primary" href="cars/'+car.id+'.html">Details</a>'
      +  '<a class="btn btn-outline-primary" href="finance.html?car='+encodeURIComponent(car.id)+'">Finance / EMI</a>'
      +'</div>';

    // Update global selectedCar for the multi-step form
    if(typeof window !== 'undefined'){
      window.selectedCar = car;
    }

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      window.AutoWorldReveal.revealAll();
    }
  }

  function validatePayment(method){
    if(method==='bank'){
      var bankName=byId('bankName');
      var bankRef=byId('bankRef');
      if(!bankName || !bankRef){
        return 'Bank payment fields are not available.';
      }
      if(!bankName.value.trim() || !bankRef.value.trim()){
        return 'Please enter bank name and transaction reference.';
      }
    }
    if(method==='card'){
      var cardHolder=byId('cardHolder');
      var cardNumber=byId('cardNumber');
      if(!cardHolder || !cardNumber){
        return 'Card payment fields are not available.';
      }
      if(!cardHolder.value.trim() || !cardNumber.value.trim()){
        return 'Please enter card holder name and card number (demo).';
      }
      // Basic card number validation (demo)
      if(cardNumber.value.replace(/\s/g, '').length < 16){
        return 'Please enter a valid card number.';
      }
    }
    return null;
  }

  function saveBooking(booking){
    var key='autoworld_bookings';
    var list=[];
    try{
      list=JSON.parse(localStorage.getItem(key) || '[]');
      if(!Array.isArray(list)){
        list=[];
      }
    }catch(e){
      console.warn('Error reading bookings from localStorage:', e);
      list=[];
    }
    
    try{
      list.unshift(booking);
      localStorage.setItem(key, JSON.stringify(list));
      console.log('Booking saved successfully:', booking.id);
    }catch(e){
      console.error('Error saving booking to localStorage:', e);
      alert('There was an error saving your booking. Please try again.');
    }
  }

  function renderSummary(booking){
    var summaryCard=byId('bookingSummaryCard');
    var summaryDiv=byId('bookingSummary');
    
    if(!summaryCard || !summaryDiv){
      console.warn('Summary elements not found');
      return;
    }

    summaryCard.classList.remove('d-none');

    summaryDiv.innerHTML=''
      +'<div class="row g-2">'
      +  '<div class="col-sm-6"><div class="small aw-muted">Booking ID</div><div class="fw-semibold">'+escapeHtml(booking.id)+'</div></div>'
      +  '<div class="col-sm-6"><div class="small aw-muted">Date</div><div class="fw-semibold">'+escapeHtml(booking.preferredDate)+'</div></div>'
      +  '<div class="col-sm-6"><div class="small aw-muted">Customer</div><div class="fw-semibold">'+escapeHtml(booking.customer.name)+'</div></div>'
      +  '<div class="col-sm-6"><div class="small aw-muted">Phone</div><div class="fw-semibold">'+escapeHtml(booking.customer.phone)+'</div></div>'
      +  '<div class="col-12"><div class="small aw-muted">Car</div><div class="fw-semibold">'+escapeHtml(booking.car.name)+' ('+escapeHtml(booking.car.brand)+')</div></div>'
      +  '<div class="col-12"><div class="small aw-muted">Payment</div><div class="fw-semibold text-capitalize">'+escapeHtml(booking.payment.method)+'</div></div>'
      +'</div>';

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      window.AutoWorldReveal.revealAll();
    }
  }

  function init(){
    var carId=getQueryParam('car');
    var car=window.AutoWorldData.cars.find(function(c){return c.id===carId;}) || null;
    renderCar(car);

    document.querySelectorAll('input[name="paymentMethod"]').forEach(function(r){
      r.addEventListener('change', togglePaymentFields);
    });
    togglePaymentFields();

    // Handle customer form submission
    var customerForm=byId('customerForm');
    if(customerForm){
      customerForm.addEventListener('submit', function(e){
        e.preventDefault();

        if(!car){
          alert('Please select a car first.');
          return;
        }

        // Move to payment step
        if(typeof goToStep === 'function'){
          goToStep(3);
        }
      });
    }

    // Handle payment form submission
    var paymentForm=byId('paymentForm');
    if(paymentForm){
      paymentForm.addEventListener('submit', function(e){
        e.preventDefault();

        if(!car){
          alert('Please select a car first.');
          return;
        }

        var method=getSelectedPayment();
        var paymentError=validatePayment(method);
        if(paymentError){
          alert(paymentError);
          return;
        }

        var booking={
          id:'AW-'+Math.random().toString(16).slice(2,8).toUpperCase(),
          createdAt:new Date().toISOString(),
          preferredDate:byId('bookingDate').value,
          car:{id:car.id, name:car.name, brand:car.brand, price:car.price},
          customer:{
            name:byId('custName') ? byId('custName').value.trim() : '',
            phone:byId('custPhone') ? byId('custPhone').value.trim() : '',
            email:byId('custEmail') ? byId('custEmail').value.trim() : '',
            city:byId('custCity') ? byId('custCity').value.trim() : ''
          },
          notes:byId('notes') ? byId('notes').value.trim() : '',
          payment:{
            method:method,
            bankName:byId('bankName') ? byId('bankName').value.trim() : '',
            bankRef:byId('bankRef') ? byId('bankRef').value.trim() : '',
            cardHolder:byId('cardHolder') ? byId('cardHolder').value.trim() : '',
            cardNumber:byId('cardNumber') ? byId('cardNumber').value.trim() : ''
          }
        };

        saveBooking(booking);
        
        // Show success message
        var successDiv=byId('bookingSuccess');
        if(successDiv){
          successDiv.classList.remove('d-none');
        }
        
        // Redirect to success page or show success step
        if(typeof goToStep === 'function'){
          goToStep(4);
        } else {
          // Fallback: redirect to order confirmation
          setTimeout(function(){
            window.location.href='order-confirmation.html?booking='+booking.id;
          }, 2000);
        }
      });
    }
  }

  return {init:init};
})();
