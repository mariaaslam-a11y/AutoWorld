window.AutoWorldComparison=(function(){
  function pick(id){
    return window.AutoWorldData.cars.find(function(c){return c.id===id;});
  }

  function getCarSpecs(carId){
    var specs = {
      'civic': {
        name: 'Honda Civic',
        price: 'PKR 5,200,000',
        engine: '1.8L Turbo DOHC',
        power: '180 HP @ 6000 RPM',
        torque: '240 Nm @ 1700-5500 RPM',
        mileage: '12-15 km/l',
        fuel: 'Petrol',
        transmission: 'CVT',
        airbags: '6 Airbags',
        abs: 'Yes',
        sunroof: 'Available',
        touchscreen: '9-inch Display',
        climate: 'Dual Zone Auto',
        warranty: '3 Years/100,000 km'
      },
      'corolla': {
        name: 'Toyota Corolla',
        price: 'PKR 4,800,000',
        engine: '1.8L Dual VVT-i',
        power: '138 HP @ 6400 RPM',
        torque: '173 Nm @ 4000 RPM',
        mileage: '11-14 km/l',
        fuel: 'Petrol',
        transmission: 'Automatic',
        airbags: '7 Airbags',
        abs: 'Yes',
        sunroof: 'Available in Top Trim',
        touchscreen: '8-inch Display',
        climate: 'Single Zone Auto',
        warranty: '3 Years/100,000 km'
      },
      'wagonr': {
        name: 'Suzuki Wagon R',
        price: 'PKR 2,100,000',
        engine: '660cc K6A',
        power: '67 HP @ 6000 RPM',
        torque: '90 Nm @ 3500 RPM',
        mileage: '18-22 km/l',
        fuel: 'Petrol',
        transmission: 'Manual/Auto',
        airbags: '2 Airbags',
        abs: 'Yes',
        sunroof: 'Not Available',
        touchscreen: '7-inch Display',
        climate: 'Manual AC',
        warranty: '2 Years/40,000 km'
      },
      'mira': {
        name: 'Daihatsu Mira',
        price: 'PKR 1,800,000',
        engine: '660cc KF',
        power: '58 HP @ 7200 RPM',
        torque: '65 Nm @ 4000 RPM',
        mileage: '20-25 km/l',
        fuel: 'Petrol',
        transmission: 'CVT',
        airbags: '2 Airbags',
        abs: 'Yes',
        sunroof: 'Not Available',
        touchscreen: '7-inch Display',
        climate: 'Manual AC',
        warranty: '2 Years/40,000 km'
      },
      'accord': {
        name: 'Honda Accord',
        price: 'PKR 8,500,000',
        engine: '2.0L Turbo',
        power: '252 HP @ 6500 RPM',
        torque: '370 Nm @ 1500-4000 RPM',
        mileage: '10-12 km/l',
        fuel: 'Petrol',
        transmission: '10-Speed Automatic',
        airbags: '8 Airbags',
        abs: 'Yes',
        sunroof: 'Available',
        touchscreen: '10-inch Display',
        climate: 'Tri Zone Auto',
        warranty: '4 Years/100,000 km'
      },
      'focus': {
        name: 'Ford Focus',
        price: 'PKR 3,800,000',
        engine: '1.5L EcoBoost',
        power: '150 HP @ 6000 RPM',
        torque: '240 Nm @ 1600-5000 RPM',
        mileage: '13-16 km/l',
        fuel: 'Petrol',
        transmission: 'Automatic',
        airbags: '6 Airbags',
        abs: 'Yes',
        sunroof: 'Available',
        touchscreen: '8-inch Display',
        climate: 'Dual Zone Auto',
        warranty: '3 Years/100,000 km'
      },
      'mustang': {
        name: 'Ford Mustang',
        price: 'PKR 12,000,000',
        engine: '5.0L V8',
        power: '450 HP @ 7000 RPM',
        torque: '529 Nm @ 4600 RPM',
        mileage: '8-10 km/l',
        fuel: 'Petrol',
        transmission: '10-Speed Automatic',
        airbags: '6 Airbags',
        abs: 'Yes',
        sunroof: 'Available',
        touchscreen: '12-inch Display',
        climate: 'Dual Zone Auto',
        warranty: '3 Years/60,000 km'
      },
      'fiesta': {
        name: 'Ford Fiesta',
        price: 'PKR 2,600,000',
        engine: '1.5L Ti-VCT',
        power: '120 HP @ 6300 RPM',
        torque: '150 Nm @ 4500 RPM',
        mileage: '15-18 km/l',
        fuel: 'Petrol',
        transmission: 'Automatic',
        airbags: '4 Airbags',
        abs: 'Yes',
        sunroof: 'Not Available',
        touchscreen: '8-inch Display',
        climate: 'Single Zone Auto',
        warranty: '3 Years/100,000 km'
      },
      'ranger': {
        name: 'Ford Ranger',
        price: 'PKR 7,200,000',
        engine: '2.2L Duratorq',
        power: '158 HP @ 3200 RPM',
        torque: '385 Nm @ 1600-2500 RPM',
        mileage: '9-11 km/l',
        fuel: 'Diesel',
        transmission: '6-Speed Automatic',
        airbags: '6 Airbags',
        abs: 'Yes',
        sunroof: 'Not Available',
        touchscreen: '8-inch Display',
        climate: 'Single Zone Auto',
        warranty: '3 Years/100,000 km'
      }
    };
    return specs[carId] || null;
  }

  function row(label, val1, val2, val3){
    return '<tr>'
      +'<td class="fw-semibold">'+label+'</td>'
      +'<td>'+(val1 || '-')+'</td>'
      +'<td>'+(val2 || '-')+'</td>'
      +'<td>'+(val3 || '-')+'</td>'
      +'</tr>';
  }

  function renderComparison(car1Id, car2Id, car3Id){
    var tbody=document.querySelector('#compareTableBody');
    var car1Header=document.querySelector('#car1Header');
    var car2Header=document.querySelector('#car2Header');
    var car3Header=document.querySelector('#car3Header');
    
    if(!tbody){return;}

    var car1 = car1Id ? getCarSpecs(car1Id) : null;
    var car2 = car2Id ? getCarSpecs(car2Id) : null;
    var car3 = car3Id ? getCarSpecs(car3Id) : null;

    // Update headers
    car1Header.textContent = car1 ? car1.name : 'Car 1';
    car2Header.textContent = car2 ? car2.name : 'Car 2';
    car3Header.textContent = car3 ? car3.name : 'Car 3';

    tbody.innerHTML=''
      +row('Price', car1 ? car1.price : null, car2 ? car2.price : null, car3 ? car3.price : null)
      +row('Engine', car1 ? car1.engine : null, car2 ? car2.engine : null, car3 ? car3.engine : null)
      +row('Power', car1 ? car1.power : null, car2 ? car2.power : null, car3 ? car3.power : null)
      +row('Torque', car1 ? car1.torque : null, car2 ? car2.torque : null, car3 ? car3.torque : null)
      +row('Mileage', car1 ? car1.mileage : null, car2 ? car2.mileage : null, car3 ? car3.mileage : null)
      +row('Fuel', car1 ? car1.fuel : null, car2 ? car2.fuel : null, car3 ? car3.fuel : null)
      +row('Transmission', car1 ? car1.transmission : null, car2 ? car2.transmission : null, car3 ? car3.transmission : null)
      +row('Airbags', car1 ? car1.airbags : null, car2 ? car2.airbags : null, car3 ? car3.airbags : null)
      +row('ABS', car1 ? car1.abs : null, car2 ? car2.abs : null, car3 ? car3.abs : null)
      +row('Sunroof', car1 ? car1.sunroof : null, car2 ? car2.sunroof : null, car3 ? car3.sunroof : null)
      +row('Touchscreen', car1 ? car1.touchscreen : null, car2 ? car2.touchscreen : null, car3 ? car3.touchscreen : null)
      +row('Climate Control', car1 ? car1.climate : null, car2 ? car2.climate : null, car3 ? car3.climate : null)
      +row('Warranty', car1 ? car1.warranty : null, car2 ? car2.warranty : null, car3 ? car3.warranty : null);
  }

  function init(){
    var compareBtn=document.getElementById('compareBtn');
    var resetBtn=document.getElementById('resetBtn');
    var car1Select=document.getElementById('car1Select');
    var car2Select=document.getElementById('car2Select');
    var car3Select=document.getElementById('car3Select');
    var comparisonResults=document.getElementById('comparisonResults');
    var defaultAlert=document.getElementById('defaultAlert');

    if(compareBtn){
      compareBtn.addEventListener('click', function(){
        var car1Id=car1Select.value;
        var car2Id=car2Select.value;
        var car3Id=car3Select.value;

        if(!car1Id && !car2Id && !car3Id){
          alert('Please select at least one car to compare.');
          return;
        }

        renderComparison(car1Id, car2Id, car3Id);
        comparisonResults.style.display='block';
        defaultAlert.style.display='none';
      });
    }

    if(resetBtn){
      resetBtn.addEventListener('click', function(){
        car1Select.value='';
        car2Select.value='';
        car3Select.value='';
        comparisonResults.style.display='none';
        defaultAlert.style.display='block';
      });
    }
  }

  function render(){
    // Keep old render for backward compatibility
    var tbody=document.querySelector('#compareTable tbody');
    if(!tbody){return;}

    var civic=pick('civic');
    var corolla=pick('corolla');
    var wagonr=pick('wagonr');

    tbody.innerHTML=''
      +row('Price', window.AutoWorldData.formatPKR(civic.price), window.AutoWorldData.formatPKR(corolla.price), window.AutoWorldData.formatPKR(wagonr.price))
      +row('Engine', '1.8L Turbo DOHC', '1.8L Dual VVT-i', '660cc K6A')
      +row('Power', '180 HP @ 6000 RPM', '138 HP @ 6400 RPM', '67 HP @ 6000 RPM')
      +row('Torque', '240 Nm @ 1700-5500 RPM', '173 Nm @ 4000 RPM', '90 Nm @ 3500 RPM')
      +row('Mileage', civic.mileage, corolla.mileage, wagonr.mileage)
      +row('Fuel', civic.fuel, corolla.fuel, wagonr.fuel)
      +row('Transmission', civic.transmission, corolla.transmission, wagonr.transmission)
      +row('Airbags', '6 Airbags', '7 Airbags', '2 Airbags')
      +row('ABS', 'Yes', 'Yes', 'Yes')
      +row('Sunroof', 'Available', 'Available in Top Trim', 'Not Available')
      +row('Touchscreen', '9-inch Display', '8-inch Display', '7-inch Display')
      +row('Climate Control', 'Dual Zone Auto', 'Single Zone Auto', 'Manual AC')
      +row('Warranty', civic.warranty, corolla.warranty, wagonr.warranty)
      +row('Best For', 'Comfort + performance', 'Reliability + resale', 'Budget + city driving');
  }

  return {render:render, init:init};
})();
