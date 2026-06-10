/* ============================================================
   EVAN'S CODE — interactions
   Plain JavaScript, no libraries. Nothing to install.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- current year in footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- nav: solidify on scroll ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el, i) {
      // tiny stagger for groups of cards
      el.style.transitionDelay = (Math.min(i % 4, 3) * 0.06) + 's';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- hero starfield (canvas) ---------- */
  var canvas = document.getElementById('stars');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var stars = [];
    var w, h, dpr;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round((w * h) / 9000);
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 + 0.2,
          a: Math.random() * 0.6 + 0.15,
          tw: Math.random() * 0.02 + 0.004,
          dir: Math.random() > 0.5 ? 1 : -1
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.a += s.tw * s.dir;
        if (s.a > 0.8 || s.a < 0.12) s.dir *= -1;
        ctx.globalAlpha = s.a;
        ctx.fillStyle = '#cdd8ff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    var raf;
    function loop() { draw(); raf = requestAnimationFrame(loop); }

    resize();
    if (reduceMotion) {
      draw(); // single static frame
    } else {
      loop();
    }
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(resize, 150);
    });
  }

  /* ---------- contact form -> opens email, no backend needed ----------
     This composes an email in the visitor's mail app addressed to Evan.
     To swap in a hosted form later (so submissions hit your inbox without
     opening a mail app), set FORM_ENDPOINT to a Formspree/Basin URL below. */
  var FORM_ENDPOINT = ''; // e.g. 'https://formspree.io/f/yourid'
  var CONTACT_EMAIL = 'evan@evanscode.dev';

  var form = document.getElementById('projectForm');
  var status = document.getElementById('formStatus');

  function setStatus(msg, kind) {
    status.textContent = msg;
    status.className = 'form__status' + (kind ? ' is-' + kind : '');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get('name') || '').trim();
      var email = (data.get('email') || '').trim();
      var business = (data.get('business') || '').trim();
      var budget = (data.get('budget') || '').trim();
      var message = (data.get('message') || '').trim();

      if (!name || !email || !message) {
        setStatus('Please fill in your name, email, and what you need.', 'err');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus('That email address does not look right.', 'err');
        return;
      }

      // Option A: hosted form endpoint (preferred once configured)
      if (FORM_ENDPOINT) {
        setStatus('Sending…', '');
        fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: data
        }).then(function (res) {
          if (res.ok) {
            form.reset();
            setStatus('Got it. I will get back to you within one business day.', 'ok');
          } else {
            throw new Error('bad response');
          }
        }).catch(function () {
          setStatus('Something went wrong. Email me directly at ' + CONTACT_EMAIL + '.', 'err');
        });
        return;
      }

      // Option B (default): open the visitor's email app, prefilled
      var subject = 'New project — ' + name + (business ? ' (' + business + ')' : '');
      var bodyLines = [
        'Name: ' + name,
        'Email: ' + email,
        'Business: ' + (business || '—'),
        'Budget: ' + (budget || '—'),
        '',
        message
      ];
      var href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyLines.join('\n'));
      window.location.href = href;
      setStatus('Opening your email app… if nothing happens, email me at ' + CONTACT_EMAIL + '.', 'ok');
    });
  }
})();
