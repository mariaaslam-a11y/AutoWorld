window.AutoWorldReveal=(function(){
  function revealAll(){
    var els=document.querySelectorAll('.aw-reveal');
    if(!els.length){
      return;
    }

    if(!('IntersectionObserver' in window)){
      els.forEach(function(el){
        el.classList.add('is-visible');
      });
      return;
    }

    var obs=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },{threshold:0.12, rootMargin:'0px 0px -10% 0px'});

    els.forEach(function(el){
      obs.observe(el);
    });
  }

  return {revealAll:revealAll};
})();
