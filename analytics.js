(function () {
  var MEASUREMENT_ID = 'G-6Y9FNFLJCC';
  var CONSENT_KEY = 'ph-analytics-consent';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function storedChoice() {
    try { return localStorage.getItem(CONSENT_KEY) || ''; } catch (e) { return ''; }
  }
  function remember(choice) {
    try { localStorage.setItem(CONSENT_KEY, choice); } catch (e) {}
  }

  var choice = storedChoice();
  gtag('consent', 'default', {
    analytics_storage: choice === 'accepted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(s);

  window.phTrack = function (name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    } catch (e) {}
  };

  function hideBanner() {
    var el = document.getElementById('ph-cookie');
    if (el) el.hidden = true;
  }
  function accept() {
    remember('accepted');
    try {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      // Re-config after consent so the page view is sent with analytics_storage granted.
      window.gtag('config', MEASUREMENT_ID, { page_title: document.title, page_location: location.href });
    } catch (e) {}
    hideBanner();
  }
  function decline() {
    remember('declined');
    try {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    } catch (e) {}
    hideBanner();
  }

  function mount() {
    if (storedChoice() || document.getElementById('ph-cookie')) return;
    var bar = document.createElement('div');
    bar.id = 'ph-cookie';
    bar.className = 'ph-cookie';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie notice');
    bar.innerHTML = '<p>We use cookies to measure visits to this site.</p>' +
      '<div class="ph-cookie-actions">' +
      '<button type="button" class="ph-cookie-accept" id="ph-cookie-accept">Accept</button>' +
      '<button type="button" class="ph-cookie-decline" id="ph-cookie-decline">Decline</button>' +
      '</div>';
    document.body.appendChild(bar);
    document.getElementById('ph-cookie-accept').addEventListener('click', accept);
    document.getElementById('ph-cookie-decline').addEventListener('click', decline);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
