#!/usr/bin/env python3
"""Builds the Padelbay pages and js/data.js from shared parts. Run: python3 tools/build.py"""
import os, sys, json
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import sipmenu  # copy of the Sip menu (same as the Sip site)

URL = 'https://padelbaylb.vercel.app'

def T(en, ar, tag='span', cls='', extra=''):
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c} data-en="{en}" data-ar="{ar}"{extra}>{en}</{tag}>'

WA = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>'
ARROW = '<svg class="ic ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
CUP = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V8z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/></svg>'
PIN = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>'
PHONE = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'
IG = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
MAIL = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>'
CAL = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>'
MAP = 'https://www.google.com/maps/search/?api=1&query=Padelbay+Farid+Trad+Street+Ramlet+El+Baida+Beirut'

NAV = [('index.html', 'Courts', 'الملاعب'), ('book.html', 'Book', 'احجز'), ('cafe.html', 'Café', 'الكافيه'), ('index.html#visit', 'Visit', 'زورونا')]

def head(title, desc, page, path=''):
    return f'''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#FBF7EC">
<link rel="canonical" href="{URL}/{path}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{URL}/{path}">
<meta property="og:image" content="{URL}/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/icon.png">
<link rel="preload" href="fonts/inter-tight-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"SportsActivityLocation","name":"Padelbay","description":"Indoor and outdoor padel courts with specialty coffee by Sip","telephone":"+96171418997","email":"management@padelbaycourts.com","address":{{"@type":"PostalAddress","streetAddress":"Farid Trad Street","addressLocality":"Ramlet El Baida, Beirut","addressCountry":"LB"}},"sameAs":["https://www.instagram.com/padelbaycourts/","https://www.facebook.com/Padelbaycourts"]}}</script>
<!-- Analytics: paste the Microsoft Clarity snippet here (free). WhatsApp, call and booking clicks are already pushed to dataLayer. -->
</head>
<body class="p-{page}">
<a class="sr" href="#main">Skip to content</a>
'''

def header(page, plain=False):
    nav = '' if plain else '<nav class="nav">' + ''.join(f'<a href="{h}"{" class=on" if h == page + ".html" else ""} data-en="{en}" data-ar="{ar}">{en}</a>' for h, en, ar in NAV) + '</nav>'
    tools = '<button class="lang" type="button">عربي</button>'
    if not plain:
        tools += f'<a class="btn sm hbook" href="book.html" data-track="book_click" data-where="header">{T("Book a court", "احجز ملعب")}</a><button class="burger" type="button" aria-label="Menu" aria-expanded="false"><i></i></button>'
    mob = '' if plain else '<nav class="mob">' + ''.join(f'<a href="{h}" data-en="{en}" data-ar="{ar}">{en}</a>' for h, en, ar in NAV) + '<a href="inhousemenu.html" data-en="Table menu" data-ar="منيو الطاولة">Table menu</a><p data-en="Farid Trad street · Ramlet el Baida" data-ar="شارع فريد طراد · الرملة البيضا">Farid Trad street · Ramlet el Baida</p></nav>'
    home = 'inhousemenu.html' if plain else 'index.html'
    return f'''<header class="hd"><div class="wrap">
  <a class="logo" href="{home}" aria-label="Padelbay home"><img src="img/logo-sm.png" alt="Padelbay" width="281" height="83"></a>
  {nav}
  <div class="tools">{tools}</div>
</div></header>
{mob}
<div class="annc" data-annc hidden></div>
'''

