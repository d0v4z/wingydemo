#!/usr/bin/env python3
"""Assemble the static pages from shared parts. Run: python3 tools/build.py"""
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'https://wingydemo.vercel.app'

def head(title, desc, path):
    return f'''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#FFF3E3">
<link rel="canonical" href="{URL}/{path}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{URL}/{path}">
<meta property="og:image" content="{URL}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,500;0,600;0,700;0,800;0,900;1,800;1,900&family=Alexandria:wght@400;500;600;700;800;900&display=swap">
<link rel="stylesheet" href="css/site.css">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Restaurant","name":"Wingy","servesCuisine":"Chicken wings, Shrimp, Fries","telephone":"+9613859954","address":{{"@type":"PostalAddress","streetAddress":"Tariq El Jdideh","addressLocality":"Beirut","addressCountry":"LB"}},"priceRange":"$","sameAs":["https://www.instagram.com/wingy.lb/"]}}</script>
<!-- Analytics: paste the Microsoft Clarity snippet here (free) to see heatmaps + recordings. Button clicks are already sent as events. -->
</head>'''

HEADER = '''
<header class="hd">
  <a class="logo" href="index.html" aria-label="Wingy home"><img src="img/logo.png" alt="Wingy" width="40" height="40"><span>Wingy</span></a>
  <nav><a href="menu.html" data-t="nav_menu">Menu</a><a href="index.html#visit" data-t="nav_visit">Find us</a></nav>
  <button class="lang" data-t="lang">عربي</button>
  <a class="cartb" href="order.html"><span data-t="nav_order">Order</span><b data-count>0</b></a>
</header>'''

FOOTER = '''
<footer class="foot">
  <div class="wrap">
    <div class="fgrid">
      <div><div class="fl"><img src="img/logo.png" alt="" loading="lazy">Wingy</div><p data-t="foot_t"></p></div>
      <div><h4 data-t="nav_menu">Menu</h4><a href="menu.html#wings" data-t="c_wings">Wings</a><a href="menu.html#shrimp" data-t="c_shrimp">Shrimp</a><a href="menu.html#fries" data-t="c_fries">Fries</a></div>
      <div><h4 data-t="visit_k">Find us</h4><a data-map href="#">Tariq el Jdideh, Beirut</a><a data-tel href="#" dir="ltr">03 859 954</a><a data-wa href="#" data-where="footer">WhatsApp</a></div>
      <div><h4 data-t="follow">Follow</h4><a data-ig href="#">Instagram · @wingy.lb</a><a href="order.html" data-t="foot_order"></a><a href="table.html" data-t="foot_table"></a></div>
    </div>
    <div class="fbot"><span dir="ltr">© 2026 Wingy · Beirut</span><span data-t="made"></span></div>
  </div>
</footer>
<div class="fab"><a class="cp" href="order.html"><span data-t="cart"></span><b data-count>0</b></a><a class="wa" data-wa href="#" data-where="fab" aria-label="WhatsApp" data-i="wa"></a></div>'''

SCRIPTS = '\n<script src="js/data.js"></script>\n<script src="js/app.js"></script>\n'

def page(name, title, desc, body, extra='', header=HEADER, footer=FOOTER, bodycls=''):
    html = head(title, desc, '' if name == 'index.html' else name) + f'\n<body class="{bodycls}">' + header + body + footer + SCRIPTS + extra + '</body>\n</html>\n'
    open(os.path.join(R, name), 'w').write(html)

INDEX = '''
<main>
<section class="hero" id="top">
  <div class="hc">
    <span class="pill" data-i="pin"><span data-t="eyebrow"></span></span>
    <h1 class="h1"><span data-t="h1a">Wings.</span><span class="r" data-t="h1b">Shrimp.</span><span class="o" data-t="h1c">Fries.</span></h1>
    <p class="lead" data-t="lead"></p>
    <div class="ctas"><a class="btn btn-wa" href="#" data-wa="wa_o" data-where="hero" data-i="wa"><span data-t="order_now"></span></a><a class="btn btn-o" href="menu.html" data-t="see_menu"></a></div>
    <ul class="facts"><li><b>39K</b><span data-t="f1"></span></li><li><b dir="ltr">03 859 954</b><span data-t="f2b"></span></li></ul>
  </div>
  <div class="badge" aria-hidden="true">
    <svg class="ring" viewBox="0 0 400 400"><defs><path id="c" d="M200,200 m-176,0 a176,176 0 1,1 352,0 a176,176 0 1,1 -352,0"/></defs><text textLength="1100" lengthAdjust="spacing"><textPath href="#c" textLength="1100" lengthAdjust="spacing">Wingy · wings · shrimp · fries · Wingy · wings · shrimp · fries ·</textPath></text></svg>
    <div class="disc"></div>
    <img src="img/logo.png" alt="">
    <span class="stk">Tariq el Jdideh</span>
  </div>
</section>

<div class="tick" aria-hidden="true"><div>
  <span data-t="tk1">Fried</span><i>✦</i><span data-t="tk2">Saucy</span><i>✦</i><span data-t="tk3">Crispy</span><i>✦</i><span data-t="tk4">Made to order</span><i>✦</i><span data-t="tk1">Fried</span><i>✦</i><span data-t="tk2">Saucy</span><i>✦</i><span data-t="tk3">Crispy</span><i>✦</i><span data-t="tk4">Made to order</span><i>✦</i>
  <span data-t="tk1">Fried</span><i>✦</i><span data-t="tk2">Saucy</span><i>✦</i><span data-t="tk3">Crispy</span><i>✦</i><span data-t="tk4">Made to order</span><i>✦</i><span data-t="tk1">Fried</span><i>✦</i><span data-t="tk2">Saucy</span><i>✦</i><span data-t="tk3">Crispy</span><i>✦</i><span data-t="tk4">Made to order</span><i>✦</i>
</div></div>

<section class="blk" id="menu">
  <div class="wrap">
    <div class="sh" data-r><div><div class="k" data-t="menu_k"></div><h2 class="t2" data-t="menu_t"></h2></div><a class="more" href="menu.html" data-t="see_menu"></a></div>
    <div class="best" id="sig"></div>
  </div>
</section>

<section class="blk tight">
  <div class="wrap">
    <div class="proof" data-r>
      <img src="img/logo.png" alt="" loading="lazy">
      <div><h2 data-t="proof_t"></h2><p data-t="proof_p"></p></div>
      <a class="btn btn-o" data-ig href="#" data-t="follow_ig"></a>
    </div>
  </div>
</section>

<section class="blk tight" id="visit">
  <div class="wrap">
    <div class="visit" data-r>
      <div class="pl"><div><h2 class="t2" data-t="band"></h2><p data-t="info"></p></div><a class="btn btn-wa" href="#" data-wa="wa_o" data-where="visit_cta" data-i="wa"><span data-t="order_now"></span></a></div>
      <div class="side">
        <a class="vbtn" href="#" data-map><i data-i="pin"></i><span><span data-t="directions"></span><small data-t="eyebrow"></small></span></a>
        <a class="vbtn" href="#" data-tel><i data-i="phone"></i><span><span data-t="call"></span><small dir="ltr">03 859 954</small></span></a>
        <a class="vbtn" href="#" data-wa="wa_q" data-where="visit"><i data-i="wa"></i><span><span data-t="ask"></span><small dir="ltr">WhatsApp</small></span></a>
      </div>
    </div>
  </div>
</section>
</main>'''

