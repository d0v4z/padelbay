/* Yalla Website · live data.
   Loads the menu, offers and shop info the owner edits in /admin and puts them on this site.
   Uses the copy saved in this browser first (instant), then refreshes from the database.
   If the database can't be reached, the site keeps the menu built into js/data.js. */
(function () {
  var SITE = document.currentScript.getAttribute('data-site');
  var DB = { url: 'https://uzlgaitfdvprzfphberr.supabase.co', key: 'sb_publishable_BR8Z7UgQWWT9h4SrDeAiIw_vnrzltJC' };
  var KEY = 'lv_' + SITE;
  var D = window.D;
  var LIVE = window.LIVE = { offers: [], ready: false, fromServer: false };

  function live(o) { return o.active && (!o.ends || new Date(o.ends + 'T23:59:59') >= new Date()); }
  function apply(d, server) {
    if (!d || !d.menu) return false;
    try {
      if (d.cats) D.cats = d.cats;
      D.menu = d.menu.filter(function (p) { return !p.hidden; });
      if (d.info) {
        var b = D.info.branches;
        D.info = Object.assign({}, D.info, d.info);
        if (b && d.info.branches) D.info.branches = b.map(function (x) { var y = d.info.branches.find(function (z) { return z.id === x.id; }); return y ? Object.assign({}, x, y) : x; });
      }
      LIVE.offers = (d.offers || []).filter(live);
      LIVE.ready = true; if (server) LIVE.fromServer = true;
    } catch (e) { return false; }
    return true;
  }
  try { var cached = JSON.parse(localStorage.getItem(KEY) || 'null'); if (cached) apply(cached); } catch (e) {}

  fetch(DB.url + '/rest/v1/rpc/client_public', { method: 'POST', cache: 'no-store', headers: { apikey: DB.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_site: SITE }) })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.menu) return;
      var s = JSON.stringify(d), old = null;
      try { old = localStorage.getItem(KEY); localStorage.setItem(KEY, s); } catch (e) {}
      if (s === old) return;
      if (apply(d, true)) window.dispatchEvent(new Event('lv:data'));
    }).catch(function () {});
})();
