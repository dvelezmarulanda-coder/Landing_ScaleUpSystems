(function() {
  'use strict';

  /* ---------- Smooth scroll with header offset ---------- */
  function scrollToSection(targetId) {
    var target = document.querySelector(targetId);
    if (!target) return;
    var headerH = 64;
    var top = target.getBoundingClientRect().top + window.pageYOffset - headerH;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  /* ---------- All anchor links ---------- */
  var anchors = document.querySelectorAll('a[href^="#"]');
  for (var a = 0; a < anchors.length; a++) {
    anchors[a].addEventListener('click', function(e) {
      e.preventDefault();
      var href = this.getAttribute('href');
      closeMenu();
      if (href && href !== '#') scrollToSection(href);
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-toggle');
  var navMenu = document.querySelector('.nav-links');

  function closeMenu() {
    if (navMenu) navMenu.classList.remove('is-open');
  }

  menuBtn.addEventListener('click', function() {
    navMenu.classList.toggle('is-open');
  });

  document.addEventListener('click', function(e) {
    if (navMenu && navMenu.classList.contains('is-open')) {
      if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    }
  });

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contactForm');
  var successEl = document.getElementById('formSuccess');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    form.style.display = 'none';
    successEl.style.display = 'block';
  });

  /* ---------- Year ---------- */
  document.getElementById('yearSpan').textContent = new Date().getFullYear();
})();
