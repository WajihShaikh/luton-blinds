/* Luton Blinds V7.6: cookie notice (every page).
   The choice is kept in localStorage for 12 months.
   Other scripts can check window.LBConsent.analytics(), or listen for the
   "lb-consent" event, before loading anything that is not essential. */
(function () {
  var KEY = 'lb-cookie-consent', MAX_AGE = 365 * 24 * 60 * 60 * 1000, box = null;

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && c.v === 1 && Date.now() - c.t < MAX_AGE) return c;
    } catch (e) {}
    return null;
  }
  function save(analytics) {
    var c = { v: 1, analytics: !!analytics, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('lb-consent', { detail: c })); } catch (e) {}
    return c;
  }

  window.LBConsent = {
    analytics: function () { var c = read(); return !!(c && c.analytics); },
    open: open
  };

  function close() {
    if (!box) return;
    box.remove();
    box = null;
  }

  function open() {
    if (box) return;
    box = document.createElement('section');
    box.className = 'cookie-notice';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie notice');
    box.innerHTML =
      '<h2 class="cookie-title">Cookies on this website</h2>' +
      '<p>We only use what is needed to make this website work and to remember your choice. ' +
      'We do not use advertising or tracking cookies. Our fonts are loaded from Google Fonts. ' +
      'See our <a href="privacy.html#cookies">cookie policy</a>.</p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="btn btn-primary" data-cookie="all">Accept all</button>' +
      '<button type="button" class="btn btn-outline" data-cookie="essential">Essential only</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cookie]');
      if (!b) return;
      save(b.getAttribute('data-cookie') === 'all');
      close();
    });
    document.body.insertBefore(box, document.body.firstChild);
  }

  // "Cookie settings" links in the footer and on the privacy page
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cookie-settings]');
    if (!t) return;
    e.preventDefault();
    open();
    var first = box && box.querySelector('button');
    if (first) first.focus();
  });

  if (!read()) open();
})();
