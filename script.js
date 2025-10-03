document.addEventListener('DOMContentLoaded', function(){
  var btn = document.querySelector('.pg-menu-btn');
  var nav = document.querySelector('.pg-nav');
  if (btn && nav) btn.addEventListener('click', function(){ nav.classList.toggle('open'); });

  var slides = document.querySelector('.pg-slides');
  if (slides){
    var count = slides.querySelectorAll('.pg-slide').length;
    var current = 0;
    function show(i){ current = (i + count) % count; slides.style.transform = 'translateX(' + (-current*100) + '%)'; }
    setInterval(function(){ show(current+1); }, 5000);
  }

  var links = document.querySelectorAll('.pg-nav a[data-nav]');
  var sections = ['hero','collections','accessories','new','about'];
  var map = {};
  sections.forEach(function(id){
    var el = document.getElementById(id);
    if (el) map[id] = el;
  });
  function setActive(id){
    links.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href').includes('#'+id)); });
  }
  if (Object.keys(map).length){
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){ setActive(entry.target.id); }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });
    Object.values(map).forEach(function(el){ observer.observe(el); });
  }

  var modal = document.getElementById('pg-qv-modal');
  if (modal){
    var img = document.getElementById('pg-qv-image');
    var title = document.getElementById('pg-qv-title');
    var price = document.getElementById('pg-qv-price');
    var variant = document.getElementById('pg-qv-variant');
    var link = document.getElementById('pg-qv-link');
    document.body.addEventListener('click', function(e){
      var btn = e.target.closest('.pg-qv');
      if (!btn) return;
      e.preventDefault();
      if (img && btn.dataset.image) img.src = btn.dataset.image;
      if (title) title.textContent = btn.dataset.title || '';
      if (price) price.textContent = btn.dataset.price || '';
      if (variant) variant.value = btn.dataset.variant || '';
      if (link) link.href = btn.dataset.url || '#';
      modal.hidden = false;
    });
    modal.addEventListener('click', function(e){
      if (e.target === modal || e.target.classList.contains('pg-qv-close')) modal.hidden = true;
    });
  }
});