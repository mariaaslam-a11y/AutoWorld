(function(){
  function ensureBootstrapIcons(){
    if(document.getElementById('aw-bootstrap-icons')){
      return;
    }
    var link=document.createElement('link');
    link.id='aw-bootstrap-icons';
    link.rel='stylesheet';
    link.href='https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css';
    document.head.appendChild(link);
  }

  function ensureRevealJs(navKey){
    if(window.AutoWorldReveal){
      return;
    }
    if(document.getElementById('aw-reveal-js')){
      return;
    }

    var base=navKey && navKey.startsWith('cars/') ? '..' : '.';
    var script=document.createElement('script');
    script.id='aw-reveal-js';
    script.src=base+'/assets/js/reveal.js';
    script.onload=function(){
      if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
        window.AutoWorldReveal.revealAll();
      }
    };
    document.body.appendChild(script);
  }

  function ensureLiveChat(navKey){
    if(window.AutoWorldLiveChat){
      return;
    }
    if(document.getElementById('aw-live-chat-css')){
      return;
    }

    var base=navKey && navKey.startsWith('cars/') ? '..' : '.';
    
    // Add CSS
    var link=document.createElement('link');
    link.id='aw-live-chat-css';
    link.rel='stylesheet';
    link.href=base+'/assets/css/live-chat.css';
    document.head.appendChild(link);
    
    // Add JavaScript
    var script=document.createElement('script');
    script.id='aw-live-chat-js';
    script.src=base+'/assets/js/live-chat.js';
    script.onload=function(){
      if(window.AutoWorldLiveChat && window.AutoWorldLiveChat.init){
        window.AutoWorldLiveChat.init();
      }
    };
    document.body.appendChild(script);
  }

  function ensurePhoneFormatter(navKey){
    if(window.AutoWorldPhoneFormatter){
      return;
    }
    if(document.getElementById('aw-phone-formatter-css')){
      return;
    }

    var base=navKey && navKey.startsWith('cars/') ? '..' : '.';
    
    // Add CSS
    var link=document.createElement('link');
    link.id='aw-phone-formatter-css';
    link.rel='stylesheet';
    link.href=base+'/assets/css/phone-formatter.css';
    document.head.appendChild(link);
    
    // Add JavaScript
    var script=document.createElement('script');
    script.id='aw-phone-formatter-js';
    script.src=base+'/assets/js/phone-formatter.js';
    script.onload=function(){
      if(window.AutoWorldPhoneFormatter && window.AutoWorldPhoneFormatter.init){
        window.AutoWorldPhoneFormatter.init();
      }
    };
    document.body.appendChild(script);
  }

  function ensureCarSeriesSelector(navKey){
    if(window.AutoWorldCarSeries){
      return;
    }
    if(document.getElementById('aw-car-series-css')){
      return;
    }

    var base=navKey && navKey.startsWith('cars/') ? '..' : '.';
    
    // Add CSS
    var link=document.createElement('link');
    link.id='aw-car-series-css';
    link.rel='stylesheet';
    link.href=base+'/assets/css/car-series-selector.css';
    document.head.appendChild(link);
    
    // Add JavaScript
    var script=document.createElement('script');
    script.id='aw-car-series-js';
    script.src=base+'/assets/js/car-series-selector.js';
    script.onload=function(){
      if(window.AutoWorldCarSeries && window.AutoWorldCarSeries.init){
        window.AutoWorldCarSeries.init();
      }
    };
    document.body.appendChild(script);
  }

  function setActive(navKey){
    var links=document.querySelectorAll('[data-aw-nav]');
    links.forEach(function(a){
      if(a.getAttribute('data-aw-nav')===navKey){
        a.classList.add('active');
        a.setAttribute('aria-current','page');
      }
    });
  }

  function inject(targetId, html){
    var el=document.getElementById(targetId);
    if(!el){return;}
    el.innerHTML=html;
  }

  function renderHeader(navKey){
    var base=navKey && navKey.startsWith('cars/') ? '..' : '.';
    var headerHtml=''
      +'<div class="aw-topbar">'
      +  '<div class="container py-2">'
      +    '<div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">'
      +      '<div class="d-flex flex-wrap gap-3">'
      +        '<span><i class="bi bi-telephone me-2"></i>+92-300-0000000</span>'
      +        '<span><i class="bi bi-envelope me-2"></i>info@autoworld.com</span>'
      +        '<span class="d-none d-lg-inline"><i class="bi bi-geo-alt me-2"></i>City Center</span>'
      +      '</div>'
      +      '<div class="d-flex gap-3">'
      +        '<a href="'+base+'/contact.html" class="small"><i class="bi bi-chat-left-text me-2"></i>Support</a>'
      +        '<a href="#" class="small"><i class="bi bi-facebook"></i></a>'
      +        '<a href="#" class="small"><i class="bi bi-instagram"></i></a>'
      +        '<a href="#" class="small"><i class="bi bi-youtube"></i></a>'
      +      '</div>'
      +    '</div>'
      +  '</div>'
      +'</div>'
      +'<nav class="navbar navbar-expand-lg navbar-dark" style="background:#0b1220;">'
      +  '<div class="container">'
      +    '<a class="navbar-brand fw-semibold" href="'+(navKey && navKey.startsWith('cars/') ? '../index.html' : 'index.html')+'">AutoWorld</a>'
      +    '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#awNav" aria-controls="awNav" aria-expanded="false" aria-label="Toggle navigation">'
      +      '<span class="navbar-toggler-icon"></span>'
      +    '</button>'
      +    '<div class="collapse navbar-collapse" id="awNav">'
      +      '<form class="d-flex ms-lg-3 my-3 my-lg-0" role="search" action="'+path(navKey,'search.html')+'" method="get">'
      +        '<input class="form-control me-2" type="search" name="q" placeholder="Search cars, brands, parts..." aria-label="Search" style="min-width:300px; height:45px; font-size:16px;"/>'
      +        '<button class="btn btn-outline-light" type="submit" style="height:45px; padding:0 20px;"><i class="bi bi-search"></i></button>'
      +      '</form>'
      +      '<ul class="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-1">'
      +        navLink('home','Home', path(navKey,'index.html'))
      +        navDropdown('about','About', [
          {key: 'about', label: 'About Us', href: path(navKey,'about.html')},
          {key: 'mission', label: 'Mission & Vision', href: path(navKey,'mission.html')},
          {key: 'team', label: 'Our Team', href: path(navKey,'team.html')}
        ])
      +        navDropdown('brands','Brands', [
          {key: 'brands', label: 'All Brands', href: path(navKey,'brands.html')},
          {key: 'honda', label: 'Honda', href: path(navKey,'brands.html#honda')},
          {key: 'toyota', label: 'Toyota', href: path(navKey,'brands.html#toyota')},
          {key: 'suzuki', label: 'Suzuki', href: path(navKey,'brands.html#suzuki')}
        ])
      +        navDropdown('services','Services', [
          {key: 'service', label: 'Service Centers', href: path(navKey,'service-centres.html')},
          {key: 'parts', label: 'Car Parts', href: path(navKey,'car-parts.html')},
          {key: 'warranty', label: 'Warranty', href: path(navKey,'warranty.html')},
          {key: 'tracking', label: 'Order Tracking', href: path(navKey,'tracking.html')},
          {key: 'status-reports', label: 'Status Reports', href: path(navKey,'status-reports.html')}
        ])
      +        navDropdown('tools','Tools', [
          {key: 'catalogue', label: 'Car Catalogue', href: path(navKey,'catalogue.html')},
          {key: 'comparison', label: 'Compare Cars', href: path(navKey,'comparison.html')},
          {key: 'finance', label: 'Finance Calculator', href: path(navKey,'finance.html')},
          {key: 'car-doctor', label: 'Car Doctor AI', href: path(navKey,'car-doctor.html')}
        ])
      +        navDropdown('shop','Shop', [
          {key: 'cart', label: 'Shopping Cart', href: path(navKey,'cart.html')},
          {key: 'booking', label: 'Book Now', href: path(navKey,'booking.html')},
          {key: 'order-confirmation', label: 'Order Status', href: path(navKey,'order-confirmation.html')}
        ])
      +        navLink('contact','Contact', path(navKey,'contact.html'))
      +      '</ul>'
      +    '</div>'
      +  '</div>'
      +'</nav>';

    inject('aw-header', headerHtml);
    
    // Add CSS to ensure navbar text is visible
    const style = document.createElement('style');
    style.textContent = `
      .navbar-nav .nav-link span {
        display: inline !important;
        visibility: visible !important;
        opacity: 1 !important;
        font-size: 0.875rem;
        font-weight: 500;
      }
      .navbar-nav .nav-link {
        display: flex !important;
        align-items: center !important;
      }
      @media (max-width: 991.98px) {
        .navbar-nav .nav-link span {
          font-size: 0.9rem;
        }
      }
    `;
    document.head.appendChild(style);
    
    setActive(navKey === 'cars/civic' || navKey === 'cars/corolla' || navKey === 'cars/accord' || navKey === 'cars/wagonr' ? 'catalogue' : navKey);
  }

  function renderFooter(navKey){
    var base=navKey && navKey.startsWith('cars/') ? '..' : '.';
    var footerHtml=''
      +'<footer class="aw-footer mt-5">'
      +  '<div class="container py-4">'
      +    '<div class="row g-3 align-items-start">'
      +      '<div class="col-md-5">'
      +        '<div class="fw-semibold fs-5">AutoWorld.com</div>'
      +        '<div class="mt-2" style="max-width:44ch;">Online car catalogue, comparison, warranty, dealers and finance info (60% loan).</div>'
      +      '</div>'
      +      '<div class="col-md-4">'
      +        '<div class="text-uppercase small" style="letter-spacing:.08em; opacity:.85;">Quick Links</div>'
      +        '<div class="mt-2 d-flex flex-column gap-1">'
      +          '<a href="'+base+'/catalogue.html"><i class="bi bi-grid me-2"></i>Catalogue</a>'
      +          '<a href="'+base+'/finance.html"><i class="bi bi-calculator me-2"></i>Finance</a>'
      +          '<a href="'+base+'/comparison.html"><i class="bi bi-bar-chart-line me-2"></i>Comparison</a>'
      +          '<a href="'+base+'/search.html"><i class="bi bi-search me-2"></i>Search</a>'
      +        '</div>'
      +      '</div>'
      +      '<div class="col-md-3">'
      +        '<div class="text-uppercase small" style="letter-spacing:.08em; opacity:.85;">Contact</div>'
      +        '<div class="mt-2"><i class="bi bi-geo-alt me-2"></i>AutoWorld Office, City Center</div>'
      +        '<div><i class="bi bi-telephone me-2"></i>+92-300-0000000</div>'
      +        '<div><i class="bi bi-envelope me-2"></i>info@autoworld.com</div>'
      +      '</div>'
      +    '</div>'
      +    '<hr class="border-light opacity-25 my-3"/>'
      +    '<div class="small" style="opacity:.8;">© '+new Date().getFullYear()+' AutoWorld. Academic eProject.</div>'
      +  '</div>'
      +'</footer>';

    inject('aw-footer', footerHtml);
  }

  function navLink(key,label,href){
    var icon=iconHtml(key);
    return '<li class="nav-item"><a class="nav-link d-flex align-items-center" data-aw-nav="'+key+'" href="'+href+'">'+icon+'<span class="ms-1">'+label+'</span></a></li>';
  }

  function navDropdown(key,label,items){
    var icon=iconHtml(key);
    var dropdownItems = items.map(function(item) {
      return '<li><a class="dropdown-item" data-aw-nav="'+item.key+'" href="'+item.href+'">'+item.label+'</a></li>';
    }).join('');
    
    return ''
      + '<li class="nav-item dropdown">'
      +   '<a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="navbarDropdown'+key+'" role="button" data-bs-toggle="dropdown" aria-expanded="false">'
      +     icon+'<span class="ms-1">'+label+'</span>'
      +   '</a>'
      +   '<ul class="dropdown-menu" aria-labelledby="navbarDropdown'+key+'">'
      +     dropdownItems
      +   '</ul>'
      + '</li>';
  }

  function iconHtml(key){
    var map={
      home:'bi-house',
      about:'bi-info-circle',
      brands:'bi-tags',
      services:'bi-tools',
      tools:'bi-gear',
      shop:'bi-shop',
      contact:'bi-telephone',
      // Individual page icons for dropdown items
      dealers:'bi-geo',
      catalogue:'bi-grid',
      cart:'bi-cart3',
      booking:'bi-calendar-check',
      tracking:'bi-truck',
      service:'bi-tools',
      parts:'bi-wrench-adjustable',
      warranty:'bi-shield-check',
      finance:'bi-calculator',
      comparison:'bi-bar-chart-line',
      'car-doctor':'bi-cpu',
      'order-confirmation':'bi-clipboard-check',
      'status-reports':'bi-clipboard-data',
      search:'bi-search'
    };
    var cls=map[key];
    if(!cls){
      return '';
    }
    return '<i class="bi '+cls+' me-2"></i>';
  }

  function path(navKey, file){
    if(navKey && navKey.startsWith('cars/')){
      return '../'+file;
    }
    return file;
  }

  window.AutoWorldLayout={
    render:function(navKey){
      ensureBootstrapIcons();
      renderHeader(navKey);
      renderFooter(navKey);
      var nav=document.querySelector('.navbar');
      if(nav){
        nav.classList.add('sticky-top');
      }

      ensureRevealJs(navKey);
      ensureLiveChat(navKey);
      ensurePhoneFormatter(navKey);
      ensureCarSeriesSelector(navKey);
      
      if(window.AutoWorldReveal && window.AutoWorldReveal.revealAll){
        window.AutoWorldReveal.revealAll();
      }
    }
  };
})();
