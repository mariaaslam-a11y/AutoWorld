window.AutoWorldData=(function(){
  var cars=[
    {
      id:'civic',
      name:'Honda Civic',
      brand:'Honda',
      price:4500000,
      image:'images/honda civic.jpg',
      features:['1600cc','Automatic','Airbags','ABS','Sunroof'],
      warranty:{years:3,km:50000},
      dealer:{name:'Honda Motors Lahore', phone:'+92-42-111001122', address:'Main Boulevard, Lahore'}
    },
    {
      id:'accord',
      name:'Honda Accord',
      brand:'Honda',
      price:8200000,
      image:'images/Honda Accord.jpg',
      features:['2000cc','Automatic','Airbags','ABS','Leather Seats','Sunroof'],
      warranty:{years:3,km:60000},
      dealer:{name:'Honda Motors Islamabad', phone:'+92-51-111001122', address:'F-10 Markaz, Islamabad'}
    },
    {
      id:'corolla',
      name:'Toyota Corolla',
      brand:'Toyota',
      price:4800000,
      image:'images/Toyota Corolla.jpg',
      features:['1800cc','Manual','Airbags','ABS','Climate Control'],
      warranty:{years:3,km:60000},
      dealer:{name:'Toyota Motors Karachi', phone:'+92-21-111009786', address:'Shaheed-e-Millat Road, Karachi'}
    },
    {
      id:'wagonr',
      name:'Suzuki Wagon R',
      brand:'Suzuki',
      price:2100000,
      image:'images/Suzuki Wagon R.jfif',
      features:['1000cc','Manual','Airbags','ABS','Compact'],
      warranty:{years:2,km:40000},
      dealer:{name:'Suzuki Motors Lahore', phone:'+92-42-111788255', address:'Multan Road, Lahore'}
    },
    {
      id:'city',
      name:'Honda City',
      brand:'Honda',
      price:3800000,
      image:'images/Honda City.jpg',
      features:['1500cc','Manual','Airbags','ABS','Fuel Efficient'],
      warranty:{years:3,km:50000},
      dealer:{name:'Honda Motors Lahore', phone:'+92-42-111001122', address:'Main Boulevard, Lahore'}
    },
    {
      id:'yaris',
      name:'Toyota Yaris',
      brand:'Toyota',
      price:3400000,
      image:'images/Toyota Yaris.jfif',
      features:['1300cc','Manual','Airbags','ABS','Compact Sedan'],
      warranty:{years:3,km:50000},
      dealer:{name:'Toyota Motors Karachi', phone:'+92-21-111009786', address:'Shaheed-e-Millat Road, Karachi'}
    },
    {
      id:'alto',
      name:'Suzuki Alto',
      brand:'Suzuki',
      price:1900000,
      image:'images/Suzuki Alto.jfif',
      features:['660cc','Manual','Airbags','ABS','Budget Friendly'],
      warranty:{years:2,km:40000},
      dealer:{name:'Suzuki Motors Lahore', phone:'+92-42-111788255', address:'Multan Road, Lahore'}
    },
    {
      id:'cultus',
      name:'Suzuki Cultus',
      brand:'Suzuki',
      price:2600000,
      image:'images/Suzuki Cultus.jfif',
      features:['1000cc','Manual','Airbags','ABS','Hatchback'],
      warranty:{years:2,km:40000},
      dealer:{name:'Suzuki Motors Lahore', phone:'+92-42-111788255', address:'Multan Road, Lahore'}
    },
    {
      id:'swift',
      name:'Suzuki Swift',
      brand:'Suzuki',
      price:3200000,
      image:'images/Suzuki Swift.jfif',
      features:['1200cc','Manual','Airbags','ABS','Sporty'],
      warranty:{years:2,km:40000},
      dealer:{name:'Suzuki Motors Lahore', phone:'+92-42-111788255', address:'Multan Road, Lahore'}
    },
    {
      id:'mira',
      name:'Daihatsu Mira',
      brand:'Daihatsu',
      price:1600000,
      image:'images/Daihatsu Mira.jfif',
      features:['660cc','Manual','Airbags','ABS','Kei Car'],
      warranty:{years:2,km:30000},
      dealer:{name:'Daihatsu Motors Karachi', phone:'+92-21-111001234', address:'Korangi Creek Road, Karachi'}
    },
    {
      id:'mira-es',
      name:'Daihatsu Mira ES',
      brand:'Daihatsu',
      price:2100000,
      image:'images/Daihatsu Mira ES.jfif',
      features:['660cc','Automatic','Airbags','ABS','Premium Kei'],
      warranty:{years:2,km:30000},
      dealer:{name:'Daihatsu Motors Karachi', phone:'+92-21-111001234', address:'Korangi Creek Road, Karachi'}
    },
    {
      id:'move',
      name:'Daihatsu Move',
      brand:'Daihatsu',
      price:1800000,
      image:'images/Daihatsu Move.jfif',
      features:['660cc','Manual','Airbags','ABS','Spacious'],
      warranty:{years:2,km:30000},
      dealer:{name:'Daihatsu Motors Karachi', phone:'+92-21-111001234', address:'Korangi Creek Road, Karachi'}
    },
    {
      id:'hijet',
      name:'Daihatsu Hijet',
      brand:'Daihatsu',
      price:2200000,
      image:'images/Daihatsu Hijet.jfif',
      features:['660cc','Manual','Airbags','ABS','Mini Van'],
      warranty:{years:2,km:30000},
      dealer:{name:'Daihatsu Motors Karachi', phone:'+92-21-111001234', address:'Korangi Creek Road, Karachi'}
    },
    {
      id:'elantra',
      name:'Hyundai Elantra',
      brand:'Hyundai',
      price:5200000,
      image:'images/Hyundai Elantra.jfif',
      features:['1600cc','Automatic','Airbags','ABS','Sunroof'],
      warranty:{years:3,km:50000},
      dealer:{name:'Hyundai Motors Lahore', phone:'+92-42-111003300', address:'Gulberg, Lahore'}
    },
    {
      id:'sonata',
      name:'Hyundai Sonata',
      brand:'Hyundai',
      price:7800000,
      image:'images/Hyundai Sonata.jfif',
      features:['2000cc','Automatic','Airbags','ABS','Leather Seats'],
      warranty:{years:3,km:60000},
      dealer:{name:'Hyundai Motors Islamabad', phone:'+92-51-111003300', address:'Blue Area, Islamabad'}
    },
    {
      id:'tucson',
      name:'Hyundai Tucson',
      brand:'Hyundai',
      price:9200000,
      image:'images/Hyundai Tucson.jfif',
      features:['2000cc','Automatic','Airbags','ABS','SUV','Sunroof'],
      warranty:{years:3,km:60000},
      dealer:{name:'Hyundai Motors Karachi', phone:'+92-21-111003300', address:'Clifton, Karachi'}
    },
    {
      id:'santro',
      name:'Hyundai Santro',
      brand:'Hyundai',
      price:2800000,
      image:'images/Hyundai Santro.jfif',
      features:['1000cc','Manual','Airbags','ABS','Compact'],
      warranty:{years:3,km:40000},
      dealer:{name:'Hyundai Motors Lahore', phone:'+92-42-111003300', address:'Gulberg, Lahore'}
    },
    {
      id:'picanto',
      name:'Kia Picanto',
      brand:'Kia',
      price:2500000,
      image:'images/Kia Picanto.jfif',
      features:['1000cc','Manual','Airbags','ABS','Hatchback'],
      warranty:{years:3,km:40000},
      dealer:{name:'Kia Motors Lahore', phone:'+92-42-111004400', address:'DHA, Lahore'}
    },
    {
      id:'sportage',
      name:'Kia Sportage',
      brand:'Kia',
      price:8500000,
      image:'images/Kia Sportage.jfif',
      features:['2000cc','Automatic','Airbags','ABS','SUV','Sunroof'],
      warranty:{years:3,km:60000},
      dealer:{name:'Kia Motors Islamabad', phone:'+92-51-111004400', address:'F-8 Markaz, Islamabad'}
    },
    {
      id:'cerato',
      name:'Kia Cerato',
      brand:'Kia',
      price:4800000,
      image:'images/Kia Cerato.jfif',
      features:['1600cc','Automatic','Airbags','ABS','Sedan'],
      warranty:{years:3,km:50000},
      dealer:{name:'Kia Motors Karachi', phone:'+92-21-111004400', address:'Karsaz, Karachi'}
    },
    {
      id:'stonic',
      name:'Kia Stonic',
      brand:'Kia',
      price:4200000,
      image:'images/Kia Stonic.jfif',
      features:['1300cc','Manual','Airbags','ABS','Crossover'],
      warranty:{years:3,km:50000},
      dealer:{name:'Kia Motors Lahore', phone:'+92-42-111004400', address:'DHA, Lahore'}
    },
    {
      id:'corolla-cross',
      name:'Toyota Corolla Cross',
      brand:'Toyota',
      price:9500000,
      image:'images/Toyota Corolla Cross.jfif',
      features:['1800cc','Automatic','Airbags','ABS','SUV','Sunroof'],
      warranty:{years:3,km:60000},
      dealer:{name:'Toyota Motors Karachi', phone:'+92-21-111009786', address:'Shaheed-e-Millat Road, Karachi'}
    },
    {
      id:'fortuner',
      name:'Toyota Fortuner',
      brand:'Toyota',
      price:15000000,
      image:'images/Toyota Fortuner.jfif',
      features:['2700cc','Automatic','Airbags','ABS','4x4','SUV'],
      warranty:{years:3,km:100000},
      dealer:{name:'Toyota Motors Islamabad', phone:'+92-51-111009786', address:'F-10 Markaz, Islamabad'}
    },
   {
id:'alsvin',
name:'Changan Alsvin',
brand:'Changan',
price:4000000,
image:'images/Changan Alsvin.jfif',
features:['1500cc','Automatic','Airbags','ABS','Sedan'],
warranty:{years:5,km:150000},
dealer:{name:'Changan Pakistan', phone:'+92-21-111242642', address:'DHA, Karachi'}
},
{
id:'mg-hs',
name:'MG HS',
brand:'MG',
price:10500000,
image:'images/MG HS.jfif',
features:['2000cc Turbo','Automatic','Airbags','ABS','SUV'],
warranty:{years:5,km:150000},
dealer:{name:'MG Motors Pakistan', phone:'+92-21-111646000', address:'Clifton, Karachi'}
},
{
id:'hilux',
name:'Toyota Hilux Revo',
brand:'Toyota',
price:11500000,
image:'images/Toyota Hilux Revo.jfif',
features:['2800cc','Automatic','Airbags','ABS','Pickup','4x4'],
warranty:{years:3,km:100000},
dealer:{name:'Toyota Motors Islamabad', phone:'+92-51-111009786', address:'F-10 Markaz, Islamabad'}
},
{
id:'dmax',
name:'Isuzu D-Max',
brand:'Isuzu',
price:9800000,
image:'images/Isuzu D-Max.jfif',
features:['3000cc','Manual','Airbags','ABS','Pickup','4x4'],
warranty:{years:5,km:150000},
dealer:{name:'Isuzu Pakistan', phone:'+92-21-111478968', address:'SITE Area, Karachi'}
},
{
id:'saga',
name:'Proton Saga',
brand:'Proton',
price:3200000,
image:'images/Proton Saga.jfif',
features:['1300cc','Automatic','Airbags','ABS','Sedan'],
warranty:{years:5,km:150000},
dealer:{name:'Proton Pakistan', phone:'+92-21-111776866', address:'Shahrah-e-Faisal, Karachi'}
},
{
id:'x70',
name:'Proton X70',
brand:'Proton',
price:8500000,
image:'images/Proton X70.jfif',
features:['1500cc Turbo','Automatic','Airbags','ABS','SUV'],
warranty:{years:5,km:150000},
dealer:{name:'Proton Pakistan', phone:'+92-21-111776866', address:'Shahrah-e-Faisal, Karachi'}
},
{
id:'brv',
name:'Honda BR-V',
brand:'Honda',
price:6300000,
image:'images/Honda BR-V.jfif',
features:['1500cc','Automatic','Airbags','ABS','7 Seater SUV'],
warranty:{years:3,km:100000},
dealer:{name:'Honda Gateway', phone:'+92-42-111466632', address:'Defence Road, Lahore'}
},
    
{
id:'prado',
name:'Toyota Prado',
brand:'Toyota',
price:65000000,
image:'images/Toyota Prado.jfif',
features:['2700cc','Automatic','Airbags','ABS','Luxury SUV','4x4'],
warranty:{years:3,km:100000},
dealer:{name:'Toyota Motors Islamabad', phone:'+92-51-111009786', address:'F-10 Markaz, Islamabad'}
},
{
id:'bolan',
name:'Suzuki Bolan',
brand:'Suzuki',
price:2000000,
image:'images/Suzuki Bolan.jfif',
features:['800cc','Manual','Van','Commercial'],
warranty:{years:2,km:60000},
dealer:{name:'Pak Suzuki Motors', phone:'+92-21-111789456', address:'SITE Area, Karachi'}
},

{
id:'ravi',
name:'Suzuki Ravi',
brand:'Suzuki',
price:1900000,
image:'images/Suzuki Ravi.jfif',
features:['800cc','Manual','Pickup','Commercial'],
warranty:{years:2,km:60000},
dealer:{name:'Pak Suzuki Motors', phone:'+92-21-111789456', address:'SITE Area, Karachi'}
},
    {
id:'glory580',
name:'DFSK Glory 580',
brand:'DFSK',
price:7000000,
image:'images/DFSK Glory 580.jfif',
features:['1500cc Turbo','Automatic','Airbags','ABS','SUV'],
warranty:{years:3,km:100000},
dealer:{name:'DFSK Regal Motors', phone:'+92-21-111773725', address:'Shahrah-e-Faisal, Karachi'}
},
{
id:'haval-h6',
name:'Haval H6',
brand:'Haval',
price:11500000,
image:'images/Haval H6.jfif',
features:['2000cc Turbo','Automatic','Airbags','ABS','SUV'],
warranty:{years:5,km:150000},
dealer:{name:'Haval Pakistan', phone:'+92-21-111142825', address:'DHA, Karachi'}
},
{
id:'jolion',
name:'Haval Jolion',
brand:'Haval',
price:9200000,
image:'images/Haval Jolion.jfif',
features:['1500cc Turbo','Automatic','Airbags','ABS','SUV'],
warranty:{years:5,km:150000},
dealer:{name:'Haval Pakistan', phone:'+92-21-111142825', address:'DHA, Karachi'}
}
  ];

  var banks=[
    {name:'HBL Bank', markupRate:0.19},
    {name:'MCB Bank', markupRate:0.195},
    {name:'UBL Bank', markupRate:0.20},
    {name:'Meezan Bank', markupRate:0.185}
  ];

  var galleryImages=[
    'images/Honda Civic4.jfif',
    'images/Honda Accord4.jfif',
    'images/Toyota Corolla4.jfif',
    'images/Suzuki Wagon R4.jfif',
    'images/honda city4.jfif',
    'images/Toyota Yaris4.jfif',
    'images/Suzuki Alto4.jfif',
    'images/Suzuki Cultus4.jfif',
    'images/Suzuki Swift4.jfif',
    'images/Daihatsu Mira.jfif',
    'images/Daihatsu Mira ES.jfif',
    'images/Daihatsu Move.jfif',
    'images/Daihatsu Hijet.jfif',
    'images/Hyundai Elantra.jfif',
    'images/Hyundai Sonata4.jfif',
    'images/Hyundai Tucson.jfif',
    'images/Hyundai Santro.jfif',
    'images/Kia Picanto.jfif',
    'images/Kia Sportage.jfif',
    'images/Kia Cerato.jfif',
    'images/Kia Stonic.jfif',
    'images/Toyota Corolla Cross.jfif',
    'images/DFSK Glory 580.jfif',
      'images/Haval H6.jfif',
      'images/Haval Jolion.jfif',
      'images/Honda BR-V.jfif',
      'images/Isuzu D-Max.jfif',
      'images/MG HS.jfif',
      'images/Proton Saga.jfif',
      'images/Proton X70.jfif',
      'images/Suzuki Bolan.jfif',
      'images/Suzuki Ravi.jfif',
      'images/Toyota Hilux Revo.jfif'
      

  ];

  var serviceCentres=[
    {
      name:'AutoWorld Service Centre — City Center',
      city:'Lahore',
      address:'Main Boulevard, City Center',
      phone:'+92-300-1111111',
      timings:'Mon–Sat: 10:00 AM – 7:00 PM',
      brands:['Honda','Toyota','Suzuki']
    },
    {
      name:'AutoWorld Quick Service — Airport Road',
      city:'Karachi',
      address:'Airport Road, Showroom Block',
      phone:'+92-300-2222222',
      timings:'Mon–Sat: 9:00 AM – 6:00 PM',
      brands:['Honda']
    },
    {
      name:'AutoWorld Workshop — Ring Road',
      city:'Islamabad',
      address:'Ring Road, Auto Market',
      phone:'+92-300-3333333',
      timings:'Mon–Sat: 10:00 AM – 8:00 PM',
      brands:['Toyota']
    },
    {
      name:'AutoWorld Service Lane — University Road',
      city:'Peshawar',
      address:'University Road, Service Lane',
      phone:'+92-300-4444444',
      timings:'Mon–Sat: 10:00 AM – 7:00 PM',
      brands:['Suzuki']
    },
    {
      name:'AutoWorld Express Care — Mall Road',
      city:'Multan',
      address:'Mall Road, Service Plaza',
      phone:'+92-300-5555555',
      timings:'Mon–Sat: 11:00 AM – 7:00 PM',
      brands:['Honda','Toyota']
    },
    {
      name:'AutoWorld Auto Care — GT Road',
      city:'Rawalpindi',
      address:'GT Road, Workshop Area',
      phone:'+92-300-6666666',
      timings:'Mon–Sat: 10:00 AM – 6:00 PM',
      brands:['Honda','Suzuki']
    }
  ];

  var carParts=[
    {name:'Engine Oil (5W-30)', category:'Fluids', price:6500, fits:['Honda Civic','Toyota Corolla'], image:'images/Engine Oil (5W-30).jfif'},
    {name:'Air Filter', category:'Filters', price:3200, fits:['Honda Civic','Honda Accord'], image:'images/Air Filter.jfif'},
    {name:'Oil Filter', category:'Filters', price:1800, fits:['Honda Civic','Toyota Corolla','Suzuki Wagon R'], image:'images/Oil Filter.jfif'},
    {name:'Brake Pads (Front)', category:'Brakes', price:12000, fits:['Honda Civic','Toyota Corolla'], image:'images/Brake Pads (Front).jfif'},
    {name:'Spark Plugs (Set)', category:'Engine', price:8500, fits:['Honda Civic','Honda Accord'], image:'images/Spark Plugs (Set.jfif'},
    {name:'Car Battery 12V', category:'Electrical', price:28000, fits:['All Models'], image:'images/Car Battery 12V.jfif'},
    {name:'Wiper Blades (Pair)', category:'Accessories', price:2500, fits:['Honda Civic','Toyota Corolla','Suzuki Wagon R'], image:'images/Wiper Blades (Pair).jfif'},
    {name:'Headlight Bulb (LED)', category:'Electrical', price:4500, fits:['All Models'], image:'images/Headlight Bulb (LED).jfif'},
    {name:'Cabin Filter', category:'Filters', price:3000, fits:['Honda Civic','Toyota Corolla'], image:'images/Cabin Filter.jfif'},
    {name:'Brake Discs (Front)', category:'Brakes', price:15000, fits:['Honda Civic','Toyota Corolla'], image:'images/Brake Discs (Front).jfif'},
    {name:'Clutch Kit', category:'Engine', price:22000, fits:['Honda Civic','Suzuki Swift'], image:'images/Clutch Kit.jfif'},
    {name:'Alternator', category:'Electrical', price:18000, fits:['Toyota Corolla','Honda Accord'], image:'images/Alternator.jfif'},
    {name:'Radiator', category:'Engine', price:25000, fits:['All Models'], image:'images/Radiator.jfif'},
    {name:'Fuel Filter', category:'Filters', price:2800, fits:['Honda Civic','Toyota Yaris'], image:'images/Fuel Filter.jfif'},
    {name:'Starter Motor', category:'Electrical', price:16000, fits:['Suzuki Wagon R','Daihatsu Mira'], image:'images/Starter Motor.jfif'},
    {name:'Shock Absorbers (Set)', category:'Accessories', price:32000, fits:['Honda Civic','Toyota Corolla'], image:'images/Shock Absorbers (Set).jfif'},
    {name:'Timing Belt', category:'Engine', price:12000, fits:['Honda City','Suzuki Cultus'], image:'images/Timing Belt.jfif'},
    {name:'Coolant (5L)', category:'Fluids', price:4500, fits:['All Models'], image:'images/Coolant (5L).jfif'},
    {name:'Power Steering Fluid', category:'Fluids', price:3500, fits:['Honda Accord','Toyota Camry'], image:'images/Power Steering Fluid.jfif'},
    {name:'Brake Fluid', category:'Fluids', price:2800, fits:['All Models'], image:'images/Brake Fluid.jfif'},
     {name:'alloy wheel', category:'alloy wheel', price:35000, fits:['All Models'], image:'images/cars alloy wheel.jfif'},
    {name:'exhaust', category:'car exhaust', price:2800, fits:['All Models'], image:'images/car exhaust.jfif'},
     {name:'Car tuning flat lay', category:'tunng flat lay', price:5500, fits:['All Models'], image:'images/Car tuning flat lay.png'},
    {name:'Car Body Kit', category:'Body Kit', price:45000, fits:['All Models'], image:'images/car body kit.jpg'},
     
  ];

  function formatPKR(value){
    try{
      return value.toLocaleString('en-PK',{style:'currency',currency:'PKR',maximumFractionDigits:0});
    }catch(e){
      return 'PKR '+Math.round(value).toString();
    }
  }

  return {
    cars:cars,
    banks:banks,
    galleryImages:galleryImages,
    serviceCentres:serviceCentres,
    carParts:carParts,
    formatPKR:formatPKR
  };
})();