def footer(fab=True):
    f = f'''<footer class="foot"><div class="wrap">
  <div class="fbrand"><span class="fl"><img src="img/logo-sm.png" alt="Padelbay" width="281" height="83" loading="lazy"></span>{T("Play hard. Sip slow.", "العب بقوّة. اشرب على مهل.", "p")}</div>
  <div><h4 data-en="Play" data-ar="العب">Play</h4><a href="book.html" data-en="Book a court" data-ar="احجز ملعب">Book a court</a><a href="index.html#coach" data-en="Lessons" data-ar="دروس">Lessons</a><a href="index.html#events" data-en="Birthdays &amp; events" data-ar="أعياد ومناسبات">Birthdays &amp; events</a></div>
  <div><h4 data-en="Café" data-ar="الكافيه">Café</h4><a href="cafe.html" data-en="Sip menu" data-ar="منيو Sip">Sip menu</a><a href="inhousemenu.html" data-en="Table menu" data-ar="منيو الطاولة">Table menu</a></div>
  <div><h4 data-en="Visit" data-ar="زورونا">Visit</h4><a href="{MAP}" target="_blank" rel="noopener" data-en="Farid Trad street, Ramlet el Baida" data-ar="شارع فريد طراد، الرملة البيضا">Farid Trad street, Ramlet el Baida</a><a data-tel data-where="footer" href="#" dir="ltr">71 418 997</a><a href="https://www.instagram.com/padelbaycourts/" target="_blank" rel="noopener">Instagram · @padelbaycourts</a></div>
  <div class="by"><span dir="ltr">© 2026 Padelbay</span><span data-en='Website by <a href="https://yallawebsite.vercel.app" target="_blank" rel="noopener">Yalla Website</a>' data-ar='الموقع من <a href="https://yallawebsite.vercel.app" target="_blank" rel="noopener">Yalla Website</a>'>Website by <a href="https://yallawebsite.vercel.app" target="_blank" rel="noopener">Yalla Website</a></span></div>
</div></footer>
'''
    if fab:
        f += f'<a class="fab" href="#" data-wa="ask" data-where="fab" aria-label="WhatsApp Padelbay">{WA}</a>\n'
    return f

SCRIPTS = '<script src="js/data.js"></script>\n<script src="js/live.js" data-site="padelbay"></script>\n<script src="js/app.js"></script>\n'

def page(name, title, desc, body, plain=False, fab=True, foot=True):
    p = name.replace('.html', '')
    html = head(title, desc, p, '' if name == 'index.html' else name) + header(p, plain) + body + (footer(fab) if foot else '') + SCRIPTS + '</body>\n</html>\n'
    open(os.path.join(R, name), 'w').write(html)

COURT_LINES = '''<svg class="court" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
  <path pathLength="1" d="M60 290 L130 120 L270 120 L340 290 Z"/>
  <path pathLength="1" d="M95 205 L305 205"/>
  <path pathLength="1" d="M200 120 L200 290"/>
  <path pathLength="1" class="net" d="M112 165 L288 165"/>
</svg>
<span class="ballx" aria-hidden="true"><span class="bally"><i class="ball"></i></span></span>'''

