/* Measures our ads on Meta and TikTok. Nothing is loaded before the visitor may decide.
   Fill in the two pixel numbers and the App Store address below. */
(function () {
  var META = '1714903290282308', TIKTOK = 'DCO4PTRC77UEVIM7TIIG', STORE = 'https://apps.apple.com/app/apple-store/id6852374286', PT = '130081038';
  var KEY = 'ad-cookies', q = new URLSearchParams(location.search);

  /* Which ad did the visitor come from? The App Store counts downloads per campaign name. */
  var from = (q.get('a') || (/tiktok/i.test(q.get('utm_source') || '') ? 't' : '')).replace(/[^\w-]/g, '').slice(0, 20) || 'website';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return window.__adc || null; } }
  function set(v) { window.__adc = v; try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* Countries where a notice with "no thanks" is enough. Everywhere else we ask first. */
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var noticeOnly = /^(US\/|Australia\/|Pacific\/(Honolulu|Auckland)|America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Boise|Anchorage|Juneau|Indiana|Kentucky|North_Dakota|Menominee)|NZ$)/.test(tz);
  var optOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';

  var loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    if (META) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      fbq('set', 'autoConfig', false, META); fbq('init', META); fbq('track', 'PageView');
    }
    if (TIKTOK) {
      !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent']; ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e }; ttq.load = function (e, n) { var r = 'https://analytics.tiktok.com/i18n/pixel/events.js'; ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r; ttq._t = ttq._t || {}; ttq._t[e] = +new Date; ttq._o = ttq._o || {}; ttq._o[e] = n || {}; var o = d.createElement('script'); o.type = 'text/javascript'; o.async = !0; o.src = r + '?sdkid=' + e + '&lib=' + t; var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(o, a) }; ttq.load(TIKTOK); ttq.page() }(window, document, 'ttq');
    }
  }

  function bar(ask) {
    var old = document.getElementById('cookies'); if (old) old.remove();
    var b = document.createElement('div'); b.id = 'cookies'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookies');
    var who = [META && 'Meta', TIKTOK && 'TikTok'].filter(Boolean).join(' and '), s = META && TIKTOK ? '' : 's';
    b.innerHTML = '<p>' + (ask ? 'May ' + who + ' use cookies here, so that we can see which of our ads work?' : who + ' use' + s + ' cookies here, so that we can see which of our ads work.') +
      ' <a href="privacy.html#website">More</a></p><div><button type="button" data-v="no">' + (ask ? 'No' : 'No thanks') + '</button><button type="button" data-v="yes">' + (ask ? 'Yes' : 'OK') + '</button></div>';
    b.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v'); if (!v) return;
      var was = loaded; set(v); b.remove();
      if (v === 'yes') load(); else if (was) location.reload();
    });
    document.body.appendChild(b);
  }

  function start() {
    var links = document.querySelectorAll('.get');
    if (STORE) {
      document.documentElement.classList.add('live');
      links.forEach(function (a) {
        a.href = STORE + (PT ? '?pt=' + PT + '&ct=' + encodeURIComponent(from) + '&mt=8' : '');
        a.addEventListener('click', function () {
          if (window.fbq && loaded) fbq('trackCustom', 'DownloadTap', { ad: from });
          if (window.ttq && loaded) ttq.track('Download', { content_name: 'Grumpy Penguins', description: from });
        });
      });
    }
    var c = document.getElementById('choices');
    if (!META && !TIKTOK) { if (c) c.hidden = true; return; }
    if (c) c.addEventListener('click', function (e) { e.preventDefault(); bar(!noticeOnly); });
    var v = get();
    if (v === 'yes') load();
    else if (v === 'no' || optOut) return;
    else if (noticeOnly) { load(); bar(false); }
    else bar(true);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
