(function () {
  'use strict';

  var doc = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- word-split text reveal ---------- */
  function splitText(el) {
    var idx = 0;
    var frag = document.createDocumentFragment();

    function walk(node, parent) {
      if (node.nodeType === 3) {
        var parts = node.textContent.split(/(\s+)/);
        parts.forEach(function (p) {
          if (!p) return;
          if (/^\s+$/.test(p)) {
            parent.appendChild(document.createTextNode(' '));
          } else {
            var w = document.createElement('span');
            w.className = 'w';
            var wi = document.createElement('span');
            wi.className = 'wi';
            wi.textContent = p;
            wi.style.setProperty('--i', idx++);
            w.appendChild(wi);
            parent.appendChild(w);
          }
        });
      } else if (node.nodeType === 1) {
        if (node.tagName === 'BR') {
          parent.appendChild(node.cloneNode(false));
          return;
        }
        var clone = node.cloneNode(false);
        parent.appendChild(clone);
        Array.prototype.slice.call(node.childNodes).forEach(function (c) { walk(c, clone); });
      }
    }

    Array.prototype.slice.call(el.childNodes).forEach(function (c) { walk(c, frag); });
    el.innerHTML = '';
    el.appendChild(frag);
    el.classList.add('split');
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-split]')).forEach(splitText);

  /* ---------- reveal observers ---------- */
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.reveal, .split').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal, .split').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- estimator ---------- */
  var estFields = [
    { input: document.getElementById('estTrucks'), out: document.getElementById('estTrucksOut') },
    { input: document.getElementById('estMins'), out: document.getElementById('estMinsOut') },
    { input: document.getElementById('estDays'), out: document.getElementById('estDaysOut') }
  ];
  var estHours = document.getElementById('estHours');
  function updateEst() {
    if (!estFields[0].input) return;
    var t = parseInt(estFields[0].input.value, 10);
    var m = parseInt(estFields[1].input.value, 10);
    var d = parseInt(estFields[2].input.value, 10);
    var hours = Math.round((t * m * d) / 60);
    estFields.forEach(function (f) { if (f.out && f.input) f.out.textContent = f.input.value; });
    if (estHours) estHours.textContent = hours.toLocaleString('en-IN');
  }
  estFields.forEach(function (f) {
    if (f.input) f.input.addEventListener('input', updateEst);
  });
  updateEst();

  /* ---------- platform tabs ---------- */
  var tabWrap = document.querySelector('[data-tabs]');
  if (tabWrap) {
    var tabBtns = Array.prototype.slice.call(tabWrap.querySelectorAll('.tab-btn'));
    var tabPanels = Array.prototype.slice.call(tabWrap.querySelectorAll('.tab-panel'));

    function activateTab(idx, focus) {
      tabBtns.forEach(function (b, i) {
        var on = i === idx;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.setAttribute('tabindex', on ? '0' : '-1');
        if (on && focus) b.focus();
      });
      tabPanels.forEach(function (p, i) {
        var on = i === idx;
        p.classList.toggle('is-active', on);
        if (on) {
          p.removeAttribute('hidden');
          // restart the panel animation
          p.style.animation = 'none';
          void p.offsetWidth;
          p.style.animation = '';
        } else {
          p.setAttribute('hidden', '');
        }
      });
    }

    tabBtns.forEach(function (btn, i) {
      btn.addEventListener('click', function () { activateTab(i, false); });
      btn.addEventListener('keydown', function (e) {
        var next = -1;
        if (e.key === 'ArrowRight') next = (i + 1) % tabBtns.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabBtns.length) % tabBtns.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabBtns.length - 1;
        if (next >= 0) { e.preventDefault(); activateTab(next, true); }
      });
    });
  }

  /* ---------- FAQ: one open at a time ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- lead form (opens email app) ---------- */
  var leadForm = document.getElementById('leadForm');
  if (leadForm) {
    var statusEl = document.getElementById('lfStatus');
    leadForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = leadForm.elements;
      var name = f.name.value.trim();
      var company = f.company.value.trim();
      var email = f.email.value.trim();
      var phone = f.phone.value.trim();
      var need = f.need.value;
      var message = f.message.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      [f.name, f.company, f.email].forEach(function (el) { el.classList.remove('is-error'); });
      if (!name || !company || !emailOk) {
        if (!name) f.name.classList.add('is-error');
        if (!company) f.company.classList.add('is-error');
        if (!emailOk) f.email.classList.add('is-error');
        if (statusEl) {
          statusEl.classList.remove('ok');
          statusEl.textContent = !email || emailOk ? 'Please add your name and company.' : 'Please check your email address.';
        }
        (!name ? f.name : !company ? f.company : f.email).focus();
        return;
      }

      var body = [
        'Name: ' + name,
        'Company: ' + company,
        'Email: ' + email,
        'Phone: ' + (phone || '—'),
        'Need: ' + need,
        '',
        'Message:',
        message || '—'
      ].join('\n');

      if (statusEl) {
        statusEl.classList.add('ok');
        statusEl.textContent = 'Opening your email app with these details. You can also write to info@neutralatom.com.';
      }
      window.location.href = 'mailto:info@neutralatom.com?subject=' +
        encodeURIComponent('Quote request — ' + company) +
        '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------- scroll-driven effects ---------- */
  var header = document.querySelector('.site-header');
  var bar = document.querySelector('.scroll-progress');
  var heroMedia = document.querySelector('.hero-media');
  var hero = document.getElementById('hero');
  var fieldMedia = document.querySelector('.field-media');
  var field = document.querySelector('.field');

  var ticking = false;
  function onFrame() {
    ticking = false;
    var y = window.scrollY;
    var vh = window.innerHeight;

    if (header) header.classList.toggle('scrolled', y > 40);
    if (bar) {
      var max = doc.scrollHeight - vh;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    }

    if (!reduced) {
      if (heroMedia && hero) {
        var hr = hero.getBoundingClientRect();
        if (hr.bottom > 0) {
          heroMedia.style.transform = 'translate3d(0,' + Math.round(y * 0.3) + 'px,0) scale(1.08)';
        }
      }
      if (fieldMedia && field) {
        var fr = field.getBoundingClientRect();
        if (fr.bottom > 0 && fr.top < vh) {
          var off = (fr.top + fr.height / 2 - vh / 2) * -0.14;
          fieldMedia.style.transform = 'translate3d(0,' + Math.round(off) + 'px,0)';
        }
      }
    }
  }
  function requestFrame() {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }
  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);
  onFrame();

  /* ---------- nav active link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