INDEX = f'''
<main id="main">
<section class="hero">
  <div class="wrap hgrid">
    <div class="hcard">
      <img src="img/hero.webp" alt="A player returning a ball on an outdoor court at Padelbay" width="730" height="880" fetchpriority="high">
      {COURT_LINES}
      <div class="hcap">
        <span class="hours" data-hours hidden></span>
        <h1>{T("Book your court.<br>Rain or shine.", "احجز ملعبك.<br>شتي أو شمس.")}</h1>
      </div>
    </div>
    <div class="htext">
      {T("Indoor and outdoor padel courts on Farid Trad street, Ramlet el Baida. Specialty coffee by Sip, a few steps from the glass.", "ملاعب بادل داخلية وخارجية بشارع فريد طراد، الرملة البيضا. وقهوة مختصّة من Sip على بعد خطوات من الملعب.", "p", "lead")}
      <div class="ctas">
        <a class="btn pri shine" href="book.html" data-track="book_click" data-where="hero">{CAL}{T("Book a court", "احجز ملعب")}</a>
        <a class="btn ghost" href="cafe.html">{CUP}{T("Café menu", "منيو الكافيه")}</a>
      </div>
      {T("Pick your time here, we confirm it on WhatsApp.", "اختار الوقت من هون، ومنأكّدلك عالواتساب.", "p", "note")}
    </div>
  </div>
</section>

<section class="blk quick">
  <div class="wrap">
    <div class="qhead rv">{T("When are you playing?", "إيمتى بدّك تلعب؟", "h2", "t2")}<a class="more" href="book.html">{T("All days", "كل الأيام")}{ARROW}</a></div>
    <div class="days rv" id="qdays"></div>
  </div>
</section>

<section class="blk offers" data-offers hidden><div class="wrap">{T("This week at Padelbay", "هالأسبوع بـ Padelbay", "h2", "t2 rv")}<div class="olist" data-offer-list></div></div></section>

<section class="blk" id="courts">
  <div class="wrap">
    {T("Indoor when it rains.<br>Outdoor when it doesn’t.", "داخلي إذا شتّت.<br>خارجي إذا صحيت.", "h2", "t2 rv")}
    <div class="courts st">
      <article class="court-card">
        <div class="ph"><img src="img/indoor.webp" alt="Players on the indoor court at Padelbay" loading="lazy" width="355" height="298"></div>
        <div class="cc-bd">
          {T("Indoor court", "ملعب داخلي", "h3")}
          {T("Covered and lit, so the match goes on in winter and late at night.", "مسكّر ومضوّى، فالماتش بيكمّل بالشتي وبآخر الليل.", "p")}
          <div class="price" data-court-price="court-indoor"></div>
          <a class="btn pri sm" href="book.html?c=indoor" data-track="book_click" data-where="indoor">{T("Book indoor", "احجز داخلي")}{ARROW}</a>
        </div>
      </article>
      <article class="court-card">
        <div class="ph"><img src="img/racket-walk.webp" alt="A player walking on the outdoor court with a Padelbay racket" loading="lazy" width="960" height="985"></div>
        <div class="cc-bd">
          {T("Outdoor court", "ملعب خارجي", "h3")}
          {T("Open air, green walls and the city around you. Best at sunset.", "بالهوا، حيطان خضرا والمدينة حواليك. أحلى وقت عالغروب.", "p")}
          <div class="price" data-court-price="court-outdoor"></div>
          <a class="btn pri sm" href="book.html?c=outdoor" data-track="book_click" data-where="outdoor">{T("Book outdoor", "احجز خارجي")}{ARROW}</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="blk" id="coach">
  <div class="wrap split">
    <div class="ph tall rv"><img src="img/coach.webp" alt="Padelbay's coach showing a forehand" loading="lazy" width="355" height="350"></div>
    <div class="tx rv">
      {T("New to padel? Start with a lesson from our coach.", "جديد عالبادل؟ ابدأ بدرس مع مدرّبنا.", "h2", "t2")}
      {T("Private lessons for first-timers and for players who want to fix their serve, their volley or their wall game. Weekly tips from the coach on our Instagram too.", "دروس خاصّة للي عم يجرّبوا لأوّل مرّة، وللي بدّن يحسّنوا السيرف، الفولي أو اللعب عالحيط. ونصايح أسبوعية من المدرّب على إنستغرامنا.", "p")}
      <a class="btn wa" href="#" data-wa="lesson" data-where="coach">{WA}{T("Ask about lessons", "اسأل عن الدروس")}</a>
    </div>
  </div>
</section>

<section class="blk sipband">
  <div class="wrap">
    <div class="sb-head rv">
      <h2 class="script" data-en="Play hard. Sip slow." data-ar="العب بقوّة. اشرب على مهل.">Play hard. Sip slow.</h2>
      {T("Sip, the specialty coffee house from Gemmayzeh, runs the café at the courts. Cold brew after the match, quiche between sets, sourdough toast before an early game.", "Sip، بيت القهوة المختصّة من الجمّيزة، هو الكافيه يلّي عالملاعب. كولد برو بعد الماتش، كيش بين السيتات، وتوست ساوردو قبل ماتش الصبح.", "p")}
    </div>
    <div class="sb-grid st">
      <figure><img src="img/quiche.webp" alt="A slice of quiche at Sip, Padelbay" loading="lazy" width="1080" height="640"></figure>
      <figure><img src="img/espresso.webp" alt="Espresso with a cookie" loading="lazy" width="356" height="475"></figure>
      <figure><img src="img/evening.webp" alt="Padelbay and Sip at night" loading="lazy" width="356" height="370"></figure>
    </div>
    <div class="ctas rv">
      <a class="btn cream" href="cafe.html">{CUP}{T("See the café menu", "شوف منيو الكافيه")}</a>
      {T("Order ahead and it’s ready when you walk off the court.", "اطلب سلف وبيكون جاهز وقت تطلع من الملعب.", "span", "small")}
    </div>
  </div>
</section>

<section class="blk" id="shop">
  <div class="wrap split rev">
    <div class="ph tall rv"><img src="img/shop.webp" alt="The Padelbay shop with NOX rackets, shoes and balls" loading="lazy" width="928" height="1197"></div>
    <div class="tx rv">
      {T("Forgot your racket? The shop is right by the courts.", "نسيت المضرب؟ المحل جنب الملاعب.", "h2", "t2")}
      {T("NOX rackets, padel shoes, balls and grips. Ask if your size or model is in before you come.", "مضارب NOX، صبابيط بادل، طابات وغريب. اسأل إذا قياسك أو الموديل موجود قبل ما تجي.", "p")}
      <a class="btn wa" href="#" data-wa="shop" data-where="shop">{WA}{T("Ask what’s in stock", "اسأل شو في")}</a>
    </div>
  </div>
</section>

<section class="blk" id="events">
  <div class="wrap">
    <div class="ev rv">
      <div class="ev-tx">
        {T("Birthdays, team nights and company days on the court.", "أعياد، سهرات فرق وأيام شركات عالملعب.", "h2", "t2")}
        {T("Tell us the date and how many people are coming, and we’ll send you the options for courts, coffee and food.", "قلّنا التاريخ وقدّيش في ناس، ومنبعتلك الخيارات للملاعب، القهوة والأكل.", "p")}
        <a class="btn pri" href="#" data-wa="event" data-where="events">{WA}{T("Plan an event", "نظّم مناسبة")}</a>
      </div>
      <div class="ev-ph"><img src="img/friends.webp" alt="Friends hanging out at Padelbay with their dog" loading="lazy" width="356" height="300"></div>
    </div>
    <div class="paws rv">
      <img src="img/dog.webp" alt="A dog sitting on the court at Padelbay" loading="lazy" width="356" height="300">
      <div>{T("All paws are welcome.", "كل الكلاب أهلا وسهلا.", "h3")}{T("Coffee at Sip or a match on court, bring your dog along.", "قهوة بـ Sip أو ماتش عالملعب، جيب كلبك معك.", "p")}</div>
    </div>
  </div>
</section>

<section class="blk" id="visit">
  <div class="wrap">
    <div class="visit">
      <div class="vmap rv"><img src="img/sign.webp" alt="The Padelbay sign above the courts" loading="lazy" width="790" height="485">
        <div class="vcap">{T("Farid Trad street, Ramlet el Baida, Beirut", "شارع فريد طراد، الرملة البيضا، بيروت", "b")}<span class="hours" data-hours hidden></span></div></div>
      <div class="vbtns st">
        <a class="vb" href="{MAP}" target="_blank" rel="noopener" data-track="map_click">{PIN}<span>{T("Directions", "الاتجاهات")}<small data-en="Open in Google Maps" data-ar="افتح بخرائط Google">Open in Google Maps</small></span></a>
        <a class="vb" href="#" data-tel data-where="visit">{PHONE}<span>{T("Call", "اتّصل")}<small dir="ltr">71 418 997</small></span></a>
        <a class="vb" href="#" data-wa="ask" data-where="visit">{WA}<span>{T("WhatsApp", "واتساب")}<small data-en="Questions, bookings, events" data-ar="أسئلة، حجوزات، مناسبات">Questions, bookings, events</small></span></a>
        <a class="vb" href="mailto:management@padelbaycourts.com">{MAIL}<span>{T("Email", "إيميل")}<small>management@padelbaycourts.com</small></span></a>
        <a class="vb" href="https://www.instagram.com/padelbaycourts/" target="_blank" rel="noopener">{IG}<span>Instagram<small>@padelbaycourts</small></span></a>
      </div>
    </div>
  </div>
</section>

<section class="blk final">
  <div class="wrap"><div class="fin rv">
    {T("Got your four? Grab the court.", "صرتو أربعة؟ احجزو الملعب.", "h2", "t2")}
    {T("Pick a day and time, send it on WhatsApp, and we confirm your slot.", "اختار اليوم والوقت، ابعتو عالواتساب، ومنأكّدلك الحجز.", "p")}
    <a class="btn cream shine" href="book.html" data-track="book_click" data-where="final">{CAL}{T("Book a court", "احجز ملعب")}</a>
  </div></div>
</section>
</main>
'''

