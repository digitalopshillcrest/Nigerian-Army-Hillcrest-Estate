'use strict';

(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');

  function closeMenu() {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    menu.hidden = true;
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var opening = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(opening));
      toggle.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
      menu.hidden = !opening;
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 961px)').matches) closeMenu();
    });
  }

  var revealItems = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealItems.length && !reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  var form = document.getElementById('enquiry-form');
  if (form) {
    var status = document.getElementById('form-status');
    var link = document.getElementById('whatsapp-link');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      var fields = new FormData(form);
      var message = [
        'Nigerian Army Hillcrest Estate enquiry',
        '',
        'Name: ' + fields.get('name'),
        'Phone: ' + fields.get('phone'),
        'Interest: ' + fields.get('interest'),
        'Message: ' + (fields.get('message') || 'No additional message')
      ].join('\n');

      link.href = 'https://wa.me/2349092777711?text=' + encodeURIComponent(message);
      status.hidden = false;
      status.querySelector('[data-status-copy]').textContent = 'Your enquiry is ready. Open WhatsApp below, review the message, then choose Send. This site does not store or transmit your details to a third party server.';
      link.hidden = false;
      link.focus();
    });
  }

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
