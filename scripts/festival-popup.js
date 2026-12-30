/* AB GyanSetu — Lightweight Auto-Date Festival Wish Pop-up (Zero Dependencies)
 * Usage: Put in scripts/festival-popup.js and add <script src="scripts/festival-popup.js?v=20261230" defer></script> in index.html
 * Instant Preview: Open any page with ?fest=newyear | ?fest=republic | ?fest=holi | ?fest=diwali | ?fest=teachers | ?fest=children
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ab_gyansetu_fest_seen_v1';

  // Verified 2027 Indian Festival & School Calendar (plus recurring fixed national/school days)
  var FESTIVALS = [
    {
      id: 'newyear',
      match: function (y, m, d) { return (y === 2026 && m === 12 && d >= 30) || (m === 1 && d <= 2); },
      badge: 'AB GyanSetu · New Year',
      emoji: '🎉',
      title: function (y, m) { return 'Happy New Year ' + (m === 12 ? y + 1 : y) + '!'; },
      sub: 'नए साल की हार्दिक शुभकामनाएँ ✨',
      grad: 'linear-gradient(135deg, #0f2a4a 0%, #155e75 55%, #d97706 100%)',
      msg: 'Naya saal aap sabhi students aur teachers ke liye nayi seekh, acchi sehat, aur dher saari khushiyan lekar aaye!',
      quote: '🎯 New Year Pledge: Roz thoda naya padhenge, seekhenge aur aage badhenge!',
      cta: 'Start Learning →',
      colors: ['#fde047', '#fb923c', '#38bdf8', '#f472b6', '#ffffff']
    },
    {
      id: 'sankranti',
      match: function (y, m, d) { return y === 2027 && m === 1 && (d === 14 || d === 15); },
      badge: 'Harvest Festival · India',
      emoji: '🪁',
      title: 'Happy Makar Sankranti & Pongal!',
      sub: 'मकर संक्रांति और पोंगल की शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #d97706 0%, #ea580c 55%, #0f2a4a 100%)',
      msg: 'Til-gud ki mithaas aur surya ki nayi roshni aapke jeevan mein sukh, samriddhi aur josh lekar aaye!',
      quote: '🌞 Nature Thanks: Kisan hamare annadata hain — hamesha ann ka samman karein.',
      cta: 'Explore & Learn →',
      colors: ['#fde047', '#fb923c', '#38bdf8', '#ffffff']
    },
    {
      id: 'republic',
      match: function (y, m, d) { return m === 1 && d === 26; },
      badge: 'National Festival · 26 January',
      emoji: '🇮🇳',
      title: 'Happy Republic Day!',
      sub: 'गणतंत्र दिवस की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #ea580c 0%, #1e3a8a 52%, #15803d 100%)',
      msg: 'Aao milkar apne Samvidhan ke moolyon—samanta, ekta aur imaandari—ko apne school aur jeevan mein apnayein.',
      quote: '✨ Jai Hind! Proud to be a responsible young citizen of India.',
      cta: 'Celebrate & Learn →',
      colors: ['#fb923c', '#ffffff', '#22c55e', '#fde047']
    },
    {
      id: 'basant',
      match: function (y, m, d) { return y === 2027 && m === 2 && d === 11; },
      badge: 'Festival of Knowledge & Spring',
      emoji: '📚',
      title: 'Happy Basant Panchami!',
      sub: 'बसंत पंचमी एवं सरस्वती पूजा की शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #ca8a04 0%, #eab308 45%, #0f2a4a 100%)',
      msg: 'Maa Saraswati aap sabhi ko gyaan, buddhi, kala aur jeevan mein aage badhne ka aashirwad dein!',
      quote: '🌼 “Vidya dadati vinayam” — Knowledge brings humility and wisdom.',
      cta: 'Begin Learning →',
      colors: ['#fef08a', '#ffffff', '#fb923c', '#facc15']
    },
    {
      id: 'eid',
      match: function (y, m, d) { return y === 2027 && m === 3 && d === 10; },
      badge: 'Festival of Harmony',
      emoji: '🌙',
      title: 'Eid Mubarak!',
      sub: 'ईद-उल-फ़ितर की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #065f46 0%, #0f766e 55%, #b45309 100%)',
      msg: 'Eid ka yeh pyara din aap sabhi ke ghar mein aman, khushiyan, bhai-chara aur acchi sehat lekar aaye!',
      quote: '🤝 Sharing, kindness, and harmony make every community stronger.',
      cta: 'Continue Learning →',
      colors: ['#fde68a', '#5eead4', '#ffffff', '#fbbf24']
    },
    {
      id: 'holi',
      match: function (y, m, d) { return y === 2027 && m === 3 && d === 22; },
      badge: 'Festival of Colours',
      emoji: '🌈',
      title: 'Happy Holi!',
      sub: 'रंगों के त्योहार की शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #db2777 0%, #7c3aed 50%, #f59e0b 100%)',
      msg: 'Aapka jeevan dosti, khushiyon aur gyaan ke pyare rangon se hamesha chamakta rahe. Surakshit aur eco-friendly Holi manayein!',
      quote: '🌿 Eco Tip: Prakritik rang istemal karein aur paani bachayein.',
      cta: 'Enjoy Learning →',
      colors: ['#f472b6', '#facc15', '#34d399', '#60a5fa', '#fb923c']
    },
    {
      id: 'independence',
      match: function (y, m, d) { return m === 8 && d === 15; },
      badge: 'National Festival · 15 August',
      emoji: '🇮🇳',
      title: 'Happy Independence Day!',
      sub: 'स्वतंत्रता दिवस की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #ea580c 0%, #1e3a8a 52%, #15803d 100%)',
      msg: 'Azaadi ke is paawan din par desh ke amar senaniyon ko naman. Padhai aur mehnat se hum Bharat ko aur majboot banayenge!',
      quote: '✨ Jai Hind! Clean school, green India, bright future.',
      cta: 'Celebrate & Learn →',
      colors: ['#fb923c', '#ffffff', '#22c55e', '#fde047']
    },
    {
      id: 'rakhi',
      match: function (y, m, d) { return y === 2027 && m === 8 && d === 17; },
      badge: 'Festival of Care & Bond',
      emoji: '🧵',
      title: 'Happy Raksha Bandhan!',
      sub: 'रक्षाबंधन की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #be185d 0%, #db2777 50%, #d97706 100%)',
      msg: 'Yeh pavitra tyohar aap sabhi ke parivaar mein prem, vishwas, suraksha aur aapsi samman badhata rahe!',
      quote: '💛 Care, respect, and promise to support each other always.',
      cta: 'Continue to Site →',
      colors: ['#fde047', '#f472b6', '#ffffff', '#fb923c']
    },
    {
      id: 'teachers',
      match: function (y, m, d) { return m === 9 && d === 5; },
      badge: '5 September · Teachers’ Day',
      emoji: '🙏',
      title: 'Happy Teachers’ Day!',
      sub: 'शिक्षक दिवस की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #0f2a4a 0%, #0f766e 60%, #eab308 100%)',
      msg: 'Har us guru ko naman jo bachchon mein gyaan, sanskaar aur aatmavishwas ka deep jalate hain.',
      quote: '📚 “A good teacher inspires hope and ignites a love of learning.”',
      cta: 'Continue to AB GyanSetu →',
      colors: ['#fde047', '#5eead4', '#ffffff', '#fbbf24']
    },
    {
      id: 'hindidiwas',
      match: function (y, m, d) { return m === 9 && d === 14; },
      badge: '14 September · Hindi Diwas',
      emoji: '🪔',
      title: 'Happy Hindi Diwas!',
      sub: 'हिंदी दिवस की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #9a3412 0%, #d97706 55%, #0f2a4a 100%)',
      msg: 'Apni matribhasha aur Hindi ke shuddh, saral aur sundar prayog ko har din badhava dein!',
      quote: '✍️ “Hindi hamari pehchan hai, gaurav aur samman hai.”',
      cta: 'Explore Hindi Notes →',
      colors: ['#fde68a', '#fb923c', '#ffffff']
    },
    {
      id: 'gandhi',
      match: function (y, m, d) { return m === 10 && d === 2; },
      badge: '2 October · Gandhi Jayanti',
      emoji: '🕊️',
      title: 'Remembering Bapu & Shastri Ji',
      sub: 'गांधी जयंती एवं लाल बहादुर शास्त्री जयंती',
      grad: 'linear-gradient(135deg, #15803d 0%, #0f766e 55%, #0f2a4a 100%)',
      msg: 'Satya, ahimsa, saadgi aur swachhta ke raaste par chalkar hum ek behtar samaaj aur desh bana sakte hain.',
      quote: '🧹 Swachhta hi seva hai — keep your classroom & surroundings clean.',
      cta: 'Continue Learning →',
      colors: ['#ffffff', '#86efac', '#fde68a']
    },
    {
      id: 'dussehra',
      match: function (y, m, d) { return y === 2027 && m === 10 && d === 9; },
      badge: 'Vijayadashami',
      emoji: '🏹',
      title: 'Happy Dussehra!',
      sub: 'विजयादशमी की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #b91c1c 0%, #d97706 55%, #0f2a4a 100%)',
      msg: 'Burai par acchai ki jeet ka yeh tyohar aapko hamesha sach, sahas aur imaandari ke raaste par chalne ki prerna de!',
      quote: '✨ Real victory is choosing kindness, honesty, and hard work.',
      cta: 'Continue Learning →',
      colors: ['#fde047', '#fb923c', '#f87171', '#ffffff']
    },
    {
      id: 'diwali',
      match: function (y, m, d) { return y === 2027 && m === 10 && d === 29; },
      badge: 'Festival of Lights',
      emoji: '🪔',
      title: 'Happy Diwali!',
      sub: 'दीपावली की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #7c2d12 0%, #d97706 50%, #4338ca 100%)',
      msg: 'Is Diwali gyaan aur khushiyon ke deep jalayein. Aapka parivaar hamesha swasth, surakshit aur khushhaal rahe!',
      quote: '🌿 Eco Tip: Mitti ke diye jalayein aur dhuaan-rahit Green Diwali manayein.',
      cta: 'Celebrate & Learn →',
      colors: ['#fde047', '#fbbf24', '#fb923c', '#ffffff']
    },
    {
      id: 'children',
      match: function (y, m, d) { return m === 11 && d === 14; },
      badge: '14 November · Children’s Day',
      emoji: '🧒',
      title: 'Happy Children’s Day!',
      sub: 'बाल दिवस की ढेर सारी शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #0284c7 0%, #6366f1 55%, #ec4899 100%)',
      msg: 'Aapki muskaan, jigyasa aur sapne hi desh ka sabse sundar bhavishya hain. Hamesha haste rahiye aur naya seekhte rahiye!',
      quote: '🚀 Keep asking “Why?” — that’s how great minds grow!',
      cta: 'Start Fun Learning →',
      colors: ['#38bdf8', '#f472b6', '#fde047', '#4ade80', '#ffffff']
    },
    {
      id: 'christmas',
      match: function (y, m, d) { return m === 12 && d === 25; },
      badge: '25 December · Season’s Greetings',
      emoji: '🎄',
      title: 'Merry Christmas!',
      sub: 'क्रिसमस की हार्दिक शुभकामनाएँ',
      grad: 'linear-gradient(135deg, #166534 0%, #b91c1c 58%, #0f2a4a 100%)',
      msg: 'Joy, peace, and kindness to every student, parent, and teacher. Wishing you warm winter holidays and happy reading!',
      quote: '⭐ Best gift of the season: a good book and a helping smile.',
      cta: 'Continue Learning →',
      colors: ['#ffffff', '#fde047', '#86efac', '#fca5a5']
    }
  ];

  function getActiveFestival() {
    var params = new URLSearchParams(window.location.search);
    var previewId = params.get('fest');
    if (previewId) {
      for (var i = 0; i < FESTIVALS.length; i++) {
        if (FESTIVALS[i].id === previewId.toLowerCase()) return { fest: FESTIVALS[i], isPreview: true };
      }
    }
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    for (var j = 0; j < FESTIVALS.length; j++) {
      if (FESTIVALS[j].match(y, m, d)) {
        var todayKey = y + '-' + m + '-' + d + ':' + FESTIVALS[j].id;
        try {
          if (localStorage.getItem(STORAGE_KEY) === todayKey) return null;
        } catch (e) {}
        return { fest: FESTIVALS[j], isPreview: false, todayKey: todayKey };
      }
    }
    return null;
  }

  function injectStyles() {
    if (document.getElementById('abg-fest-style')) return;
    var css = ''
      + '#abg-fest-ov{position:fixed;inset:0;background:rgba(10,25,47,0.56);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999;opacity:0;pointer-events:none;transition:opacity .28s ease;font-family:"Segoe UI",system-ui,-apple-system,sans-serif;}'
      + '#abg-fest-ov.show{opacity:1;pointer-events:auto;}'
      + '#abg-fest-card{width:100%;max-width:390px;background:#fffdf7;border-radius:24px;overflow:hidden;position:relative;box-shadow:0 24px 60px rgba(10,25,47,.42);transform:scale(.9) translateY(16px);transition:transform .35s cubic-bezier(.22,1,.36,1);text-align:center;border:2px solid rgba(245,158,11,.38);}'
      + '#abg-fest-ov.show #abg-fest-card{transform:scale(1) translateY(0);}'
      + '#abg-fest-x{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:none;background:rgba(255,255,255,.22);color:#fff;font-size:20px;font-weight:700;line-height:1;cursor:pointer;z-index:5;display:grid;place-items:center;backdrop-filter:blur(4px);}'
      + '#abg-fest-x:hover{background:rgba(255,255,255,.36);}'
      + '#abg-fest-ban{padding:32px 20px 24px;position:relative;overflow:hidden;color:#fff;}'
      + '.abg-f-badge{display:inline-block;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.32);padding:4px 12px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;margin-bottom:10px;position:relative;z-index:2;}'
      + '.abg-f-emoji{font-size:52px;line-height:1;margin-bottom:8px;display:inline-block;position:relative;z-index:2;animation:abgFloat 2.6s ease-in-out infinite;filter:drop-shadow(0 6px 12px rgba(0,0,0,.22));}'
      + '@keyframes abgFloat{0%,100%{transform:translateY(0) scale(1);}50%{transform:translateY(-6px) scale(1.05);}}'
      + '.abg-f-title{font-size:24px;font-weight:800;line-height:1.2;position:relative;z-index:2;text-shadow:0 2px 8px rgba(0,0,0,.18);}'
      + '.abg-f-sub{font-size:13px;opacity:.92;margin-top:6px;position:relative;z-index:2;}'
      + '.abg-spark{position:absolute;opacity:.85;animation:abgFall linear infinite;pointer-events:none;top:-12px;}'
      + '@keyframes abgFall{0%{transform:translateY(-16px) rotate(0deg);opacity:0;}15%{opacity:.9;}85%{opacity:.9;}100%{transform:translateY(190px) rotate(360deg);opacity:0;}}'
      + '.abg-f-body{padding:18px 22px 20px;color:#0f2a4a;}'
      + '.abg-f-msg{font-size:14px;line-height:1.58;color:#334155;margin:0 0 12px;}'
      + '.abg-f-quote{background:#fef9c3;border-left:4px solid #f59e0b;border-radius:8px;padding:9px 12px;font-size:12.5px;color:#713f12;font-weight:600;text-align:left;margin-bottom:14px;}'
      + '.abg-f-from{font-size:12px;color:#64748b;margin-bottom:14px;}'
      + '.abg-f-from b{color:#0f2a4a;}'
      + '.abg-f-cta{width:100%;border:none;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;padding:12px 16px;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 6px 16px rgba(234,88,12,.28);}'
      + '.abg-f-cta:hover{filter:brightness(1.04);}'
      + '.abg-f-note{font-size:11px;color:#94a3b8;margin-top:9px;}';
    var style = document.createElement('style');
    style.id = 'abg-fest-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function render(info) {
    injectStyles();
    var f = info.fest;
    var now = new Date();
    var titleText = typeof f.title === 'function' ? f.title(now.getFullYear(), now.getMonth() + 1) : f.title;

    var sparksHtml = '';
    for (var i = 0; i < 16; i++) {
      var left = Math.round(Math.random() * 94 + 3);
      var dur = (2.4 + Math.random() * 2.1).toFixed(2);
      var delay = (Math.random() * 1.8).toFixed(2);
      var size = Math.round(5 + Math.random() * 4);
      var br = i % 2 === 0 ? '50%' : '2px';
      var col = f.colors[i % f.colors.length];
      sparksHtml += '<span class="abg-spark" style="left:' + left + '%;width:' + size + 'px;height:' + size + 'px;border-radius:' + br + ';background:' + col + ';animation-duration:' + dur + 's;animation-delay:' + delay + 's;"></span>';
    }

    var ov = document.createElement('div');
    ov.id = 'abg-fest-ov';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = ''
      + '<div id="abg-fest-card">'
      + '  <button id="abg-fest-x" type="button" aria-label="Close">×</button>'
      + '  <div id="abg-fest-ban" style="background:' + f.grad + ';">'
      +      sparksHtml
      + '    <div class="abg-f-badge">' + f.badge + '</div><br>'
      + '    <div class="abg-f-emoji">' + f.emoji + '</div>'
      + '    <div class="abg-f-title">' + titleText + '</div>'
      + '    <div class="abg-f-sub">' + f.sub + '</div>'
      + '  </div>'
      + '  <div class="abg-f-body">'
      + '    <p class="abg-f-msg">' + f.msg + '</p>'
      + '    <div class="abg-f-quote">' + f.quote + '</div>'
      + '    <div class="abg-f-from">Warm wishes from <b>Abhishek Prajapati</b> · <b>AB GyanSetu</b></div>'
      + '    <button class="abg-f-cta" id="abg-fest-ok" type="button">' + f.cta + '</button>'
      + '    <div class="abg-f-note">' + (info.isPreview ? 'Preview Mode (?fest=' + f.id + ')' : 'Shown once today · Happy Learning!') + '</div>'
      + '  </div>'
      + '</div>';

    document.body.appendChild(ov);

    function close() {
      ov.classList.remove('show');
      if (!info.isPreview && info.todayKey) {
        try { localStorage.setItem(STORAGE_KEY, info.todayKey); } catch (e) {}
      }
      setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 300);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    document.getElementById('abg-fest-x').addEventListener('click', close);
    document.getElementById('abg-fest-ok').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);

    setTimeout(function () { ov.classList.add('show'); }, 450);
  }

  function init() {
    var info = getActiveFestival();
    if (info) render(info);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();