BOOK = f'''
<main id="main" class="bookp">
<section class="ptop"><div class="wrap">
  {T("Book a court", "احجز ملعب", "h1", "t1")}
  {T("Choose your court, day and time. It opens WhatsApp with everything filled in, and we confirm your slot there.", "اختار الملعب، اليوم والوقت. بيفتح واتساب والرسالة جاهزة، ومنأكّدلك الحجز هونيك.", "p")}
</div></section>
<div class="wrap">
<form id="book" class="book" onsubmit="return false">
  <fieldset class="step rv"><legend>{T("Court", "الملعب")}</legend>
    <div class="cpick">
      <button type="button" class="cp" data-court="indoor"><img src="img/indoor.webp" alt="" width="355" height="298"><span>{T("Indoor", "داخلي")}<small data-en="Covered, any weather" data-ar="مسكّر، بكل الطقس">Covered, any weather</small></span></button>
      <button type="button" class="cp" data-court="outdoor"><img src="img/hero.webp" alt="" width="730" height="880"><span>{T("Outdoor", "خارجي")}<small data-en="Open air" data-ar="بالهوا">Open air</small></span></button>
      <button type="button" class="cp any" data-court="any"><span>{T("Either", "أي واحد")}<small data-en="Whichever is free" data-ar="يلّي فاضي">Whichever is free</small></span></button>
    </div>
  </fieldset>
  <fieldset class="step rv"><legend>{T("Day", "اليوم")}</legend><div class="days scroll" id="bdays"></div></fieldset>
  <fieldset class="step rv"><legend>{T("Time", "الوقت")}</legend><div id="btimes"></div></fieldset>
  <div class="two rv">
    <fieldset class="step"><legend>{T("Length", "المدّة")}</legend><div class="seg"><button type="button" data-len="60">{T("60 min", "٦٠ دقيقة")}</button><button type="button" data-len="90">{T("90 min", "٩٠ دقيقة")}</button><button type="button" data-len="120">{T("2 hours", "ساعتين")}</button></div></fieldset>
    <fieldset class="step"><legend>{T("Players", "اللاعبين")}</legend><div class="seg"><button type="button" data-players="2">2</button><button type="button" data-players="4">4</button></div></fieldset>
  </div>
  <fieldset class="step rv"><legend>{T("Your details", "معلوماتك")}</legend>
    <label class="fld"><span data-en="Your name" data-ar="اسمك">Your name</span><input id="bname" autocomplete="name" required></label>
    <label class="tgl"><input type="checkbox" id="brackets"><i></i>{T("I need rackets", "بدّي مضارب")}</label>
    <label class="fld"><span data-en="Note (optional)" data-ar="ملاحظة (اختياري)">Note (optional)</span><input id="bnote" data-ph-en="e.g. first time playing" data-ph-ar="مثلاً أوّل مرّة بلعب"></label>
  </fieldset>
</form>
</div>
<div class="bbar"><div class="wrap">
  <div class="bsum" id="bsum"></div>
  <button class="btn wa big" id="bsend" type="button" disabled>{WA}{T("Send booking on WhatsApp", "ابعت الحجز عالواتساب")}</button>
  <small class="bhint" id="bhint" data-en="Pick a time first" data-ar="اختار الوقت أوّل">Pick a time first</small>
</div></div>
</main>
'''

