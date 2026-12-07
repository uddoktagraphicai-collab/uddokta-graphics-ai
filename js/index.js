(function () {
  try {
    var sp = new URLSearchParams(window.location.search || '');
    var us = sp.get('utm_source') || '', uc = sp.get('utm_campaign') || '', uct = sp.get('utm_content') || '', fbc = sp.get('fbclid') || '';
    if ((us || uc || uct || fbc) && !localStorage.getItem('ug_utm')) {
      localStorage.setItem('ug_utm', JSON.stringify({ utm_source: us, utm_campaign: uc, utm_content: uct, fbclid: fbc }));
    }
  } catch (e) {}
  var U = 'https://jfrpvijkfcsfewtljnah.supabase.co/functions/v1/api';
  var anonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmcnB2aWprZmNzZmV3dGxqbmFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3MjIwODcsImV4cCI6MjExMDI5ODA4N30.p3KtKt4ml0Xn2gSlx_yzF4EKzIBwq_QxHt0VvVqKd5U';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ok(u) {
    return typeof u === 'string' && /^(\/|https?:\/\/|mailto:|tel:|app\.html|#)/i.test(u.trim());
  }
  var isLocalHost = /^(localhost|127\.0\.0\.1)$/i.test(location.hostname || '');
  function localLink(u) {
    var s = String(u || '').trim();
    if (isLocalHost) {
      s = s.replace(/^https?:\/\/(www\.)?ecomdesignsolution\.com(\/|$)/i, '/');
    }
    return s;
  }
  function okImg(u) {
    return typeof u === 'string' && /^(\/|https?:\/\/|images\/|samples\/|logos\/)/i.test(u.trim());
  }
  var WEBP_MAP = {
    'images/logo-wordmark.png': 'images/logo-wordmark.webp',
    'images/WhatsApp_Image_2026-10-29_at_2_40_20_PM.jpg': 'images/WhatsApp_Image_2026-10-29_at_2_40_20_PM.webp',
    'images/699479716_953024277650243_4535624584844698246_n_51qr7.jpg': 'images/699479716_953024277650243_4535624584844698246_n_51qr7.webp',
    'images/WhatsApp_Image_2026-10-29_at_2_40_21_PM.jpg': 'images/WhatsApp_Image_2026-10-29_at_2_40_21_PM.webp',
    'images/compare-honey-chatgpt.jpg': 'images/compare-honey-chatgpt.webp',
    'images/compare-honey-system.jpg': 'images/compare-honey-system.webp',
    'images/compare-meril-chatgpt.jpg': 'images/compare-meril-chatgpt.webp',
    'images/compare-meril-system.jpg': 'images/compare-meril-system.webp',
    'images/howto-thumb.jpg': 'images/howto-thumb.webp',
    'images/699479716_953024277650243_4535624584844698246_n_3xd0b.jpg': 'images/699479716_953024277650243_4535624584844698246_n_3xd0b.webp',
    'images/WhatsApp_Image_2026-10-29_at_2_40_20_PM-2.jpg': 'images/WhatsApp_Image_2026-10-29_at_2_40_20_PM-2.webp',
    'images/WhatsApp_Image_2026-10-29_at_2_40_22_PM.jpg': 'images/WhatsApp_Image_2026-10-29_at_2_40_22_PM.webp',
    'images/Sundarban-Honey-web.jpg': 'images/Sundarban-Honey-web.webp',
    'images/Moringa-Powder-Supermarket-web.jpg': 'images/Moringa-Powder-Supermarket-web.webp',
    'images/Natural-Beetroot-Freshness-Ad.jpg': 'images/Natural-Beetroot-Freshness-Ad.webp',
    'images/Premium_Ghee_Splash_Product_Ad.jpg': 'images/Premium_Ghee_Splash_Product_Ad.webp',
    'images/pay-light-mobile.png': 'images/pay-light-mobile.webp'
  };
  function toWebpImg(u) {
    var s = String(u || '').trim().replace(/^\//, '');
    return WEBP_MAP[s] || String(u || '').trim();
  }
  function extractYtId(val) {
    var s = String(val || '').trim();
    if (!s) return '';
    if (/^[A-Za-z0-9_-]{8,15}$/.test(s)) return s;
    var m = s.match(/(?:shorts\/|embed\/|v=|youtu\.be\/)([A-Za-z0-9_-]{8,15})/);
    return m ? m[1] : s;
  }

  var PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var CHECK_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12l5 5 9-10"/></svg>';

  var _heroVideoId = '9reRzmlS6Tw';
  var _howtoVideoId = '9wIIBjkVdpo';

  var DEFAULT_REVIEWS = [
    { id: '9wIIBjkVdpo', name: 'ডেমো কাস্টমার ১', biz: 'ডেমো ভিডিও · পরে আসল ভিডিও বসবে' },
    { id: '9wIIBjkVdpo', name: 'ডেমো কাস্টমার ২', biz: 'ডেমো ভিডিও · পরে আসল ভিডিও বসবে' },
    { id: '9wIIBjkVdpo', name: 'ডেমো কাস্টমার ৩', biz: 'ডেমো ভিডিও · পরে আসল ভিডিও বসবে' },
    { id: '9wIIBjkVdpo', name: 'ডেমো কাস্টমার ৪', biz: 'ডেমো ভিডিও · পরে আসল ভিডিও বসবে' },
    { id: '9wIIBjkVdpo', name: 'ডেমো কাস্টমার ৫', biz: 'ডেমো ভিডিও · পরে আসল ভিডিও বসবে' }
  ];

  // --- Compare Cards Pop Animation ---
  function initComparePop() {
    var cards = document.querySelectorAll('.cmp2');
    if (!cards.length) return;
    if (!('IntersectionObserver' in window)) {
      cards.forEach(function (x) { x.classList.add('pop'); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('pop');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.25 });
    cards.forEach(function (x) { io.observe(x); });
  }

  // --- Review Shorts Strip ---
  function renderReviews(items) {
    var strip = document.getElementById('rvStrip');
    if (!strip) return;
    var srcList = Array.isArray(items) && items.length ? items : DEFAULT_REVIEWS;
    var filled = srcList.filter(function (v) { return v && extractYtId(v.id); });
    var list = filled.length ? filled : srcList;
    strip.style.setProperty('--rv-n', list.length);
    strip.innerHTML = '';
    list.forEach(function (v) {
      var vid = extractYtId(v.id);
      var fig = document.createElement('figure');
      fig.className = 'rv';
      var fr = document.createElement('div');
      fr.className = 'rv-frame';
      if (vid) {
        fr.innerHTML = '<button class="rv-play" type="button" data-rvid="' + esc(vid) + '" aria-label="' + esc(v.name || '') + '-এর ভিডিও চালু করুন">'
          + '<img loading="lazy" decoding="async" width="230" height="409" src="https://i.ytimg.com/vi/' + esc(vid) + '/oar2.jpg" alt="' + esc(v.name || '') + '-এর রিভিউ ভিডিও">'
          + '<span class="pbtn">' + PLAY_SVG + '</span></button>'
          + '<div class="rv-cap"><b>' + esc(v.name || '') + '</b><span>' + esc(v.biz || '') + '</span></div>';
      } else {
        fr.innerHTML = '<div class="rv-empty"><i>' + PLAY_SVG + '</i>ভিডিও যোগ হবে</div>';
      }
      fig.appendChild(fr);
      strip.appendChild(fig);
    });
    initLpImgSkeletons(strip);
    bindRvNav(strip);
  }

  function bindRvNav(strip) {
    var stage = strip && strip.closest ? strip.closest('.rv-stage') : null;
    if (!stage) return;
    var prev = stage.querySelector('.rv-nav.prev');
    var next = stage.querySelector('.rv-nav.next');
    var dotsBox = document.getElementById('rvDots');
    var cards = strip.querySelectorAll('.rv:not(.rv-sk)');

    var rvGlideId = 0;
    function smoothSlideTo(targetLeft) {
      if (rvGlideId) cancelAnimationFrame(rvGlideId);
      var maxLeft = Math.max(0, strip.scrollWidth - strip.clientWidth);
      var dest = Math.max(0, Math.min(maxLeft, targetLeft));
      var start = strip.scrollLeft;
      var diff = dest - start;
      if (Math.abs(diff) < 2) return;
      strip.classList.add('is-gliding');
      var t0 = performance.now();
      var dur = 420;
      function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        strip.scrollLeft = start + diff * ease;
        if (p < 1) {
          rvGlideId = requestAnimationFrame(step);
        } else {
          strip.classList.remove('is-gliding');
          rvGlideId = 0;
          sync();
        }
      }
      rvGlideId = requestAnimationFrame(step);
    }

    if (dotsBox) {
      dotsBox.innerHTML = '';
      if (cards.length > 1) {
        for (var i = 0; i < cards.length; i++) {
          (function (idx) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'rv-dot' + (idx === 0 ? ' on' : '');
            b.setAttribute('aria-label', 'রিভিউ ' + (idx + 1));
            b.addEventListener('click', function () {
              var c = cards[idx];
              if (c) smoothSlideTo(c.offsetLeft - Math.max(0, (strip.clientWidth - c.offsetWidth) / 2));
            });
            dotsBox.appendChild(b);
          })(i);
        }
      }
    }

    var sync = function () {
      var canScroll = strip.scrollWidth > strip.clientWidth + 6;
      strip.classList.toggle('is-centered', !canScroll);
      strip.classList.toggle('has-slider', canScroll);
      if (prev) {
        prev.hidden = !canScroll;
        prev.disabled = strip.scrollLeft <= 6;
      }
      if (next) {
        next.hidden = !canScroll;
        next.disabled = (strip.scrollLeft + strip.clientWidth) >= (strip.scrollWidth - 6);
      }
      var best = 0;
      if (cards.length) {
        var center = strip.scrollLeft + strip.clientWidth / 2;
        var bestDist = Infinity;
        for (var j = 0; j < cards.length; j++) {
          var cardCenter = cards[j].offsetLeft + cards[j].offsetWidth / 2;
          var d = Math.abs(cardCenter - center);
          if (d < bestDist) { bestDist = d; best = j; }
        }
        for (var a = 0; a < cards.length; a++) cards[a].classList.toggle('is-active', !canScroll || a === best);
      }
      if (dotsBox) {
        dotsBox.style.display = canScroll ? 'flex' : 'none';
        var dots = dotsBox.querySelectorAll('.rv-dot');
        for (var k = 0; k < dots.length; k++) dots[k].classList.toggle('on', k === best);
      }
    };

    if (!strip.dataset.rvNavBound) {
      strip.dataset.rvNavBound = '1';
      strip.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
      if (prev) prev.addEventListener('click', function () {
        var c0 = strip.querySelector('.rv:not(.rv-sk)');
        var step = c0 ? c0.offsetWidth + 16 : 240;
        smoothSlideTo(strip.scrollLeft - step);
      });
      if (next) next.addEventListener('click', function () {
        var c0 = strip.querySelector('.rv:not(.rv-sk)');
        var step = c0 ? c0.offsetWidth + 16 : 240;
        smoothSlideTo(strip.scrollLeft + step);
      });
      var dragDown = false, dragMoved = false, startX = 0, startLeft = 0;
      strip.addEventListener('mousedown', function (e) {
        if (e.button !== 0 || !strip.classList.contains('has-slider')) return;
        dragDown = true; dragMoved = false; startX = e.pageX; startLeft = strip.scrollLeft;
        strip.classList.add('is-dragging');
      });
      window.addEventListener('mousemove', function (e) {
        if (!dragDown) return;
        var dx = e.pageX - startX;
        if (Math.abs(dx) > 5) dragMoved = true;
        if (dragMoved) strip.scrollLeft = startLeft - dx;
      });
      window.addEventListener('mouseup', function () {
        if (!dragDown) return;
        dragDown = false;
        strip.classList.remove('is-dragging');
        if (dragMoved) setTimeout(function () { dragMoved = false; }, 40);
      });
      strip.addEventListener('click', function (e) {
        if (dragMoved) { e.preventDefault(); e.stopPropagation(); }
      }, true);
    }
    requestAnimationFrame(sync);
  }

  function setBtn(el, txt, targetEl) {
    if (!el || txt == null) return;
    var s = String(txt).trim();
    if (!s) {
      el.style.display = 'none';
    } else {
      el.style.display = '';
      (targetEl || el).textContent = s;
    }
  }

  var DEFAULT_OVERVIEW_SHOTS = [
    { img: 'images/app-overview-1.jpg', alt: 'অ্যাপের হোম স্ক্রিন ও ক্যাটাগরি' },
    { img: 'images/app-overview-2.jpg', alt: 'স্টাইল বাছাইয়ের স্ক্রিন' },
    { img: 'images/app-overview-3.jpg', alt: '২-লাইনের সহজ ফর্ম' },
    { img: 'images/app-overview-4.jpg', alt: 'রেডি কমান্ড ও ChatGPT কপি স্ক্রিন' }
  ];

  function renderOverview(o, visible) {
    var sec = document.getElementById('overview');
    if (!sec) return;
    if (!visible) { sec.hidden = true; return; }
    o = (o && typeof o === 'object') ? o : {};
    var shots = (Array.isArray(o.shots) ? o.shots : []).filter(function (it) { return it && okImg(it.img); });
    if (!shots.length) shots = DEFAULT_OVERVIEW_SHOTS;
    var q = function (sel) { return sec.querySelector(sel); };
    if (q('.ov-tpre') && o.title_pre != null) q('.ov-tpre').textContent = o.title_pre;
    if (q('.sec-title .hl') && o.title_hl != null) q('.sec-title .hl').textContent = o.title_hl;
    if (q('.ov-name') && o.app_name) q('.ov-name').textContent = o.app_name;
    if (q('.ov-dev') && o.app_sub != null) q('.ov-dev').textContent = o.app_sub;
    if (q('.ov-icon') && o.icon && okImg(o.icon)) q('.ov-icon').src = toWebpImg(o.icon);
    if (q('.ov-desc') && o.desc != null) q('.ov-desc').textContent = o.desc;
    var tags = String(o.tags || '').split(/[,\n]+/).map(function (t) { return t.trim(); }).filter(Boolean);
    if (q('.ov-tags')) q('.ov-tags').innerHTML = tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    var box = document.getElementById('ovShots');
    if (box) {
      box.innerHTML = shots.map(function (it, i) {
        var src = toWebpImg(it.img);
        return '<button type="button" class="ov-shot" data-zoom="' + esc(src) + '" aria-label="স্ক্রিনশট ' + (i + 1) + ' বড় করে দেখুন"><img loading="lazy" decoding="async" src="' + esc(src) + '" alt="' + esc(it.alt || ('অ্যাপের স্ক্রিনশট ' + (i + 1))) + '" width="360" height="720"></button>';
      }).join('');
      bindOvNav(box);
    }
    var btn = q('.ov-btn');
    if (btn) {
      setBtn(btn, o.btn_text != null ? o.btn_text : 'ফ্রি ঘুরে দেখুন');
      if (o.btn_link && ok(o.btn_link)) btn.setAttribute('href', localLink(o.btn_link));
    }
    sec.hidden = false;
  }

  function bindOvNav(box) {
    var stage = box.closest('.ov-stage');
    if (!stage) return;
    var prev = stage.querySelector('.ov-nav.prev');
    var next = stage.querySelector('.ov-nav.next');
    var sync = function () {
      if (prev) prev.hidden = box.scrollLeft <= 6;
      if (next) next.hidden = (box.scrollLeft + box.clientWidth) >= (box.scrollWidth - 6);
    };
    if (!box.dataset.navBound) {
      box.dataset.navBound = '1';
      box.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
      if (prev) prev.addEventListener('click', function () { box.scrollBy({ left: -Math.max(240, box.clientWidth * 0.75), behavior: 'smooth' }); });
      if (next) next.addEventListener('click', function () { box.scrollBy({ left: Math.max(240, box.clientWidth * 0.75), behavior: 'smooth' }); });
    }
    requestAnimationFrame(sync);
  }

  // যেকোনো "মেম্বারশিপ নিন" বাটন সরাসরি পেমেন্ট পপ-আপে (/app/checkout) নিয়ে যাবে
  function fixCtaLinks() {
    var list = document.querySelectorAll('a.hb-main, a.btn-main, a.buy, a.top-cta, #mobStickyCta a.mob-main');
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a.classList.contains('ov-btn')) continue;
      var h = (a.getAttribute('href') || '').trim();
      if (h === '#price' || h === '#' || h === '') a.setAttribute('href', '/app/checkout');
    }
  }

  // --- Apply Dynamic Landing Config ---
  function applyLandingConfig(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    // Ignore legacy landing config format
    if ((cfg.pains || cfg.steps) && !cfg.compare && !cfg.features && !cfg.header) return;

    // 1. Visibility Toggles
    if (cfg.visibility) {
      var v = cfg.visibility;
      var secMap = {
        hero: document.getElementById('hero'),
        notice: document.getElementById('noticeWrap'),
        compare: document.getElementById('compare'),
        features: document.getElementById('features'),
        howto: document.getElementById('howto'),
        gallery: document.getElementById('gallery'),
        reviews: document.getElementById('reviews'),
        pricing: document.getElementById('price'),
        faqs: document.getElementById('faq'),
        footer: document.getElementById('footer')
      };
      for (var k in secMap) {
        if (secMap[k]) {
          secMap[k].style.display = (v[k] === false) ? 'none' : '';
        }
      }
      var mobBtns = document.getElementById('heroMobBtns');
      if (mobBtns) mobBtns.style.display = (v.hero === false) ? 'none' : '';
    }

    // 2. Header & Brand
    if (cfg.header) {
      var hd = cfg.header;
      var logoImg = document.querySelector('header.top .brand-logo');
      if (logoImg) {
        if (hd.logo && okImg(hd.logo)) logoImg.src = toWebpImg(hd.logo);
        if (hd.logo_alt) logoImg.alt = hd.logo_alt;
      }
      if (hd.favicon && okImg(hd.favicon)) {
        var fav = document.querySelector('link[rel="icon"]');
        if (fav) fav.href = hd.favicon;
      }
      var loginBtn = document.querySelector('header.top .login');
      if (loginBtn) {
        setBtn(loginBtn, hd.login_text);
        if (hd.login_url && ok(hd.login_url)) loginBtn.setAttribute('href', localLink(hd.login_url));
      }
      var topTry = document.querySelector('header.top .top-try');
      if (topTry) {
        if (hd.try_text !== undefined) setBtn(topTry, hd.try_text);
        if (hd.try_url && ok(hd.try_url)) topTry.setAttribute('href', localLink(hd.try_url));
      }
      var mobStickyTry = document.querySelector('#mobStickyCta .mob-try');
      if (mobStickyTry) {
        if (hd.try_text !== undefined) setBtn(mobStickyTry, hd.try_text);
        if (hd.try_url && ok(hd.try_url)) mobStickyTry.setAttribute('href', localLink(hd.try_url));
      }
    }

    // 3. Hero Section
    if (cfg.hero) {
      var h = cfg.hero;
      var hPre = document.querySelector('#hero .h-pre');
      if (hPre && h.title_pre != null) hPre.textContent = h.title_pre;
      var hHl = document.querySelector('#hero h1 .hl');
      if (hHl && h.title_hl != null) hHl.textContent = h.title_hl;
      var hMid = document.querySelector('#hero .l2 .mid');
      if (hMid && h.sub_line != null) hMid.textContent = h.sub_line;
      var hTag = document.querySelector('#hero .l2 .tag');
      if (hTag && h.tag != null) hTag.textContent = h.tag;

      var hbMain = document.querySelector('#hero .hb-main');
      if (hbMain) {
        setBtn(hbMain, h.btn_text, hbMain.querySelector('.hb-main-txt'));
        if (h.btn_link && ok(h.btn_link)) hbMain.setAttribute('href', localLink(h.btn_link));
      }
      var mobMain = document.querySelector('#heroMobBtns .btn-main');
      if (mobMain) {
        setBtn(mobMain, h.btn_text);
        if (h.btn_link && ok(h.btn_link)) mobMain.setAttribute('href', localLink(h.btn_link));
      }
      var hbPlay = document.querySelector('#hero .hb-play');
      var vTop = document.querySelector('#hero .hb-vtop');
      var vBold = document.querySelector('#hero .hb-vbold');
      if (hbPlay && (h.video_btn_top != null || h.video_btn_bold != null)) {
        var vt = String(h.video_btn_top || '').trim();
        var vb = String(h.video_btn_bold || '').trim();
        if (!vt && !vb) {
          hbPlay.style.display = 'none';
        } else {
          hbPlay.style.display = '';
          if (vTop && h.video_btn_top != null) vTop.textContent = h.video_btn_top;
          if (vBold && h.video_btn_bold != null) vBold.textContent = h.video_btn_bold;
        }
      }
      var mobSoft = document.querySelector('#heroMobBtns .btn-soft');
      setBtn(mobSoft, h.video_mob_text, document.querySelector('#heroMobBtns .bm-vtxt'));
      var hbTry = document.querySelector('#hero .hb-try');
      if (hbTry) {
        if (h.try_text !== undefined) setBtn(hbTry, h.try_text);
        if (h.try_url && ok(h.try_url)) hbTry.setAttribute('href', localLink(h.try_url));
      }
      var mobTry = document.querySelector('#heroMobBtns .btn-try');
      if (mobTry) {
        if (h.try_text !== undefined) setBtn(mobTry, h.try_text);
        if (h.try_url && ok(h.try_url)) mobTry.setAttribute('href', localLink(h.try_url));
      }
      var hTrust = document.querySelector('#hero .hero-trust');
      if (hTrust && h.trust_text !== undefined) {
        setBtn(hTrust, h.trust_text);
      }

      if (h.video_id) {
        var vid = extractYtId(h.video_id);
        if (vid) _heroVideoId = vid;
      }

      var fanL = document.querySelector('#hero .fan .l');
      if (fanL && h.img_left && okImg(h.img_left)) fanL.src = toWebpImg(h.img_left);
      var fanR = document.querySelector('#hero .fan .r');
      if (fanR && h.img_right && okImg(h.img_right)) fanR.src = toWebpImg(h.img_right);
      var fanC = document.querySelector('#hero .fan .c');
      if (fanC && h.img_center && okImg(h.img_center)) fanC.src = toWebpImg(h.img_center);
    }

    // 4. Notice Box
    if (cfg.notice) {
      var nt = document.querySelector('#noticeWrap .note-t');
      if (nt && cfg.notice.title != null) nt.textContent = cfg.notice.title;
      var nd = document.querySelector('#noticeWrap .note-d');
      if (nd && cfg.notice.text != null) nd.textContent = cfg.notice.text;
    }

    // 5. Compare Section
    if (cfg.compare) {
      var cmp = cfg.compare;
      var cmpPre = document.querySelector('#compare .cmp-tpre');
      if (cmpPre && cmp.title_pre != null) cmpPre.textContent = cmp.title_pre;
      var cmpHl = document.querySelector('#compare .sec-title .hl');
      if (cmpHl && cmp.title_hl != null) cmpHl.textContent = cmp.title_hl;

      if (Array.isArray(cmp.items) && cmp.items.length) {
        var cmpList = document.getElementById('cmpList');
        if (cmpList) {
          cmpList.innerHTML = cmp.items.map(function (it) {
            var bi = okImg(it.back_img) ? toWebpImg(it.back_img) : '';
            var fi = okImg(it.front_img) ? toWebpImg(it.front_img) : '';
            return '<div class="cmp2">'
              + '<button class="cmp2-back" type="button" data-zoom="' + esc(bi) + '" aria-label="' + esc(it.back_alt || it.back_label || '') + ' বড় করে দেখুন"><img loading="lazy" decoding="async" width="720" height="720" src="' + esc(bi) + '" alt="' + esc(it.back_alt || '') + '"></button>'
              + '<button class="cmp2-front" type="button" data-zoom="' + esc(fi) + '" aria-label="' + esc(it.front_alt || it.front_label || '') + ' বড় করে দেখুন"><img loading="lazy" decoding="async" width="720" height="720" src="' + esc(fi) + '" alt="' + esc(it.front_alt || '') + '"></button>'
              + '<p class="cmp2-backcap"><b>' + esc(it.back_label || 'সাধারণ ChatGPT') + '</b></p>'
              + '<p class="cmp2-frontcap"><b>' + esc(it.front_label || 'উদ্যোক্তা গ্রাফিক্স AI') + '</b></p>'
              + '</div>';
          }).join('');
          initComparePop();
        }
      }
    }

    // 6. Features (6 Power Cards)
    if (Array.isArray(cfg.features) && cfg.features.length) {
      var featEls = document.querySelectorAll('#features .feat');
      cfg.features.forEach(function (f, i) {
        if (!featEls[i]) return;
        var h3 = featEls[i].querySelector('h3');
        var p = featEls[i].querySelector('p');
        if (h3 && f.title != null) h3.textContent = f.title;
        if (p && f.desc != null) p.textContent = f.desc;
      });
    }

    // 7. How-to Video
    if (cfg.howto) {
      var hw = cfg.howto;
      var hwPre = document.querySelector('#howto .hw-tpre');
      if (hwPre && hw.title_pre != null) hwPre.textContent = hw.title_pre;
      var hwHl = document.querySelector('#howto .sec-title .hl');
      if (hwHl && hw.title_hl != null) hwHl.textContent = hw.title_hl;
      var hwSub = document.querySelector('#howto .sec-sub');
      if (hwSub && hw.subtitle != null) hwSub.textContent = hw.subtitle;
      var hwThumb = document.querySelector('#howtoFrame .howto-play img');
      if (hwThumb && hw.thumb && okImg(hw.thumb)) hwThumb.src = toWebpImg(hw.thumb);
      var hwCap = document.querySelector('#howtoFrame .howto-cap');
      if (hwCap && hw.caption != null) hwCap.textContent = hw.caption;
      if (hw.video_id) {
        var hvid = extractYtId(hw.video_id);
        if (hvid) _howtoVideoId = hvid;
      }
    }

    // 7.5 App Overview (প্লে স্টোর স্টাইল) — স্ক্রিনশট থাকলেই সেকশন দেখাবে
    renderOverview(cfg.overview, !(cfg.visibility && cfg.visibility.overview === false));

    // 8. Gallery
    if (cfg.gallery) {
      var gal = cfg.gallery;
      var galPre = document.querySelector('#gallery .gal-tpre');
      if (galPre && gal.title_pre != null) galPre.textContent = gal.title_pre;
      var galHl = document.querySelector('#gallery .sec-title .hl');
      if (galHl && gal.title_hl != null) galHl.textContent = gal.title_hl;
      var galPost = document.querySelector('#gallery .gal-tpost');
      if (galPost && gal.title_post != null) galPost.textContent = gal.title_post;
      var galSub = document.querySelector('#gallery .sec-sub');
      if (galSub && gal.subtitle_html != null) galSub.innerHTML = gal.subtitle_html;
      var galBtn = document.querySelector('#gallery .center-btn');
      if (galBtn) {
        setBtn(galBtn, gal.btn_text);
        if (gal.btn_link && ok(gal.btn_link)) galBtn.setAttribute('href', localLink(gal.btn_link));
      }
      var galTry = document.querySelector('#gallery .center-try');
      if (galTry) {
        if (gal.try_text !== undefined) setBtn(galTry, gal.try_text);
        if (gal.try_url && ok(gal.try_url)) galTry.setAttribute('href', localLink(gal.try_url));
      }
      if (Array.isArray(gal.items) && gal.items.length) {
        var galGrid = document.querySelector('#gallery .gallery');
        if (galGrid) {
          galGrid.innerHTML = gal.items.map(function (it) {
            var src = okImg(it.img) ? toWebpImg(it.img) : '';
            return '<figure class="pol"><img loading="lazy" decoding="async" width="640" height="640" alt="' + esc(it.alt || '') + '" src="' + esc(src) + '"></figure>';
          }).join('');
        }
      }
    }

    // 9. Reviews (YouTube Shorts)
    if (cfg.reviews) {
      var rv = cfg.reviews;
      var rvPre = document.querySelector('#reviews .rv-tpre');
      if (rvPre && rv.title_pre != null) rvPre.textContent = rv.title_pre;
      var rvHl = document.querySelector('#reviews .sec-title .hl');
      if (rvHl && rv.title_hl != null) rvHl.textContent = rv.title_hl;
      var rvSub = document.querySelector('#reviews .sec-sub');
      if (rvSub && rv.subtitle != null) rvSub.textContent = rv.subtitle;
      var rvSwipe = document.querySelector('#reviews .rv-swipe');
      if (rvSwipe && rv.swipe_hint != null) rvSwipe.textContent = rv.swipe_hint;
      if (Array.isArray(rv.items)) {
        renderReviews(rv.items);
      }
    }

    // 10. Pricing
    if (cfg.pricing) {
      var pr = cfg.pricing;
      var prL1 = document.querySelector('#price .pr-tl1');
      if (prL1 && pr.title_line1 != null) prL1.textContent = pr.title_line1;
      var prHl = document.querySelector('#price .sec-title .hl');
      if (prHl && pr.title_hl != null) prHl.textContent = pr.title_hl;
      var prLbl = document.querySelector('#price .price .lbl');
      if (prLbl && pr.plan_name != null) prLbl.textContent = pr.plan_name;
      var prAmt = document.querySelector('#price .price .pr-amt');
      if (prAmt && pr.price != null) prAmt.textContent = pr.price;
      var prPer = document.querySelector('#price .price .amt small');
      if (prPer && pr.period != null) prPer.textContent = pr.period;
      var prPre = document.querySelector('#price .pr-ppre');
      if (prPre && pr.per_pre != null) prPre.textContent = pr.per_pre;
      var prPhl = document.querySelector('#price .pr-phl');
      if (prPhl && pr.per_hl != null) prPhl.textContent = pr.per_hl;
      var prPpost = document.querySelector('#price .pr-ppost');
      if (prPpost && pr.per_post != null) prPpost.textContent = pr.per_post;

      if (Array.isArray(pr.features) && pr.features.length) {
        var ul = document.querySelector('#price .price ul');
        if (ul) {
          ul.innerHTML = pr.features.map(function (f) {
            return '<li>' + CHECK_SVG + esc(f) + '</li>';
          }).join('');
        }
      }
      var buyBtn = document.querySelector('#price .price .buy');
      if (buyBtn) {
        setBtn(buyBtn, pr.btn_text);
        if (pr.btn_link && ok(pr.btn_link)) buyBtn.setAttribute('href', localLink(pr.btn_link));
      }
      var payT = document.querySelector('#price .pay-t');
      if (payT && pr.pay_title != null) payT.textContent = pr.pay_title;
      var payD = document.querySelector('#price .pay-d');
      if (payD && pr.pay_text != null) payD.textContent = pr.pay_text;
      var payImg = document.querySelector('#price .pay-banner img');
      if (payImg && pr.banner_img && okImg(pr.banner_img)) payImg.src = toWebpImg(pr.banner_img);
      var tryWrap = document.querySelector('#price .try');
      var tryPre = document.querySelector('#price .try-pre');
      if (tryPre && pr.try_pre != null) tryPre.textContent = pr.try_pre;
      var tryA = document.querySelector('#price .try a');
      if (tryA) {
        if (pr.try_link_text != null && !String(pr.try_link_text).trim()) {
          if (tryWrap) tryWrap.style.display = 'none';
        } else {
          if (tryWrap) tryWrap.style.display = '';
          if (pr.try_link_text) tryA.textContent = pr.try_link_text;
        }
        if (pr.try_link_url && ok(pr.try_link_url)) tryA.setAttribute('href', localLink(pr.try_link_url));
      }
    }

    // 11. FAQs
    if (cfg.faqs) {
      var fq = cfg.faqs;
      var fqTitle = document.querySelector('#faq .sec-title');
      if (fqTitle && fq.title != null) fqTitle.textContent = fq.title;
      var fqBtn = document.querySelector('#faq .center-btn');
      if (fqBtn) {
        setBtn(fqBtn, fq.btn_text);
        if (fq.btn_link && ok(fq.btn_link)) fqBtn.setAttribute('href', localLink(fq.btn_link));
      }
      if (Array.isArray(fq.items) && fq.items.length) {
        var fqWrap = document.querySelector('#faq .faq');
        if (fqWrap) {
          fqWrap.innerHTML = fq.items.map(function (it) {
            return '<details><summary>' + esc(it.q || '') + '</summary><p>' + esc(it.a || '') + '</p></details>';
          }).join('');
        }
      }
    }

    // 12. Footer & Floating Messenger
    if (cfg.pricing && cfg.pricing.price != null) {
      var pNum = String(cfg.pricing.price).trim();
      if (pNum) {
        var pClean = pNum.indexOf('৳') === 0 ? pNum : ('৳' + pNum);
        var ctaLabel = 'মেম্বারশিপ নিন — ' + pClean + '/বছর';
        var topCta = document.querySelector('header.top .top-cta');
        var mobCta = document.querySelector('#mobStickyCta a.mob-main');
        if (topCta) topCta.textContent = ctaLabel;
        if (mobCta) mobCta.textContent = ctaLabel;
      }
    }

    if (cfg.footer) {
      var ft = cfg.footer;
      var msRaw = String(ft.messenger_url || '').trim();
      if (/^01\d{9}$/.test(msRaw)) msRaw = 'https://wa.me/88' + msRaw;
      else if (/^8801\d{9}$/.test(msRaw)) msRaw = 'https://wa.me/' + msRaw;
      else if (/^(m\.me|wa\.me)\//i.test(msRaw)) msRaw = 'https://' + msRaw;
      var msUrl = (msRaw && ok(msRaw)) ? msRaw : '';
      var ftMs = document.querySelector('#footer .ft-ms');
      if (ftMs) {
        if (msUrl) {
          ftMs.setAttribute('href', msUrl);
          var msLabel = ft.messenger_text != null ? String(ft.messenger_text).trim() : 'WhatsApp';
          if (/wa\.me/i.test(msUrl) && /^messenger$/i.test(msLabel)) msLabel = 'WhatsApp';
          setBtn(ftMs, msLabel || 'WhatsApp');
        } else {
          ftMs.style.display = 'none';
        }
      }
      var floatMs = document.querySelector('.float-ms');
      if (floatMs) {
        if (msUrl) floatMs.setAttribute('href', msUrl);
        floatMs.style.display = (ft.messenger_show === false || !msUrl) ? 'none' : '';
      }
      var ftPhone = document.querySelector('#footer .ft-phone');
      if (ftPhone && ft.phone) {
        var phClean = String(ft.phone).replace(/[^\d+]/g, '');
        ftPhone.textContent = String(ft.phone).trim();
        if (phClean) ftPhone.setAttribute('href', 'tel:' + phClean);
      }
      var ftEmail = document.querySelector('#footer .ft-email');
      if (ftEmail && ft.email) {
        var emStr = String(ft.email).trim();
        ftEmail.textContent = emStr;
        ftEmail.setAttribute('href', 'mailto:' + emStr);
      }
      var ftAddr = document.querySelector('#footer .ft-addr');
      if (ftAddr && ft.address) ftAddr.textContent = String(ft.address).trim();
      var ftTerms = document.querySelector('#footer .ft-terms');
      if (ftTerms) {
        setBtn(ftTerms, ft.terms_text);
        if (ft.terms_url && ok(ft.terms_url)) ftTerms.setAttribute('href', localLink(ft.terms_url));
      }
      var ftPriv = document.querySelector('#footer .ft-privacy');
      if (ftPriv) {
        setBtn(ftPriv, ft.privacy_text);
        if (ft.privacy_url && ok(ft.privacy_url)) ftPriv.setAttribute('href', localLink(ft.privacy_url));
      }
      var ftRef = document.querySelector('#footer .ft-refund');
      if (ftRef) {
        setBtn(ftRef, ft.refund_text);
        if (ft.refund_url && ok(ft.refund_url)) ftRef.setAttribute('href', localLink(ft.refund_url));
      }
      var ftCopy = document.querySelector('#footer .ft-copy');
      if (ftCopy && ft.copyright != null) ftCopy.textContent = ft.copyright;
    }
    fixCtaLinks();
    initLpImgSkeletons(document);
  }

  // --- Initial Interactive Setup ---
  fixCtaLinks();
  initComparePop();

  // Video Modal (Membership Video)
  var modal = document.getElementById('videoModal');
  var frame = document.getElementById('videoFrame');
  var vThumb = document.getElementById('videoThumb');
  var _vThumbTimer = null;
  document.querySelectorAll('[data-video]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!modal || !frame) return;
      if (vThumb) {
        clearTimeout(_vThumbTimer);
        vThumb.classList.remove('hide');
        vThumb.style.display = 'block';
        vThumb.onerror = function () {
          if (this.dataset.fb) { this.style.display = 'none'; return; }
          this.dataset.fb = '1';
          this.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(_heroVideoId) + '/hqdefault.jpg';
        };
        delete vThumb.dataset.fb;
        vThumb.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(_heroVideoId) + '/oar2.jpg';
        frame.onload = function () {
          if (vThumb) vThumb.classList.add('hide');
        };
        _vThumbTimer = setTimeout(function () {
          if (vThumb) vThumb.classList.add('hide');
        }, 2500);
      }
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(_heroVideoId) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      modal.classList.add('open');
    });
  });
  function closeModal() {
    if (!modal || !frame) return;
    clearTimeout(_vThumbTimer);
    modal.classList.remove('open');
    frame.onload = null;
    frame.src = '';
    if (vThumb) {
      vThumb.classList.remove('hide');
      vThumb.style.display = 'none';
      vThumb.src = '';
    }
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal || (e.target && e.target.classList && e.target.classList.contains('x'))) closeModal();
    });
  }

  // Compare Zoombox (Event Delegation so dynamic re-renders keep working)
  var zb = document.getElementById('zoombox');
  var zi = zb ? zb.querySelector('img') : null;
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-zoom]') : null;
    if (!b || !zb || !zi) return;
    zi.src = b.getAttribute('data-zoom') || '';
    var img = b.querySelector('img');
    zi.alt = img ? img.alt : '';
    zb.classList.add('open');
  });
  if (zb && zi) {
    zb.addEventListener('click', function (e) {
      if (e.target !== zi) {
        zb.classList.remove('open');
        zi.src = '';
      }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      if (zb && zi) {
        zb.classList.remove('open');
        zi.src = '';
      }
    }
  });

  // How-to Video (Click-to-load)
  var howtoBtn = document.querySelector('[data-howto]');
  if (howtoBtn) {
    howtoBtn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(_howtoVideoId) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.title = 'কীভাবে কাজ করে';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      var hf = document.getElementById('howtoFrame');
      if (hf) hf.replaceChildren(f);
    });
  }

  // Review Shorts (Click-to-load inside frame)
  var rvStrip = document.getElementById('rvStrip');
  if (rvStrip) {
    rvStrip.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-rvid]') : null;
      if (!b) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.getAttribute('data-rvid')) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.title = 'কাস্টমার রিভিউ ভিডিও';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      b.parentNode.replaceChildren(f);
    });
  }

  // --- Meta Pixel & App Route Mode ---
  var _lpPixelId = '';
  function getLandingPixelUserData() {
    try {
      var raw = localStorage.getItem('eds_phone');
      if (!raw) return null;
      var id = '';
      try { id = String(JSON.parse(raw) || '').trim(); } catch (e) { id = String(raw || '').trim(); }
      if (!id) return null;
      var ud = {};
      if (id.indexOf('@') > -1) {
        ud.em = id.toLowerCase();
      } else {
        var digits = id.replace(/\D/g, '');
        if (digits.indexOf('01') === 0 && digits.length === 11) ud.ph = '88' + digits;
        else if (digits.indexOf('8801') === 0 && digits.length === 13) ud.ph = digits;
        else if (digits.length >= 8) ud.ph = digits;
      }
      ud.external_id = id;
      return ud;
    } catch (e) { return null; }
  }
  function initLandingMetaPixel(pid) {
    pid = String(pid || '').replace(/\D/g, '');
    if (!pid || pid.length < 8 || _lpPixelId === pid) return;
    _lpPixelId = pid;
    try {
      if (!window.fbq) {
        (function (f, b, e, v, n, t, s) {
          if (f.fbq) return;
          n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
          if (!f._fbq) f._fbq = n;
          n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
          t = b.createElement(e); t.async = true; t.src = v;
          s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
        })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      }
      var ud = getLandingPixelUserData();
      if (ud) window.fbq('init', pid, ud);
      else window.fbq('init', pid);
      window.fbq('track', 'PageView');
    } catch (e) {}
  }
  function handlePublicPayData(d) {
    if (!d) return;
    var pid = String(d.meta_pixel_id || '').trim();
    var routeMode = String(d.home_route_mode || 'landing').trim();
    try {
      localStorage.setItem('ug_meta_pixel_id', pid);
      localStorage.setItem('ug_home_route', routeMode);
    } catch (e) {}

    var q = window.location.search || '';
    var isPreview = q.indexOf('preview=1') > -1 || q.indexOf('landing=1') > -1;
    if (routeMode === 'app' && !isPreview) {
      var isFile = location.protocol === 'file:';
      var target = isFile ? 'app.html' : '/app';
      location.replace(target + (q ? (q.charAt(0) === '?' ? q : '?' + q) : ''));
      return;
    }
    if (pid) initLandingMetaPixel(pid);
  }

  var _hasCachedLp = false;
  try {
    var _cachedPid = localStorage.getItem('ug_meta_pixel_id') || '';
    if (_cachedPid) initLandingMetaPixel(_cachedPid);
    var cachedCfg = JSON.parse(localStorage.getItem('lp_config') || 'null');
    if (cachedCfg) {
      _hasCachedLp = true;
      applyLandingConfig(cachedCfg);
    }
  } catch (e) {}
  if (!_hasCachedLp && U) {
    document.body.classList.add('lp-loading');
    setTimeout(function () {
      if (document.body.classList.contains('lp-loading')) {
        document.body.classList.remove('lp-loading');
        var stripEl = document.getElementById('rvStrip');
        if (stripEl && stripEl.querySelector('.rv-sk')) renderReviews(DEFAULT_REVIEWS);
      }
    }, 2500);
  } else if (!_hasCachedLp) {
    renderReviews(DEFAULT_REVIEWS);
  }

  document.addEventListener('click', function (e) {
    if (!_lpPixelId || typeof window.fbq !== 'function') return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var hr = a.getAttribute('href') || '';
    if (hr.indexOf('/app') > -1 || hr.indexOf('app.html') > -1 || hr === '#price') {
      try { window.fbq('track', 'ViewContent', { content_name: 'Landing CTA', content_type: 'product' }); } catch (err) {}
    }
  });

  // --- Fetch Remote Config from Supabase ---
  if (U) {
    fetch(U + '?q=' + encodeURIComponent(JSON.stringify({ action: 'lp' })))
      .then(function (r) { return r.json(); })
      .then(function (r) {
        document.body.classList.remove('lp-loading');
        if (r && r.ok) {
          if (r.config) {
            try { localStorage.setItem('lp_config', JSON.stringify(r.config)); } catch (e) {}
            applyLandingConfig(r.config);
          } else {
            var stripEl = document.getElementById('rvStrip');
            if (stripEl && stripEl.querySelector('.rv-sk')) renderReviews(DEFAULT_REVIEWS);
          }
          if (r.pay) {
            handlePublicPayData(r.pay);
          } else {
            fetch('https://jfrpvijkfcsfewtljnah.supabase.co/rest/v1/rpc/get_public_pay_settings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'apikey': anonKey, 'Authorization': 'Bearer ' + anonKey },
              body: '{}'
            }).then(function (r2) { return r2.json(); }).then(function (d) {
              if (d && d.ok) handlePublicPayData(d);
            }).catch(function () {});
          }
        } else {
          var stripEl2 = document.getElementById('rvStrip');
          if (stripEl2 && stripEl2.querySelector('.rv-sk')) renderReviews(DEFAULT_REVIEWS);
        }
      }).catch(function () {
        document.body.classList.remove('lp-loading');
        var stripEl3 = document.getElementById('rvStrip');
        if (stripEl3 && stripEl3.querySelector('.rv-sk')) renderReviews(DEFAULT_REVIEWS);
      });
  }

  window.addEventListener('storage', function (e) {
    if (e.key === 'lp_config' && e.newValue) {
      try {
        var newCfg = JSON.parse(e.newValue);
        if (newCfg) applyLandingConfig(newCfg);
      } catch (err) {}
    }
  });

  window.__lpApplyConfig = applyLandingConfig;

  function initLpImgSkeletons(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var imgs = scope.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      (function (im) {
        var host = im.closest ? im.closest('.pol, .cmp2-back, .cmp2-front, .ov-shot, .howto-play, .rv-play, .pay-banner') : null;
        if (im.complete && im.naturalWidth > 0) {
          im.classList.remove('sk-img-wait');
          im.classList.add('sk-img-ready');
          if (host) host.classList.remove('sk-img-host');
          return;
        }
        im.classList.remove('sk-img-ready');
        im.classList.add('sk-img-wait');
        if (host) host.classList.add('sk-img-host');
        var finished = false;
        function done() {
          if (finished) return;
          finished = true;
          im.classList.remove('sk-img-wait');
          im.classList.add('sk-img-ready');
          if (host) host.classList.remove('sk-img-host');
        }
        im.addEventListener('load', done, { once: true });
        im.addEventListener('error', done, { once: true });
        setTimeout(done, 4500);
      })(imgs[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLpImgSkeletons);
  else initLpImgSkeletons();

  if ('serviceWorker' in navigator) {
    if (location.protocol === 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('/sw.js').catch(function () {});
      });
    } else if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      navigator.serviceWorker.getRegistrations().then(function (regs) {
        regs.forEach(function (r) { r.unregister(); });
      });
    }
  }
})();
