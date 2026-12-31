(function(){
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Image fade-in
  document.querySelectorAll("img").forEach(function(img){
    if(img.complete && img.naturalWidth){
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", function(){ img.classList.add("loaded"); }, {once:true});
      img.addEventListener("error", function(){ img.style.display="none"; }, {once:true});
    }
  });

  // Reveal animations
  var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  els.forEach(function(el, i){
    el.style.setProperty("--d", (i % 5) * 60 + "ms");
  });

  if(RM){
    els.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, {threshold:.05, rootMargin:"0px 0px -6% 0px"});
    els.forEach(function(el){ io.observe(el); });
  }

  // Scroll: logo reveal + mobile nav fade at footer
  var navHidden = false, ticking = false;
  var footer = document.getElementById("footer");

  window.addEventListener("scroll", function(){
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      var y = window.scrollY;
      document.body.classList.toggle("scrolled", y > 30);
      if(footer){
        var footerTop = document.documentElement.scrollHeight - footer.offsetHeight;
        var edge = window.innerHeight + y;
        if(!navHidden && edge > footerTop + 60) navHidden = true;
        else if(navHidden && edge < footerTop + 20) navHidden = false;
        document.body.classList.toggle("nav-hidden", navHidden);
      }
      ticking = false;
    });
  }, {passive:true});
})();