CAFE = f'''
<main id="main" class="cafep">
<section class="ptop cafe-top"><div class="wrap">
  <div class="ct-tx">
    {T("The café, by Sip", "الكافيه، من Sip", "h1", "t1")}
    {T("Order at the counter, or send your order now and pick it up after your match.", "اطلب عالكونتوار، أو ابعت طلبك هلّق وخدو بعد الماتش.", "p")}
  </div>
  <img class="ct-ph" src="img/espresso.webp" alt="Espresso at Sip, Padelbay" width="356" height="475">
</div></section>
<div class="mbar"><div class="wrap"><nav class="tabs" id="tabs"></nav></div></div>
<div class="wrap" id="menu"></div>
<div class="wrap"><p class="mnote" data-en="Prices in USD. Ask about today’s specialty beans and sweet treat at the counter." data-ar="الأسعار بالدولار. اسأل عالكونتوار عن حبوب اليوم المختصّة والحلو.">Prices in USD. Ask about today’s specialty beans and sweet treat at the counter.</p></div>
<button class="cbar" type="button" data-open-cart><span class="cb-n"><b data-count>0</b>{T("Your order", "طلبك")}</span><span data-total>$0</span></button>
<aside class="drawer" id="drawer" aria-hidden="true" aria-label="Your order">
  <div class="dscrim" data-close></div>
  <div class="dpanel">
    <div class="dh">{T("Your order", "طلبك", "h2")}<button type="button" class="x" data-close aria-label="Close">×</button></div>
    <div id="dlines"></div>
    <div class="dtot"><span data-en="Total" data-ar="المجموع">Total</span><b data-dtotal>$0</b></div>
    <span class="flab" data-en="When will you pick it up?" data-ar="إيمتى بتاخدو؟">When will you pick it up?</span>
    <div class="seg"><button type="button" class="on" data-when>{T("Now", "هلّق")}</button><button type="button" data-when>{T("After my match", "بعد الماتش")}</button></div>
    <label class="fld"><span data-en="Your name" data-ar="اسمك">Your name</span><input id="dname" autocomplete="name"></label>
    <label class="fld"><span data-en="Note (optional)" data-ar="ملاحظة (اختياري)">Note (optional)</span><input id="dnote" data-ph-en="e.g. oat milk in the latte" data-ph-ar="مثلاً حليب أوتلي باللاتيه"></label>
    <button class="btn wa big" id="dsend" type="button">{WA}{T("Send order on WhatsApp", "ابعت الطلب عالواتساب")}</button>
    <small class="muted c" data-en="Pay at the café when you pick it up." data-ar="بتدفع بالكافيه وقت تاخد الطلب.">Pay at the café when you pick it up.</small>
  </div>
</aside>
</main>
'''