MENU = '''
<main>
<section class="ptop"><div class="wrap"><h1 class="t2" data-t="menu_full_t"></h1><p data-t="menu_p"></p><input class="srch" id="q" type="search" data-tp="search" aria-label="Search" style="margin-top:22px"></div></section>
<div class="mbar"><div class="wrap"><nav class="tabs" id="tabs"></nav></div></div>
<div class="wrap" id="mlist"></div>
<div class="wrap" style="padding-bottom:90px"><div class="note"><span data-t="drinks"></span><a class="btn btn-wa" href="#" data-wa="wa_q" data-where="menu_drinks" data-i="wa"><span data-t="whatsapp"></span></a></div></div>
</main>'''

ORDER = '''
<main>
<section class="ptop"><div class="wrap"><h1 class="t2" data-t="ord_t"></h1><p data-t="ord_p"></p></div></section>
<div class="wrap olay">
  <div class="box" id="lines"></div>
  <form class="box" id="of" novalidate>
    <label class="fld"><span data-t="f_name"></span><input name="name" autocomplete="name" required></label>
    <label class="fld"><span data-t="f_phone"></span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
    <span class="fld"><span data-t="f_type"></span></span>
    <div class="seg"><button type="button" data-type="pickup" class="on" data-t="pickup"></button><button type="button" data-type="delivery" data-t="delivery"></button></div>
    <div id="dfields" hidden>
      <label class="fld"><span data-t="f_area"></span><input name="area" autocomplete="address-level2"></label>
      <label class="fld"><span data-t="f_addr"></span><input name="addr" autocomplete="street-address"></label>
      <p class="small" data-t="del_note"></p>
    </div>
    <label class="fld"><span data-t="f_notes"></span><textarea name="notes"></textarea></label>
    <div class="tot"><span data-t="total"></span><span data-total>$0</span></div>
    <p class="err" id="err" role="alert"></p>
    <button class="btn btn-wa" style="width:100%" data-i="wa"><span data-t="send"></span></button>
    <p class="small" data-t="pay_note"></p>
  </form>
</div>
</main>'''

TABLE_HEADER = '''
<header class="hd"><a class="logo" href="table.html" aria-label="Wingy"><img src="img/logo.png" alt="Wingy" width="40" height="40"><span>Wingy</span></a><button class="lang" data-t="lang">عربي</button></header>'''
TABLE = '''
<main class="tm">
<section class="ptop"><div class="wrap"><h1 class="t2" data-t="table_t"></h1><p data-t="table_p"></p></div></section>
<div class="mbar"><div class="wrap"><nav class="tabs" id="tabs"></nav></div></div>
<div class="wrap" id="mlist" data-view="1" style="padding-bottom:80px"></div>
</main>'''

TITLE = "Wingy · Wings, shrimp & fries in Tariq el Jdideh, Beirut"
DESC = "Wings, fried wings, shrimp and fries made to order in Tariq el Jdideh, Beirut. Order on WhatsApp: 03 859 954."
page('index.html', TITLE, DESC, INDEX, '<script src="js/home.js"></script>\n', bodycls='at-top')
page('menu.html', "Menu · Wingy Beirut", "Wingy menu: wings, fried wings, shrimp and fries. Order on WhatsApp.", MENU, '<script src="js/menu.js"></script>\n')
page('order.html', "Your order · Wingy", "Send your Wingy order on WhatsApp. Pick up in Tariq el Jdideh or ask for delivery.", ORDER, '<script src="js/order.js"></script>\n', bodycls='pg-order')
page('table.html', "Menu · Wingy", "Wingy table menu.", TABLE, '<script src="js/menu.js"></script>\n', header=TABLE_HEADER, footer='')
print('built')
