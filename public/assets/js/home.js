(function () {
  const track = document.getElementById('product-journey');
  const prevBtn = document.getElementById('journey-prev');
  const nextBtn = document.getElementById('journey-next');

  if (track) {
    function scrollByCard(direction) {
      const card = track.querySelector('.journey-card');
      const gap = 20;
      const amount = card ? card.offsetWidth + gap : 320;
      track.scrollBy({ left: direction * amount, behavior: 'smooth' });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { scrollByCard(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { scrollByCard(1); });
  }

  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(function (el) { observer.observe(el); });
})();
