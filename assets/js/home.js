window.AutoWorldHome=(function(){
  function escapeHtml(s){
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;')
      .replaceAll('"','&quot;')
      .replaceAll("'",'&#039;');
  }

  function galleryItem(url, idx){
    var cars=window.AutoWorldData.cars || [];
    var car=cars[idx % cars.length];
    var detailsHref=car ? ('cars/'+car.id+'.html') : 'catalogue.html';
    var bookingHref=car ? ('booking.html?car='+encodeURIComponent(car.id)) : 'booking.html';

    var resolved=window.AutoWorldData.resolveImage ? window.AutoWorldData.resolveImage(url) : url;
    var fallback=window.AutoWorldData.resolveImage ? window.AutoWorldData.resolveImage(window.AutoWorldData.placeholderImage) : (window.AutoWorldData.placeholderImage || '');

    return ''
      +'<div class="col-6 col-md-4 col-lg-3">'
      +  '<div class="card aw-car-card overflow-hidden aw-reveal">'
      +    '<div class="aw-car-image-wrapper">'
      +      '<img src="'+resolved+'" alt="Car image '+(idx+1)+'" class="aw-car-image" onerror="this.onerror=null; this.src=\''+fallback+'\';"/>'
      +      '<div class="aw-car-badge">'+(car ? escapeHtml(car.brand) : 'Gallery')+'</div>'
      +      '<div class="aw-car-price">'+(car ? window.AutoWorldData.formatPKR(car.price) : 'View Price')+'</div>'
      +    '</div>'
      +    '<div class="aw-car-body">'
      +      '<div class="aw-car-name">'+(car ? escapeHtml(car.name) : 'Car Model '+(idx+1))+'</div>'
      +      '<div class="aw-car-actions d-flex gap-2 flex-wrap">'
      +        '<button class="btn btn-success btn-sm flex-shrink-0" onclick="addToCart(\''+(car ? car.id : 'gallery'+idx)+'\', \'car\', \''+(car ? escapeHtml(car.name) : 'Car Model '+(idx+1))+'\', \''+url+'\', '+(car ? car.price : 1000000)+', \''+(car ? escapeHtml(car.brand) : 'Gallery')+'\')"><i class="bi bi-cart-plus me-1"></i>Add to Cart</button>'
      +        '<a class="btn btn-primary flex-shrink-0" href="'+bookingHref+'">Book</a>'
      +      '</div>'
      +    '</div>'
      +  '</div>'
      +'</div>';
  }

  function renderGallery(){
    var grid=document.getElementById('homeGalleryGrid');
    if(!grid){return;}
    var images=(window.AutoWorldData.galleryImages || []).slice(0, 24);
    grid.innerHTML=images.map(galleryItem).join('');

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      window.AutoWorldReveal.revealAll();
    }
  }

  function card(car){
    var featuresHtml = (car.features || []).slice(0, 3).map(function(feature) {
      return '<span class="aw-car-feature">' + escapeHtml(feature) + '</span>';
    }).join('');
    
    var transmission = car.features && car.features.includes('Automatic') ? 'Automatic' : 'Manual';
    
    var resolved=window.AutoWorldData.resolveImage ? window.AutoWorldData.resolveImage(car.image) : car.image;
    var fallback=window.AutoWorldData.resolveImage ? window.AutoWorldData.resolveImage(window.AutoWorldData.placeholderImage) : (window.AutoWorldData.placeholderImage || '');

    return ''
      +'<div class="col-sm-6 col-lg-3">'
      +  '<div class="card aw-car-card h-100 aw-reveal">'
      +    '<div class="aw-car-image-wrapper">'
      +      '<img src="'+resolved+'" class="aw-car-image" alt="'+escapeHtml(car.name)+'" onerror="this.onerror=null; this.src=\''+fallback+'\';"/>'
      +      '<div class="aw-car-badge">'+escapeHtml(car.brand)+'</div>'
      +      '<div class="aw-car-price">'+window.AutoWorldData.formatPKR(car.price)+'</div>'
      +    '</div>'
      +    '<div class="aw-car-body d-flex flex-column">'
      +      '<div class="aw-car-name">'+escapeHtml(car.name)+'</div>'
      +      '<div class="aw-car-brand">'+escapeHtml(transmission)+' • '+(car.features && car.features.includes('SUV') ? 'SUV' : 'Sedan')+'</div>'
      +      '<div class="aw-car-features">'+featuresHtml+'</div>'
      +      '<div class="aw-car-actions d-flex gap-2 flex-wrap">'
      +        '<button class="btn btn-success btn-sm flex-shrink-0" onclick="addToCart(\''+car.id+'\', \'car\', \''+escapeHtml(car.name)+'\', \''+car.image+'\', '+car.price+', \''+escapeHtml(car.brand)+'\')"><i class="bi bi-cart-plus me-1"></i>Add to Cart</button>'
      +        '<a class="btn btn-primary flex-shrink-0" href="booking.html?car='+encodeURIComponent(car.id)+'">Book</a>'
      +      '</div>'
      +    '</div>'
      +  '</div>'
      +'</div>';
  }

  function carouselSlide(car, idx){
    var active=idx===0 ? ' active' : '';
    var resolved=window.AutoWorldData.resolveImage ? window.AutoWorldData.resolveImage(car.image) : car.image;
    var fallback=window.AutoWorldData.resolveImage ? window.AutoWorldData.resolveImage(window.AutoWorldData.placeholderImage) : (window.AutoWorldData.placeholderImage || '');
    return ''
      +'<div class="carousel-item'+active+'">'
      +  '<img src="'+resolved+'" class="d-block w-100 aw-carousel-img" alt="'+escapeHtml(car.name)+'" onerror="this.onerror=null; this.src=\''+fallback+'\';"/>'
      +  '<div class="carousel-caption d-md-block">'
      +    '<div class="fw-semibold fs-4">'+escapeHtml(car.name)+'</div>'
      +    '<div class="opacity-75">'+escapeHtml(car.brand)+' • '+escapeHtml(car.transmission)+' • '+window.AutoWorldData.formatPKR(car.price)+'</div>'
      +    '<div class="d-flex flex-wrap gap-2 justify-content-center mt-3">'
      +      '<button class="btn btn-success" onclick="addToCart(\''+car.id+'\', \'car\', \''+escapeHtml(car.name)+'\', \''+car.image+'\', '+car.price+', \''+escapeHtml(car.brand)+'\')"><i class="bi bi-cart-plus me-1"></i>Add to Cart</button>'
      +      '<a class="btn btn-primary" href="booking.html?car='+encodeURIComponent(car.id)+'">Book</a>'
      +    '</div>'
      +  '</div>'
      +'</div>';
  }

  function renderCarousel(){
    var root=document.getElementById('homeCarouselRoot');
    if(!root){return;}
    var cars=(window.AutoWorldData.cars || []).slice(0,8);

    var indicatorsHtml=cars.map(function(_,i){
      return '<button type="button" data-bs-target="#awHomeCarousel" data-bs-slide-to="'+i+'" '
        +(i===0?'class="active" aria-current="true"':'')
        +' aria-label="Slide '+(i+1)+'"></button>';
    }).join('');

    var slidesHtml=cars.map(carouselSlide).join('');

    root.innerHTML=''
      +'<div id="awHomeCarousel" class="carousel slide aw-reveal" data-bs-ride="carousel">'
      +  '<div class="carousel-indicators">'+indicatorsHtml+'</div>'
      +  '<div class="carousel-inner">'+slidesHtml+'</div>'
      +  '<button class="carousel-control-prev" type="button" data-bs-target="#awHomeCarousel" data-bs-slide="prev">'
      +    '<span class="carousel-control-prev-icon" aria-hidden="true"></span>'
      +    '<span class="visually-hidden">Previous</span>'
      +  '</button>'
      +  '<button class="carousel-control-next" type="button" data-bs-target="#awHomeCarousel" data-bs-slide="next">'
      +    '<span class="carousel-control-next-icon" aria-hidden="true"></span>'
      +    '<span class="visually-hidden">Next</span>'
      +  '</button>'
      +'</div>';

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      window.AutoWorldReveal.revealAll();
    }
  }

  function renderFeatured(){
    var grid=document.getElementById('homeFeaturedCars');
    if(!grid){return;}

    var cars=window.AutoWorldData.cars.slice(0,4);
    grid.innerHTML=cars.map(card).join('');

    if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
      window.AutoWorldReveal.revealAll();
    }
  }

  return {renderFeatured:renderFeatured, renderGallery:renderGallery, renderCarousel:renderCarousel};
})();
