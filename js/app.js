/* Padelbay · site script: language, motion, court booking and café orders (all sent on WhatsApp). */
(function () {
  var D = window.D, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COURT_CATS = ['courts', 'coaching'];
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- language ---------- */
  var L = (function () { try { return localStorage.getItem('pb-lang') || 'en'; } catch (e) { return 'en'; } })();
  function tx(o) { return o ? (o[L] || o.en || '') : ''; }
  function setLang(l) {
    L = l; try { localStorage.setItem('pb-lang', l); } catch (e) {}
    var h = document.documentElement; h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-en]').forEach(function (el) { el.innerHTML = el.getAttribute('data-' + l) || el.getAttribute('data-en'); });
    $$('[data-ph-en]').forEach(function (el) { el.placeholder = el.getAttribute('data-ph-' + l) || el.getAttribute('data-ph-en'); });
    $$('.lang').forEach(function (b) { b.textContent = l === 'ar' ? 'English' : 'عربي'; });
    window.dispatchEvent(new Event('pb:lang'));
  }
  $$('.lang').forEach(function (b) { b.addEventListener('click', function () { document.body.classList.add('swap'); setTimeout(function () { setLang(L === 'ar' ? 'en' : 'ar'); document.body.classList.remove('swap'); }, RM ? 0 : 160); }); });

  /* ---------- helpers ---------- */
  function money(n) { return '$' + (+n % 1 ? (+n).toFixed(1) : +n); }
  function waNum() { var d = String(D.info.wa || '').replace(/\D/g, ''); return d.length <= 8 ? '961' + d : d; }
  function waLink(msg) { return 'https://wa.me/' + waNum() + '?text=' + encodeURIComponent(msg); }
  function track(name, where) { (window.dataLayer = window.dataLayer || []).push({ event: name, where: where || '' }); }
  var MSG = {
    hi: { en: 'Hi Padelbay! ', ar: 'مرحبا Padelbay! ' },
    lesson: { en: 'Hi Padelbay! I want to ask about lessons with your coach.', ar: 'مرحبا Padelbay! بدّي إسأل عن دروس مع المدرّب.' },
    shop: { en: 'Hi Padelbay! Do you have this in the shop: ', ar: 'مرحبا Padelbay! في عندكن بالمحل: ' },
    event: { en: 'Hi Padelbay! I want to plan an event on the courts. Date: \nPeople: ', ar: 'مرحبا Padelbay! بدّي نظّم مناسبة عالملاعب. التاريخ: \nعدد الأشخاص: ' },
    ask: { en: 'Hi Padelbay! I have a question: ', ar: 'مرحبا Padelbay! عندي سؤال: ' }
  };
  function wireWA() {
    $$('[data-wa]').forEach(function (a) {
      var k = a.getAttribute('data-wa') || 'ask';
      a.href = waLink(tx(MSG[k] || MSG.ask)); a.target = '_blank'; a.rel = 'noopener';
    });
    $$('[data-tel]').forEach(function (a) { a.href = 'tel:+' + waNum(); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a,button'); if (!a) return;
    if (a.matches('[data-wa]')) track('whatsapp_click', a.getAttribute('data-where'));
    else if (a.matches('[data-tel]')) track('call_click', a.getAttribute('data-where'));
    else if (a.matches('[data-track]')) track(a.getAttribute('data-track'), a.getAttribute('data-where'));
  });
  function btnDone(b, label, ms) {
    if (!b) return; var html = b.innerHTML; b.classList.add('is-done'); b.innerHTML = '<svg viewBox="0 0 24 24" class="ck"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>' + label + '</span>';
    setTimeout(function () { b.classList.remove('is-done'); b.innerHTML = html; }, ms || 2000);
  }
  function btnLoad(b, label) { if (!b) return; b.classList.add('is-loading'); b.dataset.html = b.innerHTML; b.innerHTML = '<i class="spin"></i><span>' + label + '</span>'; }
  function btnReset(b) { if (!b || !b.dataset.html) return; b.classList.remove('is-loading'); b.innerHTML = b.dataset.html; }

  /* ---------- header, mobile menu, reveal, page transitions ---------- */
  var hd = $('.hd'); function onScroll() { if (hd) hd.classList.toggle('sc', scrollY > 12); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = $('.burger'), mob = $('.mob');
  if (burger) burger.addEventListener('click', function () { var o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });
  if (mob) mob.addEventListener('click', function (e) { if (e.target.closest('a')) document.body.classList.remove('menu-open'); });

  function reveal() {
    var els = $$('.rv:not(.in)');
    if (RM || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }
  function stagger(root) { $$('.st', root).forEach(function (wrap) { [].slice.call(wrap.children).forEach(function (c, i) { c.style.setProperty('--i', i); c.classList.add('rv'); }); }); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || RM || e.metaKey || e.ctrlKey || a.target === '_blank') return;
    var h = a.getAttribute('href'); if (!/^[a-z]+\.html(\?[^#]*)?$/.test(h) || h === location.pathname.split('/').pop()) return;
    e.preventDefault(); document.body.classList.add('leave'); setTimeout(function () { location.href = h; }, 220);
  });
  addEventListener('pageshow', function () { document.body.classList.remove('leave'); });

  /* ---------- live notices: announcement, closed, offers, hours ---------- */
  function notices() {
    var I = D.info, an = I.announce && I.announce.on && tx(I.announce), cl = I.closed && I.closed.on && (tx(I.closed) || (L === 'ar' ? 'مسكّرين اليوم' : 'We’re closed today'));
    $$('[data-annc]').forEach(function (el) { el.hidden = !(an || cl); el.innerHTML = cl ? '<b>' + esc(cl) + '</b>' : an ? '<span>' + esc(an) + '</span>' : ''; el.classList.toggle('closed', !!cl); });
    var b = (I.branches || [])[0], ok = b && typeof b.open === 'number' && typeof b.close === 'number' && b.open !== b.close;
    $$('[data-hours]').forEach(function (el) {
      el.hidden = !ok; if (!ok) return;
      var h = new Date().getHours(), c = b.close <= b.open ? b.close + 24 : b.close, hh = h < b.open ? h + 24 : h, open = !cl && hh >= b.open && hh < c;
      var f = function (x) { x = x % 24; return L === 'ar' ? (x % 12 || 12) + (x < 12 ? ' ص' : ' م') : (x % 12 || 12) + (x < 12 ? ' AM' : ' PM'); };
      el.innerHTML = '<i class="' + (open ? 'on' : 'off') + '"></i>' + (open ? (L === 'ar' ? 'مفتوح هلّق' : 'Open now') : (L === 'ar' ? 'مسكّر هلّق' : 'Closed now')) + ' · ' + f(b.open) + '–' + f(b.close);
    });
    var box = $('[data-offers]');
    if (box) {
      var offs = (window.LIVE && LIVE.offers) || [];
      box.hidden = !offs.length;
      $('[data-offer-list]', box).innerHTML = offs.map(function (o) {
        return '<article class="offer"><div class="o-ph">' + (o.img ? '<img src="' + esc(o.img) + '" alt="" loading="lazy">' : '') + '</div><div class="o-bd"><h3>' + esc(tx(o.title)) + '</h3>' + (tx(o.text) ? '<p>' + esc(tx(o.text)) + '</p>' : '') +
          '<div class="o-ft">' + (o.price != null && o.price !== '' ? '<b>' + money(o.price) + '</b>' : '') + (o.old ? ' <s>' + money(o.old) + '</s>' : '') +
          '<a class="btn sm" target="_blank" rel="noopener" href="' + waLink(tx(MSG.hi) + (L === 'ar' ? 'بدّي العرض: ' : 'I want the offer: ') + (o.title.en || '')) + '">' + (L === 'ar' ? 'بدّي العرض' : 'Get this offer') + '</a></div></div></article>';
      }).join('');
    }
  }

  /* ---------- dates ---------- */
  function days(n) { var out = [], t = new Date(); t.setHours(0, 0, 0, 0); for (var i = 0; i < n; i++) { var d = new Date(t); d.setDate(t.getDate() + i); out.push(d); } return out; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayLabel(d, i) {
    var loc = L === 'ar' ? 'ar-LB' : 'en-GB';
    var top = i === 0 ? (L === 'ar' ? 'اليوم' : 'Today') : i === 1 ? (L === 'ar' ? 'بكرا' : 'Tomorrow') : d.toLocaleDateString(loc, { weekday: 'short' });
    return { top: top, num: d.toLocaleDateString(loc, { day: 'numeric' }), mon: d.toLocaleDateString(loc, { month: 'short' }) };
  }
  function fullDay(d) { return d.toLocaleDateString(L === 'ar' ? 'ar-LB' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); }
  function hourLabel(h) { var m = h % 1 ? ':30' : ':00', x = Math.floor(h) % 24; return L === 'ar' ? (x % 12 || 12) + m + (x < 12 ? ' ص' : ' م') : (x % 12 || 12) + m + (x < 12 ? ' AM' : ' PM'); }

  /* ---------- home: quick day picker ---------- */
  function quickDays() {
    var box = $('#qdays'); if (!box) return;
    box.innerHTML = days(7).map(function (d, i) { var l = dayLabel(d, i); return '<a class="day" href="book.html?d=' + iso(d) + '" data-track="quick_day"><small>' + l.top + '</small><b>' + l.num + '</b><small>' + l.mon + '</small></a>'; }).join('');
  }
  function courtPrices() {
    $$('[data-court-price]').forEach(function (el) {
      var it = D.menu.find(function (x) { return x.id === el.getAttribute('data-court-price'); });
      var ps = it && it.opts ? it.opts.filter(function (o) { return o.price != null && o.price !== ''; }) : [];
      el.innerHTML = ps.length ? ps.map(function (o) { return '<span><b>' + money(o.price) + '</b> / ' + esc(tx(o)) + '</span>'; }).join('') : '<span>' + (L === 'ar' ? 'منأكّد السعر عالواتساب' : 'Price confirmed on WhatsApp') + '</span>';
    });
  }

  /* ---------- booking ---------- */
  var BK = { court: 'indoor', day: null, time: null, len: 90, players: 4, rackets: false };
  function bookPage() {
    var f = $('#book'); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get('c') && /^(indoor|outdoor|any)$/.test(q.get('c'))) BK.court = q.get('c');
    var list = days(14); BK.day = list.find(function (d) { return iso(d) === q.get('d'); }) || list[0];
    function slots() {
      var b = (D.info.branches || [])[0], o = 8, c = 24;
      if (b && typeof b.open === 'number' && typeof b.close === 'number' && b.open !== b.close) { o = b.open; c = b.close <= b.open ? b.close + 24 : b.close; }
      var out = [], now = new Date(), today = iso(BK.day) === iso(now);
      for (var h = o; h + BK.len / 60 <= c; h += 0.5) { if (today && h <= now.getHours() + now.getMinutes() / 60) continue; out.push(h); }
      return out;
    }
    function paint() {
      $$('[data-court]', f).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-court') === BK.court); b.setAttribute('aria-pressed', b.getAttribute('data-court') === BK.court); });
      $('#bdays').innerHTML = list.map(function (d, i) { var l = dayLabel(d, i), on = iso(d) === iso(BK.day); return '<button type="button" class="day' + (on ? ' on' : '') + '" data-day="' + iso(d) + '" aria-pressed="' + on + '"><small>' + l.top + '</small><b>' + l.num + '</b><small>' + l.mon + '</small></button>'; }).join('');
      var s = slots(); if (BK.time != null && s.indexOf(BK.time) < 0) BK.time = null;
      var groups = [[0, 12, { en: 'Morning', ar: 'الصبح' }], [12, 17, { en: 'Afternoon', ar: 'بعد الضهر' }], [17, 99, { en: 'Evening', ar: 'المسا' }]];
      $('#btimes').innerHTML = s.length ? groups.map(function (g) {
        var hs = s.filter(function (h) { return h >= g[0] && h < g[1]; }); if (!hs.length) return '';
        return '<div class="tg"><span>' + tx(g[2]) + '</span><div class="chips">' + hs.map(function (h) { var on = BK.time === h; return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-time="' + h + '" aria-pressed="' + on + '">' + hourLabel(h) + '</button>'; }).join('') + '</div></div>';
      }).join('') : '<p class="muted">' + (L === 'ar' ? 'ما في أوقات باقية اليوم. اختار يوم تاني.' : 'No times left today. Pick another day.') + '</p>';
      $$('[data-len]', f).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-len') === BK.len); });
      $$('[data-players]', f).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-players') === BK.players); });
      summary();
    }
    function courtName() { return { indoor: { en: 'Indoor court', ar: 'ملعب داخلي' }, outdoor: { en: 'Outdoor court', ar: 'ملعب خارجي' }, any: { en: 'Any court that’s free', ar: 'أي ملعب فاضي' } }[BK.court]; }
    function price() {
      if (BK.court === 'any') return null;
      var it = D.menu.find(function (x) { return x.id === 'court-' + BK.court; }); if (!it || !it.opts) return null;
      var o = it.opts.find(function (x) { return parseInt(x.en) === BK.len; }); return o && o.price != null && o.price !== '' ? +o.price : null;
    }
    function summary() {
      var p = price();
      $('#bsum').innerHTML = '<b>' + tx(courtName()) + '</b><span>' + fullDay(BK.day) + (BK.time != null ? ' · ' + hourLabel(BK.time) : '') + ' · ' + BK.len + (L === 'ar' ? ' دقيقة' : ' min') + '</span>' +
        '<em>' + (p != null ? money(p) + (L === 'ar' ? ' للملعب' : ' for the court') : (L === 'ar' ? 'منأكّدلك السعر والوقت عالواتساب' : 'We confirm the price and time on WhatsApp')) + '</em>';
      $('#bsend').disabled = BK.time == null;
      $('#bhint').hidden = BK.time != null;
    }
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.court) BK.court = b.dataset.court;
      else if (b.dataset.day) { BK.day = list.find(function (d) { return iso(d) === b.dataset.day; }); }
      else if (b.dataset.time) BK.time = +b.dataset.time;
      else if (b.dataset.len) BK.len = +b.dataset.len;
      else if (b.dataset.players) BK.players = +b.dataset.players;
      else return;
      paint();
    });
    $('#brackets').addEventListener('change', function (e) { BK.rackets = e.target.checked; });
    $('#bsend').addEventListener('click', function () {
      var btn = this, name = $('#bname').value.trim();
      if (BK.time == null) return;
      if (!name) { $('#bname').focus(); $('#bname').closest('.fld').classList.add('err'); return; }
      $('#bname').closest('.fld').classList.remove('err');
      var ar = L === 'ar', p = price();
      var msg = (ar ? 'مرحبا Padelbay! بدّي إحجز ملعب:\n' : 'Hi Padelbay! I’d like to book a court:\n') +
        '• ' + (ar ? 'الملعب: ' : 'Court: ') + tx(courtName()) + '\n' +
        '• ' + (ar ? 'اليوم: ' : 'Day: ') + fullDay(BK.day) + '\n' +
        '• ' + (ar ? 'الساعة: ' : 'Time: ') + hourLabel(BK.time) + '\n' +
        '• ' + (ar ? 'المدّة: ' : 'Length: ') + BK.len + (ar ? ' دقيقة' : ' min') + '\n' +
        '• ' + (ar ? 'عدد اللاعبين: ' : 'Players: ') + BK.players + '\n' +
        (BK.rackets ? '• ' + (ar ? 'بدّي مضارب' : 'I need rackets') + '\n' : '') +
        (p != null ? '• ' + (ar ? 'السعر عالموقع: ' : 'Price on the site: ') + money(p) + '\n' : '') +
        (ar ? 'الاسم: ' : 'Name: ') + name + ($('#bnote').value.trim() ? '\n' + (ar ? 'ملاحظة: ' : 'Note: ') + $('#bnote').value.trim() : '');
      btnLoad(btn, ar ? 'عم نفتح واتساب…' : 'Opening WhatsApp…');
      track('booking_sent', BK.court);
      setTimeout(function () { window.open(waLink(msg), '_blank', 'noopener'); btnReset(btn); btnDone(btn, ar ? 'انبعت! كمّل عالواتساب' : 'Sent! Finish on WhatsApp', 2600); }, 450);
    });
    window.addEventListener('pb:lang', paint); window.addEventListener('lv:data', paint);
    paint();
  }

  /* ---------- café menu + order ---------- */
  var CART = (function () { try { return JSON.parse(localStorage.getItem('pb-cart') || '[]'); } catch (e) { return []; } })();
  function saveCart() { try { localStorage.setItem('pb-cart', JSON.stringify(CART)); } catch (e) {} }
  function item(id) { return D.menu.find(function (x) { return x.id === id; }); }
  function cartCount() { return CART.reduce(function (s, l) { return s + l.q; }, 0); }
  function cartTotal() { return CART.reduce(function (s, l) { var it = item(l.id); return s + (it && it.price ? it.price * l.q : 0); }, 0); }
  function paintCount(bump) {
    var n = cartCount();
    $$('[data-count]').forEach(function (b) { b.textContent = n; b.closest('.cartb, .cbar') && b.closest('.cartb, .cbar').classList.toggle('has', n > 0); if (bump) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });
    var bar = $('.cbar'); if (bar) { bar.classList.toggle('show', n > 0); $('[data-total]', bar).textContent = money(cartTotal()); }
  }
  function add(id, btn) {
    var l = CART.find(function (x) { return x.id === id; }); if (l) l.q++; else CART.push({ id: id, q: 1 });
    saveCart(); paintCount(true); track('add_to_order', id);
    if (btn) btnDone(btn, L === 'ar' ? 'انزاد' : 'Added', 1400);
    if (drawerOpen) drawer();
  }
  function menuPage() {
    var box = $('#menu'); if (!box) return;
    var view = box.hasAttribute('data-view');
    function cats() { return D.cats.filter(function (c) { return COURT_CATS.indexOf(c.id) < 0 && D.menu.some(function (m) { return m.cat === c.id; }); }); }
    function paint() {
      var cs = cats();
      $('#tabs').innerHTML = cs.map(function (c, i) { return '<a href="#c-' + c.id + '"' + (i ? '' : ' class="on"') + '>' + esc(tx(c)) + '</a>'; }).join('');
      box.innerHTML = cs.map(function (c) {
        return '<section class="mcat" id="c-' + c.id + '"><h2>' + esc(tx(c)) + '</h2><div class="mlist st">' + D.menu.filter(function (m) { return m.cat === c.id; }).map(function (m) {
          var so = m.soldout, pr = m.price != null && m.price !== '' ? money(m.price) : '';
          return '<article class="mi' + (m.img ? ' has-img' : '') + (so ? ' so' : '') + '">' + (m.img ? '<img src="' + esc(m.img) + '" alt="" loading="lazy">' : '') +
            '<div class="mt"><h3>' + esc(tx(m.name)) + (m.best ? '<em>' + (L === 'ar' ? 'مفضّل' : 'Favourite') + '</em>' : '') + '</h3>' + (tx(m.desc) ? '<p>' + esc(tx(m.desc)) + '</p>' : '') + (m.kcal ? '<small>' + m.kcal + ' kcal</small>' : '') + '</div>' +
            '<div class="mp"><b>' + pr + '</b>' + (view ? '' : so ? '<span class="sold">' + (L === 'ar' ? 'خلص' : 'Sold out') + '</span>' : pr ? '<button class="add" data-add="' + esc(m.id) + '" aria-label="Add ' + esc(m.name.en) + '"><span>+</span></button>' : '') + '</div></article>';
        }).join('') + '</div></section>';
      }).join('');
      stagger(box); reveal(); spy();
    }
    function spy() {
      var tabs = $$('#tabs a'); if (!('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { tabs.forEach(function (t) { var on = t.getAttribute('href') === '#' + en.target.id; t.classList.toggle('on', on); if (on) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth' }); }); } }); }, { rootMargin: '-45% 0px -50% 0px' });
      $$('.mcat').forEach(function (s) { io.observe(s); });
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-add]'); if (b) add(b.getAttribute('data-add'), b); });
    window.addEventListener('pb:lang', paint); window.addEventListener('lv:data', paint);
    paint();
  }
  var drawerOpen = false;
  function drawer() {
    var d = $('#drawer'); if (!d) return;
    var lines = CART.filter(function (l) { return item(l.id); });
    $('#dlines').innerHTML = lines.length ? lines.map(function (l) {
      var it = item(l.id);
      return '<div class="dl"><div><b>' + esc(tx(it.name)) + '</b><small>' + money(it.price) + '</small></div><div class="qty"><button type="button" data-q="' + l.id + '|-1" aria-label="Less">−</button><span>' + l.q + '</span><button type="button" data-q="' + l.id + '|1" aria-label="More">+</button></div></div>';
    }).join('') : '<p class="muted">' + (L === 'ar' ? 'بعدك ما زدت شي.' : 'Nothing added yet.') + '</p>';
    $('[data-dtotal]').textContent = money(cartTotal());
    $('#dsend').disabled = !lines.length;
  }
  function openDrawer() { drawerOpen = true; drawer(); document.body.classList.add('dopen'); $('#drawer').setAttribute('aria-hidden', 'false'); }
  function closeDrawer() { drawerOpen = false; document.body.classList.remove('dopen'); var d = $('#drawer'); if (d) d.setAttribute('aria-hidden', 'true'); }
  function orderUI() {
    var d = $('#drawer'); if (!d) return;
    $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); }); });
    $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', closeDrawer); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q]'); if (!b) return;
      var p = b.getAttribute('data-q').split('|'), l = CART.find(function (x) { return x.id === p[0]; }); if (!l) return;
      l.q += +p[1]; if (l.q <= 0) CART = CART.filter(function (x) { return x !== l; });
      saveCart(); paintCount(); drawer();
    });
    $$('[data-when]', d).forEach(function (b) { b.addEventListener('click', function () { $$('[data-when]', d).forEach(function (x) { x.classList.toggle('on', x === b); }); }); });
    $('#dsend').addEventListener('click', function () {
      var btn = this, name = $('#dname').value.trim(), ar = L === 'ar';
      if (!name) { $('#dname').focus(); $('#dname').closest('.fld').classList.add('err'); return; }
      $('#dname').closest('.fld').classList.remove('err');
      var when = $('[data-when].on', d), lines = CART.filter(function (l) { return item(l.id); });
      var msg = (ar ? 'مرحبا Padelbay! طلب من الكافيه:\n' : 'Hi Padelbay! Café order:\n') + lines.map(function (l) { var it = item(l.id); return '• ' + l.q + '× ' + tx(it.name) + ' (' + money(it.price * l.q) + ')'; }).join('\n') +
        '\n' + (ar ? 'المجموع: ' : 'Total: ') + money(cartTotal()) + '\n' + (ar ? 'الاستلام: ' : 'Pick up: ') + (when ? when.textContent.trim() : '') + '\n' + (ar ? 'الاسم: ' : 'Name: ') + name + ($('#dnote').value.trim() ? '\n' + (ar ? 'ملاحظة: ' : 'Note: ') + $('#dnote').value.trim() : '');
      btnLoad(btn, ar ? 'عم نفتح واتساب…' : 'Opening WhatsApp…'); track('cafe_order_sent');
      setTimeout(function () { window.open(waLink(msg), '_blank', 'noopener'); btnReset(btn); btnDone(btn, ar ? 'انبعت!' : 'Sent!', 2200); CART = []; saveCart(); paintCount(); setTimeout(function () { drawer(); }, 2300); }, 450);
    });
    window.addEventListener('pb:lang', function () { if (drawerOpen) drawer(); });
  }

  /* ---------- start ---------- */
  function start() {
    setLang(L); wireWA(); notices(); quickDays(); courtPrices(); bookPage(); menuPage(); orderUI(); paintCount();
    stagger(document); reveal();
    window.addEventListener('pb:lang', function () { wireWA(); notices(); quickDays(); courtPrices(); });
    window.addEventListener('lv:data', function () { wireWA(); notices(); courtPrices(); paintCount(); });
    var fab = $('.fab'); if (fab) setTimeout(function () { fab.classList.add('show'); }, RM ? 0 : 900);
    document.body.classList.add('ready');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
