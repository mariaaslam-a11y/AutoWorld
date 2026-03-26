window.AutoWorldHomeBooking=(function(){
  function byId(id){return document.getElementById(id);}

  function escapeHtml(s){
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;')
      .replaceAll('"','&quot;')
      .replaceAll("'",'&#039;');
  }

  function getSelectedPayment(){
    var el=document.querySelector('input[name="homePaymentMethod"]:checked');
    return el ? el.value : 'cash';
  }

  function togglePaymentFields(){
    var method=getSelectedPayment();
    var bank=byId('homeBankFields');
    var card=byId('homeCardFields');
    bank.classList.toggle('d-none', method!=='bank');
    card.classList.toggle('d-none', method!=='card');
  }

  function fillCars(){
    var sel=byId('homeBookingCar');
    if(!sel){return;}
    sel.innerHTML=window.AutoWorldData.cars.map(function(c){
      return '<option value="'+c.id+'">'+c.name+' ('+window.AutoWorldData.formatPKR(c.price)+')</option>';
    }).join('');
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
      list=[];
    }
    list.unshift(booking);
    localStorage.setItem(key, JSON.stringify(list));
  }

  function validatePayment(method){
    if(method==='bank'){
      if(!byId('homeBankName').value.trim() || !byId('homeBankRef').value.trim()){
        return 'Please enter bank name and transaction reference.';
      }
    }
    if(method==='card'){
      if(!byId('homeCardHolder').value.trim() || !byId('homeCardNumber').value.trim()){
        return 'Please enter card holder name and card number (demo).';
      }
    }
    return null;
  }

  function renderSummary(booking){
    var card=byId('homeBookingSummaryCard');
    var box=byId('homeBookingSummary');
    card.classList.remove('d-none');

    box.innerHTML=''
      +'<div class="row g-2">'
      +  '<div class="col-sm-6"><div class="small aw-muted">Booking ID</div><div class="fw-semibold">'+escapeHtml(booking.id)+'</div></div>'
      +  '<div class="col-sm-6"><div class="small aw-muted">Preferred Date</div><div class="fw-semibold">'+escapeHtml(booking.preferredDate)+'</div></div>'
      +  '<div class="col-12"><div class="small aw-muted">Car</div><div class="fw-semibold">'+escapeHtml(booking.car.name)+' ('+escapeHtml(booking.car.brand)+')</div></div>'
      +  '<div class="col-12"><div class="small aw-muted">Payment</div><div class="fw-semibold text-capitalize">'+escapeHtml(booking.payment.method)+'</div></div>'
      +'</div>';

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      window.AutoWorldReveal.revealAll();
    }
  }

  function init(){
    if(!byId('homeBookingForm')){
      return;
    }

    fillCars();

    document.querySelectorAll('input[name="homePaymentMethod"]').forEach(function(r){
      r.addEventListener('change', togglePaymentFields);
    });
    togglePaymentFields();

    byId('homeBookingForm').addEventListener('submit', function(e){
      e.preventDefault();

      var carId=byId('homeBookingCar').value;
      var car=window.AutoWorldData.cars.find(function(c){return c.id===carId;}) || null;
      if(!car){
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
        preferredDate:byId('homeBookingDate').value,
        car:{id:car.id, name:car.name, brand:car.brand, price:car.price},
        customer:{
          name:byId('homeCustName').value.trim(),
          phone:byId('homeCustPhone').value.trim(),
          email:byId('homeCustEmail').value.trim(),
          city:byId('homeCustCity').value.trim()
        },
        notes:byId('homeNotes').value.trim(),
        payment:{
          method:method,
          bankName:byId('homeBankName').value.trim(),
          bankRef:byId('homeBankRef').value.trim(),
          cardHolder:byId('homeCardHolder').value.trim(),
          cardNumber:byId('homeCardNumber').value.trim()
        }
      };

      saveBooking(booking);
      byId('homeBookingSuccess').classList.remove('d-none');
      renderSummary(booking);

      byId('homeBookingForm').reset();
      byId('homePmCash').checked=true;
      togglePaymentFields();
    });
  }

  return {init:init};
})();
