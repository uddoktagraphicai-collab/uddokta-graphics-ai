(function () {
  'use strict';

  try {
    var sp = new URLSearchParams(window.location.search || '');
    var us = sp.get('utm_source') || '', uc = sp.get('utm_campaign') || '', uct = sp.get('utm_content') || '', fbc = sp.get('fbclid') || '';
    if ((us || uc || uct || fbc) && !localStorage.getItem('ug_utm')) {
      localStorage.setItem('ug_utm', JSON.stringify({ utm_source: us, utm_campaign: uc, utm_content: uct, fbclid: fbc }));
    }
  } catch (e) {}

  var U = 'https://jfrpvijkfcsfewtljnah.supabase.co/functions/v1/api';
  var anonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmcnB2aWprZmNzZmV3dGxqbmFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3MjIwODcsImV4cCI6MjExMDI5ODA4N30.p3KtKt4ml0Xn2gSlx_yzF4EKzIBwq_QxHt0VvVqKd5U';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var isLocalHost = /^(localhost|127\.0\.0\.1)$/i.test(location.hostname || '');
  function localLink(u) {
    var s = String(u || '').trim();
    if (isLocalHost) {
      s = s.replace(/^https?:\/\/(www\.)?ecomdesignsolution\.com(\/|$)/i, '/');
    }
    if (location.protocol === 'file:' && s.charAt(0) === '/') {
      if (s.indexOf('/app/login') === 0) return 'app/login/index.html';
      if (s.indexOf('/app/checkout') === 0) return 'app/checkout/index.html';
      if (s.indexOf('/app/style') === 0) return 'app/style/index.html';
      if (s.indexOf('/app/home') === 0) return 'app/home/index.html';
      if (s.indexOf('/app') === 0) return 'app.html';
    }
    return s;
  }
  function okUrl(u) {
    return typeof u === 'string' && /^(\/|https?:\/\/|mailto:|tel:|app|#)/i.test(u.trim());
  }
  function okImg(u) {
    return typeof u === 'string' && /^(\/|https?:\/\/|images\/|fonts\/|data:image\/)/i.test(u.trim());
  }
  function setTxt(id, val) {
    var el = $(id);
    if (el && typeof val === 'string') el.textContent = val;
  }
  function setHref(id, val) {
    var el = $(id);
    if (el && okUrl(val)) el.setAttribute('href', localLink(val));
  }
  function setImg(id, val, alt) {
    var el = $(id);
    if (!el) return;
    if (okImg(val)) el.setAttribute('src', val.trim());
    if (typeof alt === 'string') el.setAttribute('alt', alt);
  }

  var DEFAULT_CONFIG = {
    version: 2,
    header: {
      logo: 'images/landing/logo-mark.webp',
      logo_alt: 'উদ্যোক্তা গ্রাফিক্স এআই লোগো',
      login_text: 'লগইন',
      login_url: '/app/login',
      cta_text: 'মেম্বারশিপ নিন',
      cta_url: '#price'
    },
    hero: {
      tagline: 'হালাল গ্রাফিক্সে বারাকাপূর্ণ ব্যবসার সহযোগী',
      title: 'উদ্যোক্তা গ্রাফিক্স এআই',
      video_id: '',
      video_btn_text: 'ভিডিওটা চালু করুন',
      request_title: 'আমাদের একটা অনুরোধ',
      request_text: 'পুরো ভিডিও না দেখে দয়া করে মেম্বারশিপ নেবেন না। আমরা চাই আপনি বুঝে-শুনে সিদ্ধান্ত নিন।',
      try_text: 'অ্যাপ ঘুরে দেখুন',
      try_url: '/app/style',
      cta_text: 'মেম্বারশিপ নিন',
      cta_url: '#price',
      bg_images: [
        'images/landing/sample-oil.jpg',
        'images/landing/compare-halal-honey.jpg',
        'images/landing/sample-jewelry.jpg',
        'images/landing/sample-denim.jpg'
      ]
    },
    compare: {
      title_pre: 'হালাল মানে ',
      title_hl: 'কোয়ালিটিতে',
      title_post: ' ছাড় নয়',
      subtitle: 'বাজারে সচরাচর যে ডিজাইন দেখা যায়, আর একই পণ্যে আমাদের হালাল ডিজাইন। পাশাপাশি রেখে নিজেই বিচার করুন।',
      left_label: 'বাজারের সাধারণ ডিজাইন',
      left_img: 'images/landing/compare-ordinary-honey.jpg',
      left_alt: 'মধুর বিজ্ঞাপন, বাজারের সাধারণ ধাঁচে',
      right_label: 'আমাদের হালাল ডিজাইন',
      right_img: 'images/landing/compare-halal-honey.jpg',
      right_alt: 'মধুর বিজ্ঞাপন, উদ্যোক্তা গ্রাফিক্স এআই দিয়ে বানানো',
      points: [
        { title: 'হালাল পথে প্রচার', text: 'কোনো মুখ, নারী বা শরীর ছাড়াই আপনার পণ্য তুলে ধরা হয়, যেন প্রচার করেও থাকতে পারেন নিশ্চিন্ত।' },
        { title: 'কোয়ালিটিতে আপস নেই', text: 'প্রিমিয়াম পরিবেশ, আলো আর সাজানো লেখায় আপনার পণ্যই হয়ে ওঠে মূল আকর্ষণ।' },
        { title: 'ব্যবসায় বারাকা', text: 'হালাল উপার্জনের নিয়তে করা প্রতিটা প্রচার হোক আপনার ব্যবসার বারাকার উসিলা।' }
      ]
    },
    samples: {
      title_pre: 'প্রতিটা পণ্যে ',
      title_hl: 'একই মান',
      subtitle: 'খাবার, পোশাক, গহনা, সব ধরনের পণ্যের জন্য হালাল, প্রিমিয়াম উপস্থাপন।',
      items: [
        { img: 'images/landing/sample-oil.jpg', alt: 'সরিষার তেলের হালাল বিজ্ঞাপন' },
        { img: 'images/landing/sample-denim.jpg', alt: 'ডেনিমের হালাল বিজ্ঞাপন' },
        { img: 'images/landing/sample-jewelry.jpg', alt: 'গহনার হালাল বিজ্ঞাপন' }
      ],
      try_text: 'অ্যাপ ঘুরে দেখুন',
      try_url: '/app/style',
      cta_text: 'মেম্বারশিপ নিন',
      cta_url: '#price'
    },
    reviews: {
      title_pre: 'যাঁরা হালাল পথে ',
      title_hl: 'প্রচার',
      title_post: ' করছেন',
      subtitle: 'আসল কাস্টমারদের ভিডিও রিভিউ',
      items: [
        { name: 'শাকিল আহমেদ', city: 'বরিশাল', video_id: 'Nwp1zpcri5s', thumb: 'images/landing/review-shakil.jpg' },
        { name: 'ওমর ফারুক আরিফ চৌধুরী', city: 'শেরপুর', video_id: '4eO_5BSZjWg', thumb: 'images/landing/review-omar.jpg' },
        { name: 'বনি ইসরাইল বিহন', city: 'রংপুর', video_id: 'c2y7dpCv2w0', thumb: 'images/landing/review-boni.jpg' }
      ]
    },
    price: {
      title_line1: 'সারা বছরের',
      title_line2: 'হালাল প্রচার,',
      title_hl: 'এক মেম্বারশিপে',
      subtitle: 'এক মেম্বারশিপে সারা বছর আপনার প্রতিদিনের প্রচার হবে হালাল আর প্রিমিয়াম। মোবাইল বা কম্পিউটার, দুই ডিভাইসেই চলবে।',
      know_label: 'জেনে রাখুন:',
      know_text: 'এটা ডিজাইনারের বিকল্প না। নতুন উদ্যোক্তার প্রতিদিনের পোস্ট সহজ করতেই এটা বানানো।',
      card_kicker: 'বার্ষিক মেম্বারশিপ',
      amount: '৳৩৯৯',
      period: '/ বছর',
      features: [
        'সব স্টাইল এক্সেস',
        'ডেডিকেটেড ব্র্যান্ড ভিজ্যুয়াল ডিরেকশন',
        'ধাপে ধাপে ভিডিও গাইডলাইন',
        'নতুন স্টাইল আসলে সাথে সাথে পাবেন',
        'এক মেম্বারশিপে ২টা ডিভাইস'
      ],
      cta_text: 'মেম্বারশিপ নিন',
      cta_url: '/app/checkout',
      pay_note: 'বিকাশ, নগদ বা কার্ডে পেমেন্ট, সাথে সাথে চালু',
      pay_img: 'images/landing/pay-banner.webp',
      try_text: 'কেনার আগে অ্যাপটা ঘুরে দেখুন',
      try_url: '/app/style'
    },
    footer: {
      brand_name: 'উদ্যোক্তা গ্রাফিক্স এআই',
      desc: 'হালাল গ্রাফিক্সে বারাকাপূর্ণ ব্যবসার সহযোগী উদ্যোক্তা গ্রাফিক্স এআই।',
      app_heading: 'অ্যাপ',
      contact_heading: 'যোগাযোগ',
      chat_label: 'লাইভ চ্যাট',
      phone: '+৮৮০ ১৯৭৮-৩৭৬৪৬২',
      copyright: '© ২০২৬ উদ্যোক্তা গ্রাফিক্স এআই · eCom Design Solution'
    },
    floating: {
      bar_amount: '৳৩৯৯',
      bar_label: 'বার্ষিক মেম্বারশিপ',
      bar_cta_text: 'মেম্বারশিপ নিন',
      bar_cta_url: '#price',
      toast_enabled: true,
      chat_enabled: true,
      chat_title: 'উদ্যোক্তা গ্রাফিক্স এআই',
      chat_status: 'অনলাইন · সাধারণত কয়েক মিনিটে উত্তর'
    }
  };

  var activeCfg = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

  var miniStar = '<svg viewBox="0 0 24 24" fill="currentColor"><use href="#st"/></svg>';
  var playSvg = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
  var tickSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function extractYtId(val) {
    var s = String(val || '').trim();
    if (!s) return '';
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    var m = s.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  function renderPoints(items) {
    var el = $('points');
    if (!el || !Array.isArray(items)) return;
    el.innerHTML = items.map(function (it) {
      return '<div><h3>' + miniStar + esc(it.title || '') + '</h3><p class="small">' + esc(it.text || '') + '</p></div>';
    }).join('');
  }

  function renderSamples(items) {
    var el = $('three');
    if (!el || !Array.isArray(items)) return;
    el.innerHTML = items.map(function (it) {
      var img = okImg(it.img) ? it.img : 'images/landing/sample-oil.jpg';
      var alt = esc(it.alt || '');
      return '<button class="zoom" type="button" data-z="' + esc(img) + '"><img src="' + esc(img) + '" alt="' + alt + '" loading="lazy"></button>';
    }).join('');
  }

  function renderReviews(items) {
    var el = $('revs');
    if (!el || !Array.isArray(items)) return;
    el.innerHTML = items.map(function (it, idx) {
      var img = okImg(it.thumb) ? it.thumb : 'images/landing/review-shakil.jpg';
      var name = esc(it.name || '');
      var city = esc(it.city || '');
      var vid = esc(it.video_id || '');
      return '<button class="rev" type="button" data-vid="' + vid + '" data-idx="' + idx + '" aria-label="' + name + '-এর রিভিউ ভিডিও">' +
        '<div class="th"><img src="' + esc(img) + '" alt="' + name + '-এর রিভিউ ভিডিও" loading="lazy"><i>' + playSvg + '</i>' +
        '<div class="who"><b>' + name + '</b><span>' + city + '</span></div></div></button>';
    }).join('');
  }

  function renderFeatures(feats) {
    var el = $('feats');
    if (!el || !Array.isArray(feats)) return;
    el.innerHTML = feats.map(function (f) {
      return '<li>' + tickSvg + '<span>' + esc(f) + '</span></li>';
    }).join('');
  }

  function renderHeroTexture(imgs) {
    var el = $('heroTexture');
    if (!el || !Array.isArray(imgs) || !imgs.length) return;
    var list = imgs.slice(0, 4);
    while (list.length < 4) list.push(list[0]);
    var doubled = list.concat([list[3], list[2], list[0], list[1]]);
    el.innerHTML = doubled.map(function (src) {
      return '<img src="' + esc(okImg(src) ? src : 'images/landing/sample-oil.jpg') + '" alt="">';
    }).join('');
  }

  function mergeV2(saved) {
    var out = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    if (!saved || typeof saved !== 'object' || saved.version !== 2) return out;
    ['header', 'hero', 'compare', 'samples', 'reviews', 'price', 'footer', 'floating'].forEach(function (k) {
      if (saved[k] && typeof saved[k] === 'object') {
        Object.keys(saved[k]).forEach(function (sub) {
          if (saved[k][sub] !== undefined && saved[k][sub] !== null) {
            out[k][sub] = saved[k][sub];
          }
        });
      }
    });
    return out;
  }

  function applyLandingConfig(rawCfg) {
    if (!rawCfg || typeof rawCfg !== 'object' || rawCfg.version !== 2) return;
    var cfg = activeCfg = mergeV2(rawCfg);

    // Header
    setImg('hdrLogo', cfg.header.logo, cfg.header.logo_alt);
    setTxt('hdrLogin', cfg.header.login_text);
    setHref('hdrLogin', cfg.header.login_url);
    setTxt('hdrCta', cfg.header.cta_text);
    setHref('hdrCta', cfg.header.cta_url);

    // Hero
    renderHeroTexture(cfg.hero.bg_images);
    setTxt('heroTagline', cfg.hero.tagline);
    setTxt('heroTitle', cfg.hero.title);
    setTxt('playTx', cfg.hero.video_btn_text);
    setTxt('reqTitle', cfg.hero.request_title);
    setTxt('reqText', cfg.hero.request_text);
    setTxt('heroTry', cfg.hero.try_text);
    setHref('heroTry', cfg.hero.try_url);
    setTxt('heroCta', cfg.hero.cta_text);
    setHref('heroCta', cfg.hero.cta_url);

    // Compare
    var cmpEl = $('cmpTitle');
    if (cmpEl) {
      cmpEl.innerHTML = esc(cfg.compare.title_pre) + '<span class="nw"><em>' + esc(cfg.compare.title_hl) + '</em>' + esc(cfg.compare.title_post) + '</span>';
    }
    setTxt('cmpSub', cfg.compare.subtitle);
    setTxt('cmpLeftCap', cfg.compare.left_label);
    setImg('cmpLeftImg', cfg.compare.left_img, cfg.compare.left_alt);
    if ($('cmpLeftBtn') && okImg(cfg.compare.left_img)) $('cmpLeftBtn').dataset.z = cfg.compare.left_img;
    setTxt('cmpRightCap', cfg.compare.right_label);
    setImg('cmpRightImg', cfg.compare.right_img, cfg.compare.right_alt);
    if ($('cmpRightBtn') && okImg(cfg.compare.right_img)) $('cmpRightBtn').dataset.z = cfg.compare.right_img;
    renderPoints(cfg.compare.points);

    // Samples
    var smpEl = $('smpTitle');
    if (smpEl) {
      smpEl.innerHTML = esc(cfg.samples.title_pre) + '<em>' + esc(cfg.samples.title_hl) + '</em>';
    }
    setTxt('smpSub', cfg.samples.subtitle);
    renderSamples(cfg.samples.items);
    setTxt('smpTry', cfg.samples.try_text);
    setHref('smpTry', cfg.samples.try_url);
    setTxt('smpCta', cfg.samples.cta_text);
    setHref('smpCta', cfg.samples.cta_url);

    // Reviews
    var revEl = $('revTitle');
    if (revEl) {
      revEl.innerHTML = esc(cfg.reviews.title_pre) + '<em>' + esc(cfg.reviews.title_hl) + '</em>' + esc(cfg.reviews.title_post);
    }
    setTxt('revSub', cfg.reviews.subtitle);
    renderReviews(cfg.reviews.items);

    // Price
    var prcEl = $('prcTitle');
    if (prcEl) {
      prcEl.innerHTML = '<span class="nw">' + esc(cfg.price.title_line1) + '</span> <span class="nw">' + esc(cfg.price.title_line2) + '</span> <span class="nw"><em>' + esc(cfg.price.title_hl) + '</em></span>';
    }
    setTxt('prcSub', cfg.price.subtitle);
    setTxt('knowLbl', cfg.price.know_label);
    setTxt('knowTxt', cfg.price.know_text);
    setTxt('prcKicker', cfg.price.card_kicker);
    setTxt('prcAmt', cfg.price.amount);
    setTxt('prcPeriod', cfg.price.period);
    renderFeatures(cfg.price.features);
    setTxt('prcCta', cfg.price.cta_text);
    setHref('prcCta', cfg.price.cta_url);
    setTxt('prcNote', cfg.price.pay_note);
    setImg('prcPayImg', cfg.price.pay_img, 'Visa, Mastercard, বিকাশ, নগদ, রকেট');
    setTxt('prcTry', cfg.price.try_text);
    setHref('prcTry', cfg.price.try_url);

    // Footer
    setImg('ftrLogo', cfg.header.logo, '');
    setTxt('ftrBrand', cfg.footer.brand_name);
    setTxt('ftrDesc', cfg.footer.desc);
    setTxt('ftrAppHd', cfg.footer.app_heading);
    setTxt('ftrTry', cfg.samples.try_text);
    setHref('ftrTry', cfg.samples.try_url);
    setTxt('ftrCta', cfg.price.cta_text);
    setHref('ftrCta', cfg.price.cta_url);
    setTxt('ftrLogin', cfg.header.login_text);
    setHref('ftrLogin', cfg.header.login_url);
    setTxt('ftrConHd', cfg.footer.contact_heading);
    setTxt('footChat', cfg.footer.chat_label);
    setTxt('ftrPhone', cfg.footer.phone);
    setTxt('ftrCopy', cfg.footer.copyright);

    // Floating
    setTxt('barAmt', cfg.floating.bar_amount);
    setTxt('barLbl', cfg.floating.bar_label);
    setTxt('barCta', cfg.floating.bar_cta_text);
    setHref('barCta', cfg.floating.bar_cta_url);
    setImg('chatLogo', cfg.header.logo, '');
    setTxt('chatTitle', cfg.floating.chat_title);
    setTxt('chatStatus', cfg.floating.chat_status);
    if ($('fab')) $('fab').hidden = cfg.floating.chat_enabled === false;
  }

  // Initial render from defaults
  applyLandingConfig(DEFAULT_CONFIG);

  // --- Lightbox ---
  var lb = $('lb'), lbImg = $('lbImg');
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-z]') : null;
    if (!b || !lb || !lbImg) return;
    lbImg.src = b.dataset.z;
    var im = b.querySelector('img');
    lbImg.alt = im ? im.alt : '';
    lb.classList.add('on');
  });
  function lbClose() { if (lb) lb.classList.remove('on'); }
  if ($('lbX')) $('lbX').addEventListener('click', lbClose);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });

  // --- Inline Video Modal (for Reviews & Hero Video) ---
  var vmodal = $('vmodal'), vmodalBox = $('vmodalBox');
  function closeVideoModal() {
    if (!vmodal || !vmodalBox) return;
    vmodal.classList.remove('on');
    vmodalBox.innerHTML = '';
  }
  function openVideoModal(videoSource, isWide) {
    if (!vmodal || !vmodalBox) return;
    var s = String(videoSource || '').trim();
    if (!s) return;
    vmodalBox.classList.toggle('wide', !!isWide);
    var ytId = extractYtId(s);
    if (ytId) {
      vmodalBox.innerHTML = '<iframe src="https://www.youtube.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    } else if (/^https?:\/\/|^\/|\.mp4$/i.test(s)) {
      vmodalBox.innerHTML = '<video src="' + esc(s) + '" controls autoplay playsinline></video>';
    } else {
      return;
    }
    vmodal.classList.add('on');
  }
  if ($('vmodalX')) $('vmodalX').addEventListener('click', closeVideoModal);
  if (vmodal) vmodal.addEventListener('click', function (e) { if (e.target === vmodal) closeVideoModal(); });

  // Hero video play button
  if ($('playBtn')) {
    $('playBtn').addEventListener('click', function () {
      var vid = String((activeCfg.hero && activeCfg.hero.video_id) || '').trim();
      var ytId = extractYtId(vid);
      var player = $('heroPlayer');
      if (ytId && player) {
        player.innerHTML = '<iframe src="https://www.youtube.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      } else if (/^https?:\/\/|^\/|\.mp4$/i.test(vid) && player) {
        player.innerHTML = '<video src="' + esc(vid) + '" controls autoplay playsinline></video>';
      } else {
        setTxt('playTx', 'মূল ভিডিওটি শীঘ্রই যুক্ত হচ্ছে');
      }
    });
  }

  // Review cards click -> play inline in page
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.rev[data-vid]') : null;
    if (!btn) return;
    var vid = btn.getAttribute('data-vid');
    if (vid) openVideoModal(vid, false);
  });

  // --- Live Chat (with Pre-chat Form & Backend Sync) ---
  var chat = $('chat'), fab = $('fab'), msgs = $('msgs'), quick = $('quick');
  var CHAT_STORAGE_KEY = 'ug_live_chat_session';
  var chatSession = null;
  try { chatSession = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY) || 'null'); } catch (e) { chatSession = null; }
  var started = !!(chatSession && chatSession.name && chatSession.phone);
  var lastMsgCount = 0;
  var pollTimer = null;

  var quickAnswers = {
    'মেম্বারশিপ কীভাবে নেব?': '“মেম্বারশিপ নিন” বাটনে চাপ দিয়ে বিকাশ, নগদ বা কার্ডে ৳৩৯৯ পেমেন্ট করলেই সাথে সাথে চালু হয়ে যাবে।',
    'কেনার আগে দেখা যাবে?': 'জি, “অ্যাপ ঘুরে দেখুন” থেকে বিনা খরচে সব স্টাইল দেখে নিতে পারবেন।',
    'মোবাইলে চলবে?': 'জি, মোবাইল আর কম্পিউটার দুটোতেই চলে। এক মেম্বারশিপে ২টা ডিভাইস।'
  };

  function nowTime() {
    try { return new Date().toLocaleTimeString('bn-BD', { hour: 'numeric', minute: '2-digit' }); }
    catch (e) { return ''; }
  }
  function appendMsg(text, who, timeLabel) {
    if (!msgs) return;
    var m = document.createElement('div');
    m.className = 'm ' + (who === 'admin' || who === 'a' ? 'a' : 'u');
    m.textContent = text;
    var s = document.createElement('small');
    s.textContent = timeLabel || nowTime();
    m.appendChild(s);
    msgs.appendChild(m);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function renderChatMessages(list) {
    if (!msgs || !Array.isArray(list)) return;
    if (list.length === lastMsgCount) return;
    msgs.innerHTML = '';
    list.forEach(function (item) {
      var t = '';
      if (item.created_at) {
        try { t = new Date(item.created_at).toLocaleTimeString('bn-BD', { hour: 'numeric', minute: '2-digit' }); } catch (e) {}
      }
      appendMsg(item.message || '', item.sender === 'admin' ? 'a' : 'u', t);
    });
    lastMsgCount = list.length;
  }

  function pollChat() {
    if (!started || !chatSession || !chatSession.chat_id || !U) return;
    fetch(U + '?q=' + encodeURIComponent(JSON.stringify({ action: 'chat_messages', chat_id: chatSession.chat_id })))
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.ok && Array.isArray(r.messages) && r.messages.length) {
          renderChatMessages(r.messages);
        }
      }).catch(function () {});
  }

  function showChatBody() {
    if ($('pre')) $('pre').hidden = true;
    if (msgs) msgs.hidden = false;
    if ($('chForm')) $('chForm').hidden = false;
    if (msgs && !msgs.children.length && chatSession) {
      var first = String(chatSession.name || '').split(' ')[0];
      appendMsg('আসসালামু আলাইকুম, ' + first + '! উদ্যোক্তা গ্রাফিক্স এআই-তে স্বাগতম। কীভাবে সাহায্য করতে পারি?', 'a');
      if (quick) {
        quick.innerHTML = Object.keys(quickAnswers).map(function (q) {
          return '<button type="button">' + esc(q) + '</button>';
        }).join('');
      }
    }
    pollChat();
    if (!pollTimer) pollTimer = setInterval(function () { if (chat && chat.classList.contains('on')) pollChat(); }, 4000);
  }

  if (started) showChatBody();

  function openChat() {
    if (!chat || !fab) return;
    chat.classList.add('on');
    fab.classList.add('open');
    fab.setAttribute('aria-label', 'লাইভ চ্যাট বন্ধ করুন');
    if (started) pollChat();
    setTimeout(function () {
      var target = started ? $('chIn') : $('pName');
      if (target) target.focus();
    }, 200);
  }
  function closeChat() {
    if (!chat || !fab) return;
    chat.classList.remove('on');
    fab.classList.remove('open');
    fab.setAttribute('aria-label', 'লাইভ চ্যাট খুলুন');
  }

  var bnDigits = '০১২৩৪৫৬৭৮৯';
  function normPhone(v) {
    var d = String(v || '').replace(/[০-৯]/g, function (c) { return String(bnDigits.indexOf(c)); }).replace(/\D/g, '');
    if (d.indexOf('880') === 0) d = d.slice(2);
    return d;
  }
  function setErr(inp, el, msg) {
    if (el) el.textContent = msg;
    if (inp) {
      inp.classList.toggle('bad', !!msg);
      inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
  }

  if ($('pre')) {
    $('pre').addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('pName'), p = $('pPhone');
      var name = n ? n.value.trim() : '';
      var phone = normPhone(p ? p.value : '');
      setErr(n, $('eName'), name.length < 2 ? 'আপনার নাম লিখুন' : '');
      setErr(p, $('ePhone'), !phone ? 'মোবাইল নম্বর দিন' : (/^01[3-9]\d{8}$/.test(phone) ? '' : 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন 017XXXXXXXX)'));
      if (name.length < 2) { if (n) n.focus(); return; }
      if (!/^01[3-9]\d{8}$/.test(phone)) { if (p) p.focus(); return; }

      chatSession = { name: name, phone: phone, chat_id: '' };
      started = true;
      try { localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatSession)); } catch (err) {}
      showChatBody();
      setTimeout(function () { if ($('chIn')) $('chIn').focus(); }, 100);

      if (U) {
        fetch(U, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'chat_start', name: name, phone: phone })
        }).then(function (r) { return r.json(); }).then(function (r) {
          if (r && r.ok && r.chat_id) {
            chatSession.chat_id = r.chat_id;
            try { localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatSession)); } catch (err) {}
            if (Array.isArray(r.messages) && r.messages.length) renderChatMessages(r.messages);
          }
        }).catch(function () {});
      }
    });
  }

  ['pName', 'pPhone'].forEach(function (id) {
    var el = $(id);
    if (!el) return;
    el.addEventListener('input', function () {
      el.classList.remove('bad');
      var errEl = $(id === 'pName' ? 'eName' : 'ePhone');
      if (errEl) errEl.textContent = '';
    });
  });

  function sendChatMessage(text, isQuick) {
    appendMsg(text, 'u');
    if (quick) quick.innerHTML = '';
    if (U && chatSession) {
      fetch(U, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat_send',
          chat_id: chatSession.chat_id || '',
          name: chatSession.name,
          phone: chatSession.phone,
          message: text
        })
      }).then(function (r) { return r.json(); }).then(function (r) {
        if (r && r.ok && r.chat_id && !chatSession.chat_id) {
          chatSession.chat_id = r.chat_id;
          try { localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatSession)); } catch (err) {}
        }
      }).catch(function () {});
    }
    if (isQuick && quickAnswers[text]) {
      setTimeout(function () { appendMsg(quickAnswers[text], 'a'); }, 700);
    }
  }

  if (fab) fab.addEventListener('click', function () { chat && chat.classList.contains('on') ? closeChat() : openChat(); });
  if ($('chX')) $('chX').addEventListener('click', closeChat);
  if ($('footChat')) $('footChat').addEventListener('click', function (e) { e.preventDefault(); openChat(); });
  if (quick) {
    quick.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      sendChatMessage(b.textContent, true);
    });
  }
  if ($('chForm')) {
    $('chForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('chIn');
      var v = inp ? inp.value.trim() : '';
      if (!v) return;
      if (inp) inp.value = '';
      sendChatMessage(v, false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { lbClose(); closeVideoModal(); closeChat(); }
  });

  // --- Recent Joiner Toast (Real Member Data + Realistic Fallback) ---
  var toast = $('toast'), tBar = $('tBar');
  var FALLBACK_JOINERS = [
    { first_name: 'রাকিব', district: 'বগুড়া', time_ago: '২ মিনিট আগে' },
    { first_name: 'সাইফুল', district: 'কুমিল্লা', time_ago: '৫ মিনিট আগে' },
    { first_name: 'তানভীর', district: 'সিলেট', time_ago: '৮ মিনিট আগে' },
    { first_name: 'মাহমুদ', district: 'খুলনা', time_ago: '১২ মিনিট আগে' },
    { first_name: 'আরিফ', district: 'রাজশাহী', time_ago: '১৫ মিনিট আগে' },
    { first_name: 'নাঈম', district: 'ময়মনসিংহ', time_ago: '১৯ মিনিট আগে' },
    { first_name: 'হাসান', district: 'চট্টগ্রাম', time_ago: '২৪ মিনিট আগে' },
    { first_name: 'ফারহান', district: 'ঢাকা', time_ago: '২৯ মিনিট আগে' },
    { first_name: 'ইমরান', district: 'বরিশাল', time_ago: '৩৩ মিনিট আগে' },
    { first_name: 'শাকিল', district: 'রংপুর', time_ago: '৩৮ মিনিট আগে' },
    { first_name: 'মেহেদী', district: 'গাজীপুর', time_ago: '৪২ মিনিট আগে' },
    { first_name: 'জাহিদ', district: 'নারায়ণগঞ্জ', time_ago: '৪৭ মিনিট আগে' },
    { first_name: 'সাব্বির', district: 'যশোর', time_ago: '৫৩ মিনিট আগে' },
    { first_name: 'আশরাফুল', district: 'নোয়াখালী', time_ago: '৫৮ মিনিট আগে' },
    { first_name: 'নাজমুল', district: 'টাঙ্গাইল', time_ago: '১ ঘণ্টা আগে' },
    { first_name: 'কামরুল', district: 'ফেনী', time_ago: '১ ঘণ্টা আগে' },
    { first_name: 'মাসুদ', district: 'দিনাজপুর', time_ago: '২ ঘণ্টা আগে' },
    { first_name: 'রিফাত', district: 'কক্সবাজার', time_ago: '২ ঘণ্টা আগে' }
  ];
  var joiners = FALLBACK_JOINERS.slice();
  var ti = 0, SHOW = 5000, toastRunning = false;
  function nextToastGap() { return 6500 + Math.floor(Math.random() * 5000); }

  function showToast() {
    if (!toast || !tBar || !joiners.length || activeCfg.floating.toast_enabled === false) {
      toastRunning = false;
      return;
    }
    toastRunning = true;
    if (chat && chat.classList.contains('on')) {
      setTimeout(showToast, 2500);
      return;
    }
    var item = joiners[ti++ % joiners.length];
    var fn = String(item.first_name || 'সদস্য').trim();
    var dist = String(item.district || '').trim();
    var ago = String(item.time_ago || 'কিছুক্ষণ আগে').trim();
    setTxt('tAv', fn.charAt(0) || 'স');
    setTxt('tName', (dist ? fn + ', ' + dist : fn) + ' · মেম্বারশিপ নিয়েছেন');
    setTxt('tTime', ago);
    tBar.classList.remove('run');
    void tBar.offsetWidth;
    tBar.style.setProperty('--d', SHOW + 'ms');
    tBar.classList.add('run');
    toast.classList.add('on');
    setTimeout(function () {
      toast.classList.remove('on');
      setTimeout(showToast, nextToastGap());
    }, SHOW);
  }

  setTimeout(showToast, 3500);

  function loadRecentJoiners() {
    if (!U) return;
    fetch(U + '?q=' + encodeURIComponent(JSON.stringify({ action: 'recent_joiners' })))
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.ok && Array.isArray(r.joiners) && r.joiners.length) {
          joiners = r.joiners;
          ti = 0;
          if (!toastRunning) setTimeout(showToast, 2500);
        }
      }).catch(function () {});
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

  try {
    var _cachedPid = localStorage.getItem('ug_meta_pixel_id') || '';
    if (_cachedPid) initLandingMetaPixel(_cachedPid);
    var cachedCfg = JSON.parse(localStorage.getItem('lp_config') || 'null');
    if (cachedCfg && cachedCfg.version === 2) applyLandingConfig(cachedCfg);
  } catch (e) {}

  document.addEventListener('click', function (e) {
    if (!_lpPixelId || typeof window.fbq !== 'function') return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var hr = a.getAttribute('href') || '';
    if (hr.indexOf('/app') > -1 || hr.indexOf('app.html') > -1 || hr === '#price') {
      try { window.fbq('track', 'ViewContent', { content_name: 'Landing CTA', content_type: 'product' }); } catch (err) {}
    }
  });

  if (U) {
    fetch(U + '?q=' + encodeURIComponent(JSON.stringify({ action: 'lp' })))
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.ok) {
          if (r.config && r.config.version === 2) {
            try { localStorage.setItem('lp_config', JSON.stringify(r.config)); } catch (e) {}
            applyLandingConfig(r.config);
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
        }
      }).catch(function () {});
    loadRecentJoiners();
  }

  window.addEventListener('storage', function (e) {
    if (e.key === 'lp_config' && e.newValue) {
      try {
        var newCfg = JSON.parse(e.newValue);
        if (newCfg && newCfg.version === 2) applyLandingConfig(newCfg);
      } catch (err) {}
    }
  });

  window.__lpApplyConfig = applyLandingConfig;
})();
