window.AutoWorldFinance=(function(){
  function byId(id){return document.getElementById(id);}

  function getQueryParam(name){
    try{
      var url=new URL(window.location.href);
      return url.searchParams.get(name);
    }catch(e){
      return null;
    }
  }

  function fillCars(){
    var sel=byId('carSelect');
    sel.innerHTML=window.AutoWorldData.cars.map(function(c){
      return '<option value="'+c.id+'">'+c.name+' ('+window.AutoWorldData.formatPKR(c.price)+')</option>';
    }).join('');

    var preselect=getQueryParam('car');
    if(preselect){
      var match=window.AutoWorldData.cars.find(function(c){return c.id===preselect;});
      if(match){sel.value=preselect;}
    }
  }

  function fillBanks(){
    var sel=byId('bankSelect');
    sel.innerHTML=window.AutoWorldData.banks.map(function(b,idx){
      return '<option value="'+idx+'">'+b.name+' ('+(Math.round(b.markupRate*1000)/10).toFixed(1)+'%)</option>';
    }).join('');
  }

  function emi(principal, annualRate, months){
    var r=annualRate/12;
    if(r===0){
      return principal/months;
    }
    var pow=Math.pow(1+r, months);
    return principal * r * pow / (pow - 1);
  }

  function calculate(){
    var carId=byId('carSelect').value;
    var bankIdx=parseInt(byId('bankSelect').value,10);
    var months=parseInt(byId('tenureSelect').value,10);

    var car=window.AutoWorldData.cars.find(function(c){return c.id===carId;});
    var bank=window.AutoWorldData.banks[bankIdx];

    if(!car || !bank || !months){
      return;
    }

    var price=car.price;
    var loan=price*0.60;
    var down=price*0.40;
    var monthlyEmi=emi(loan, bank.markupRate, months);

    byId('rPrice').textContent=window.AutoWorldData.formatPKR(price);
    byId('rLoan').textContent=window.AutoWorldData.formatPKR(loan);
    byId('rDown').textContent=window.AutoWorldData.formatPKR(down);
    byId('rTenure').textContent=months+' months';
    byId('rEmi').textContent=window.AutoWorldData.formatPKR(monthlyEmi);
  }

  function init(){
    fillCars();
    fillBanks();
    byId('calcBtn').addEventListener('click', calculate);
    calculate();
  }

  return {init:init};
})();
