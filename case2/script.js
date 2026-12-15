document.addEventListener('DOMContentLoaded', function () {

    var navLinks = document.querySelectorAll('a[href^="#"]');
    var header = document.querySelector('.site-header');
  
    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var hash = link.getAttribute('href');
        if (!hash || hash.length < 2) return;
        var target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        var offset = header ? header.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top < 0 ? 0 : top, behavior: 'smooth' });
      });
    });
  
    var reveals = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  
      reveals.forEach(function (el, index) {
        el.style.transitionDelay = (index % 3) * 100 + 'ms';
        observer.observe(el);
      });
    } else {
      reveals.forEach(function (el) { el.classList.add('show'); });
    }
  
    var backTop = document.getElementById('backTop');
  
    function toggleBackTop() {
      if (!backTop) return;
      if (window.pageYOffset > 380) {
        backTop.classList.add('visible');
      } else {
        backTop.classList.remove('visible');
      }
    }
  
    window.addEventListener('scroll', toggleBackTop, { passive: true });
    toggleBackTop();
  
    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  
  });
  
