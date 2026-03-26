window.AutoWorldSearch=(function(){
  function byId(id){return document.getElementById(id);}

  function getQueryParam(name){
    try{
      var url=new URL(window.location.href);
      return url.searchParams.get(name);
    }catch(e){
      return null;
    }
  }

  function escapeHtml(s){
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;')
      .replaceAll('"','&quot;')
      .replaceAll("'",'&#039;');
  }

  function uniq(arr){
    return Array.from(new Set(arr));
  }

  function fillBrands(){
    var brands=uniq(window.AutoWorldData.cars.map(function(c){return c.brand;})).sort();
    var sel=byId('brandFilter');
    brands.forEach(function(b){
      var opt=document.createElement('option');
      opt.value=b;
      opt.textContent=b;
      sel.appendChild(opt);
    });
  }

  function card(car){
    return ''
      +'<div class="col-md-6">'
      +  '<div class="card aw-card aw-reveal">'
      +    '<div class="row g-0">'
      +      '<div class="col-4">'
      +        '<img src="'+car.image+'" alt="'+escapeHtml(car.name)+'" style="width:100%; height:100%; min-height:120px; object-fit:cover;"/>'
      +      '</div>'
      +      '<div class="col-8">'
      +        '<div class="card-body p-3">'
      +          '<div class="fw-semibold">'+escapeHtml(car.name)+'</div>'
      +          '<div class="aw-muted small">'+escapeHtml(car.brand)+' • '+escapeHtml(car.transmission)+'</div>'
      +          '<div class="mt-2 fw-semibold">'+window.AutoWorldData.formatPKR(car.price)+'</div>'
      +          '<a class="btn btn-sm btn-primary mt-2" href="cars/'+car.id+'.html">Open</a>'
      +        '</div>'
      +      '</div>'
      +    '</div>'
      +  '</div>'
      +'</div>';
  }

  function parseNumber(value){
    if(value===null || value===undefined || value===''){return null;}
    var n=Number(value);
    return Number.isFinite(n) ? n : null;
  }

  function search(){
    var brand=byId('brandFilter').value;
    var min=parseNumber(byId('minPrice').value);
    var max=parseNumber(byId('maxPrice').value);
    var q=(getQueryParam('q') || '').trim().toLowerCase();

    var results=window.AutoWorldData.cars.filter(function(c){
      if(brand && c.brand!==brand){return false;}
      if(min!==null && c.price<min){return false;}
      if(max!==null && c.price>max){return false;}
      if(q){
        var hay=(c.name+' '+c.brand).toLowerCase();
        if(!hay.includes(q)){
          return false;
        }
      }
      return true;
    });

    byId('resultCount').textContent=results.length+' car(s) found';
    byId('resultsGrid').innerHTML=results.map(card).join('') || '<div class="aw-muted">No results. Try changing filters.</div>';
  }

  function init(){
    fillBrands();

    var q=getQueryParam('q');
    if(q){
      try{history.replaceState(null,'',window.location.pathname+'?q='+encodeURIComponent(q));}catch(e){}
    }

    byId('searchBtn').addEventListener('click', search);
    search();
  }

  return {init:init};
})();