TABLE = f'''
<main id="main" class="cafep tablep">
<section class="ptop"><div class="wrap">{T("Sip at Padelbay", "Sip بـ Padelbay", "h1", "t1")}{T("Order at the counter. Prices in USD.", "اطلب عالكونتوار. الأسعار بالدولار.", "p")}</div></section>
<div class="mbar"><div class="wrap"><nav class="tabs" id="tabs"></nav></div></div>
<div class="wrap" id="menu" data-view></div>
<div class="wrap tfoot"><img src="img/logo-sm.png" alt="Padelbay" width="281" height="83" loading="lazy"></div>
</main>
'''

def data_js():
    cats = [{"id": "courts", "en": "Courts", "ar": "الملاعب"}, {"id": "coaching", "en": "Lessons", "ar": "دروس"}] + sipmenu.cats()
    courts = [
        {"id": "court-indoor", "cat": "courts", "name": {"en": "Indoor court", "ar": "ملعب داخلي"}, "desc": {"en": "Covered and lit, any weather.", "ar": "مسكّر ومضوّى، بكل الطقس."},
         "opts": [{"en": "60 min", "ar": "٦٠ دقيقة", "price": None}, {"en": "90 min", "ar": "٩٠ دقيقة", "price": None}, {"en": "120 min", "ar": "ساعتين", "price": None}]},
        {"id": "court-outdoor", "cat": "courts", "name": {"en": "Outdoor court", "ar": "ملعب خارجي"}, "desc": {"en": "Open air.", "ar": "بالهوا."},
         "opts": [{"en": "60 min", "ar": "٦٠ دقيقة", "price": None}, {"en": "90 min", "ar": "٩٠ دقيقة", "price": None}, {"en": "120 min", "ar": "ساعتين", "price": None}]},
        {"id": "lesson-private", "cat": "coaching", "name": {"en": "Private lesson", "ar": "درس خاص"}, "desc": {"en": "One-on-one with our coach.", "ar": "مع المدرّب لوحدك."}, "price": None},
    ]
    D = {"cats": cats, "menu": courts + sipmenu.MENU, "offers": [],
         "info": {"wa": "96171418997", "phone": "71 418 997", "insta": "padelbaycourts",
                  "announce": {"on": False, "en": "", "ar": ""}, "closed": {"on": False, "en": "", "ar": ""}, "delivery": {"en": "", "ar": ""},
                  "branches": [{"id": "padelbay", "name": {"en": "Padelbay", "ar": "Padelbay"}, "open": None, "close": None}]}}
    js = ('/* Padelbay data. Same format the admin panel saves, so the owner edits it all from /admin.\n'
          '   Court prices are empty until the owner adds them in /admin (Courts category). Café menu = Sip menu, prices in USD. */\n'
          'window.D = ' + json.dumps(D, ensure_ascii=False, indent=1) + ';\n')
    open(os.path.join(R, 'js', 'data.js'), 'w').write(js)

data_js()
TITLE = 'Padelbay · Indoor & outdoor padel courts in Ramlet el Baida, Beirut'
DESC = 'Book an indoor or outdoor padel court at Padelbay, Farid Trad street, Ramlet el Baida. Lessons with our coach, a padel shop and specialty coffee by Sip. Book on WhatsApp.'
page('index.html', TITLE, DESC, INDEX)
page('book.html', 'Book a court · Padelbay Beirut', 'Pick an indoor or outdoor court, day and time at Padelbay, Ramlet el Baida, and send your booking on WhatsApp.', BOOK, fab=False)
page('cafe.html', 'Café menu by Sip · Padelbay', 'The Sip café menu at Padelbay with prices: specialty coffee, cold brew, smoothies, open toasts, bowls and sandwiches. Order ahead on WhatsApp.', CAFE, fab=False)
page('inhousemenu.html', 'Menu · Sip at Padelbay', 'Sip café menu at Padelbay.', TABLE, plain=True, fab=False, foot=False)
print('built')
