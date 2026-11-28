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


  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
