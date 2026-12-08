/* NOA: medición centralizada. No contabilizar clics como contactos confirmados. */
(function () {
  'use strict';
  if (window.__noaAnalyticsInitialized) return;
  window.__noaAnalyticsInitialized = true;

  var gaId = 'G-X2K3GN2WTT';
  var metaId = '2350406135478532';
  var linkedinId = '520311094';

  function loadScript(src) {
    var script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', gaId);
  loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId));

  if (!window.fbq) {
    var fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    window.fbq = fbq;
    window._fbq = fbq;
    loadScript('https://connect.facebook.net/en_US/fbevents.js');
  }
  window.fbq('init', metaId);
  window.fbq('track', 'PageView');

  window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
  if (window._linkedin_data_partner_ids.indexOf(linkedinId) === -1) {
    window._linkedin_data_partner_ids.push(linkedinId);
  }
  if (!window.lintrk) {
    window.lintrk = function (a, b) { window.lintrk.q.push([a, b]); };
    window.lintrk.q = [];
    loadScript('https://snap.licdn.com/li.lms-analytics/insight.min.js');
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    var url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    var host = url.hostname.toLowerCase();
    if (host === 'wa.me' || host === 'api.whatsapp.com' || host === 'web.whatsapp.com') {
      window.gtag('event', 'click_whatsapp', {
        link_url: url.origin + url.pathname,
        page_path: window.location.pathname,
        transport_type: 'beacon'
      });
    }
  });
})();
