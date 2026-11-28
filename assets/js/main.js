(function () {
  var root = document.documentElement;

  /* Theme toggle (initial theme is set inline in <head> to avoid a flash) */
  var themeBtn = document.getElementById('themeBtn');
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function updateLabel() {
    if (themeBtn) themeBtn.setAttribute('aria-label', currentTheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (themeBtn) {
    updateLabel();
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      updateLabel();
    });
  }

  /* Copy email */
  var copyBtn = document.getElementById('copyBtn');
  var status = document.getElementById('copyStatus');
  var email = document.getElementById('email');
  if (copyBtn && email && status) {
    var fallback = function () {
      var range = document.createRange();
      range.selectNodeContents(email);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      status.textContent = 'Email selected. Press Ctrl+C or Cmd+C to copy.';
    };
    copyBtn.addEventListener('click', function () {
      try {
        navigator.clipboard.writeText(email.textContent.trim()).then(function () {
          status.textContent = 'Email copied.';
        }, fallback);
      } catch (e) { fallback(); }
    });
  }


  /* Reading progress + back-to-top */
  var bar = document.getElementById('progress');
  var toTop = document.getElementById('toTop');
  var ticking = false;
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (bar) bar.style.transform = 'scaleX(' + p + ')';
    if (toTop) toTop.classList.toggle('show', window.scrollY > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    /* Highlight the nav link for the section in view */
    var links = {};
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = links[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) navObserver.observe(s);
    });

    /* Fade content in as it scrolls into view */
    var items = document.querySelectorAll('.section-head, .stat, .job, .case, .project, .mini, .skill, .principle, .about .card, .contact .container > *');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target;
          el.classList.add('in');
          revealObserver.unobserve(el);
          setTimeout(function () { el.classList.remove('reveal', 'in'); }, 700);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { el.classList.add('reveal'); revealObserver.observe(el); });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
