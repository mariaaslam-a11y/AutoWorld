window.AutoWorldServiceCentres=(function(){
  function escapeHtml(s){
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;')
      .replaceAll('"','&quot;')
      .replaceAll("'",'&#039;');
  }

  function card(c){
    var brands=(c.brands || []).map(function(brand) {
      return '<span class="aw-service-brand-tag">' + escapeHtml(brand) + '</span>';
    }).join('');
    
    return ''
      +'<div class="col-md-6 col-lg-4 col-xl-3">'
      +  '<div class="card aw-service-card h-100 aw-reveal">'
      +    '<div class="aw-service-header">'
      +      '<div class="aw-service-type">🔧 Service</div>'
      +      '<div class="aw-service-name">'+escapeHtml(c.name)+'</div>'
      +      '<div class="aw-service-city">'
      +        '<span>📍</span>'
      +        '<span>'+escapeHtml(c.city)+'</span>'
      +      '</div>'
      +    '</div>'
      +    '<div class="aw-service-body">'
      +      '<div class="aw-service-info">'
      +        '<div class="aw-service-info-item">'
      +          '<span class="aw-service-info-icon">📍</span>'
      +          '<span>'+escapeHtml(c.address)+'</span>'
      +        '</div>'
      +        '<div class="aw-service-info-item">'
      +          '<span class="aw-service-info-icon">📞</span>'
      +          '<span>'+escapeHtml(c.phone)+'</span>'
      +        '</div>'
      +        '<div class="aw-service-info-item">'
      +          '<span class="aw-service-info-icon">🕐</span>'
      +          '<span>'+escapeHtml(c.timings)+'</span>'
      +        '</div>'
      +      '</div>'
      +      '<div class="aw-service-brands">'
      +        '<div class="aw-service-brands-label">Service Brands</div>'
      +        '<div class="aw-service-brand-tags">'+brands+'</div>'
      +      '</div>'
      +    '</div>'
      +  '</div>'
      +'</div>';
  }

  function render(){
    var grid=document.getElementById('serviceGrid');
    if(!grid){return;}
    var list=window.AutoWorldData.serviceCentres || [];
    grid.innerHTML=list.map(card).join('') || '<div class="aw-muted">No service centres found.</div>';

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      setTimeout(function(){
        window.AutoWorldReveal.revealAll();
      }, 100);
    }
  }

  return {render:render};
})();
