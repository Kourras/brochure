(function () {
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  var chapters = document.querySelectorAll('[data-chapter]');
  var navLinks = document.querySelectorAll('[data-chapter-nav]');
  var stickyCta = document.getElementById('catalog-sticky-cta');

  if (chapters.length && navLinks.length) {
    var chapterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('data-chapter');
          navLinks.forEach(function (link) {
            var isActive = link.getAttribute('data-chapter-nav') === id;
            link.classList.toggle('catalog-nav-active', isActive);
            link.setAttribute('aria-current', isActive ? 'true' : 'false');
          });
        }
      });
    }, { threshold: 0.35, rootMargin: '-20% 0px -55% 0px' });

    chapters.forEach(function (chapter) { chapterObserver.observe(chapter); });
  }

  if (stickyCta) {
    var hero = document.getElementById('catalog-hero');
    if (hero) {
      var stickyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          stickyCta.classList.toggle('catalog-sticky-visible', !entry.isIntersecting);
        });
      }, { threshold: 0 });
      stickyObserver.observe(hero);
    }
  }

  var track = document.getElementById('catalog-reel');
  var prevBtn = document.getElementById('reel-prev');
  var nextBtn = document.getElementById('reel-next');

  if (track) {
    function scrollByCard(direction) {
      var card = track.querySelector('.journey-card');
      var gap = 20;
      var amount = card ? card.offsetWidth + gap : 320;
      track.scrollBy({ left: direction * amount, behavior: 'smooth' });
    }
    if (prevBtn) prevBtn.addEventListener('click', function () { scrollByCard(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { scrollByCard(1); });
  }

  var printBtn = document.getElementById('catalog-print');
  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }
})();
