(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const PASSAGES = [
    {
      level: 'Level 1 · Simple Sentences (Class 1)',
      lang: 'EN',
      title: 'The Red Ball',
      text: 'Sam has a big red ball. He goes to the park. His dog runs with him. Sam kicks the ball high. The dog brings it back. They play and laugh till the sun sets.',
      qs: ['What colour is Sam\'s ball?', 'Where does Sam go?', 'Who runs with Sam?']
    },
    {
      level: 'Level 1 · सरल वाक्य (कक्षा 1)',
      lang: 'HI',
      title: 'मेरा घर',
      text: 'मेरा घर बहुत साफ है। घर के आगे एक छोटा बगीचा है। वहाँ लाल और पीले फूल खिलते हैं। रोज़ सुबह चिड़िया आती है और गाना गाती है। मुझे अपना घर बहुत पसंद है।',
      qs: ['घर के आगे क्या है?', 'बगीचे में कौन से फूल हैं?', 'सुबह कौन गाना गाती है?']
    },
    {
      level: 'Level 2 · Short Story (Class 2–3)',
      lang: 'EN',
      title: 'The Sharing Lunchbox',
      text: 'Meera opened her lunchbox at school. She had two warm parathas and sweet mango pickle. Her friend Raju forgot his tiffin at home. Meera smiled and shared one paratha with him. Both friends ate happily and thanked each other. Sharing makes every meal taste even better.',
      qs: ['What did Meera bring in her lunchbox?', 'Why was Raju sad?', 'What lesson do we learn from Meera?']
    },
    {
      level: 'Level 2 · छोटी कहानी (कक्षा 2–3)',
      lang: 'HI',
      title: 'मेहनती चींटी',
      text: 'एक छोटी चींटी रोज़ सुबह दाना ढूँढने निकलती थी। एक दिन उसे रास्ते में एक बड़ा लड्डू का टुकड़ा मिला। उसने अपनी सहेलियों को बुलाया। सबने मिलकर वह टुकड़ा अपने घर पहुँचा दिया। सच ही कहा गया है, एकता में बहुत शक्ति होती है।',
      qs: ['चींटी रोज़ सुबह क्या करती थी?', 'उसे रास्ते में क्या मिला?', 'इस कहानी से क्या शिक्षा मिलती है?']
    },
    {
      level: 'Level 3 · Reading Fluency (Class 4–5)',
      lang: 'EN',
      title: 'A Drop of Rain',
      text: 'High up in a grey cloud lived a tiny drop of rain named Neelu. She looked down at the dry green fields and thirsty birds below. When the cool breeze blew, Neelu leaped down happily with thousands of friends. She landed gently on a mango leaf, slid into the soft soil, and helped a tiny seed wake up into a strong green sprout.',
      qs: ['Where did Neelu live?', 'Why did the fields need rain?', 'How did Neelu help the seed?']
    }
  ];

  const MATRA_DATA = [
    { name: 'अ (कोई मात्रा नहीं)', ex: 'कमल, महल, सड़क, बचपन, अदरक' },
    { name: 'आ ( ा )', ex: 'आम, राजा, ताला, गाजर, टमाटर' },
    { name: 'इ ( ि )', ex: 'दिन, किताब, सितार, चिड़िया, किसान' },
    { name: 'ई ( ी )', ex: 'दीदी, नदी, खीर, मछली, पपीता' },
    { name: 'उ ( ु )', ex: 'सुख, गुलाब, कछुआ, दुकान, सुबह' },
    { name: 'ऊ ( ू )', ex: 'फूल, सूरज, आलू, तराजू, कबूतर' },
    { name: 'ए ( े )', ex: 'सेब, केला, मेला, रेलगाड़ी, सवेरा' },
    { name: 'ऐ ( ै )', ex: 'पैर, थैला, मैदान, सैनिक, बैलगाड़ी' },
    { name: 'ओ ( ो )', ex: 'मोर, तोता, कोयल, ढोलक, सरोवर' },
    { name: 'औ ( ौ )', ex: 'पौधा, नौका, खिलौना, मौसम, कचौरी' }
  ];

  const LAKSHYA_DATA = {
    'Balvatika': [
      'Recognises letters & sounds of own language (oral + visual)',
      'Reads simple 2-letter words with pictures',
      'Counts objects up to 10 accurately',
      'Identifies basic shapes (circle, square, triangle) & compares big/small'
    ],
    'Class 1': [
      'Reads simple 2–3 word sentences with comprehension',
      'Writes familiar words and short sentences neatly',
      'Reads and writes numbers up to 99',
      'Performs simple single-digit addition & subtraction (up to 20)'
    ],
    'Class 2': [
      'Reads short age-appropriate stories (45–60 words/minute) with meaning',
      'Writes 3–4 simple sentences on a familiar topic',
      'Reads and writes numbers up to 999',
      'Solves 2-digit addition & subtraction word problems'
    ],
    'Class 3': [
      'Reads fluently at 60+ words/minute and answers comprehension questions',
      'Writes a short paragraph (5–6 sentences) with punctuation',
      'Reads and writes numbers up to 9,999 with place value',
      'Multiplies and divides simple numbers in daily life contexts'
    ]
  };

  let timerId = null;
  let secondsLeft = 60;
  let activePassage = PASSAGES[0];
  let mmScore = 0;
  let mmTotal = 0;
  let mmCurrentAns = null;

  function renderReading() {
    const sel = $('flnPassageSelect');
    if (sel && !sel.options.length) {
      PASSAGES.forEach((p, idx) => {
        const opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = `${p.level} — ${p.title}`;
        sel.appendChild(opt);
      });
    }
    const idx = Number(sel?.value || 0);
    activePassage = PASSAGES[idx] || PASSAGES[0];
    if ($('flnPassageTitle')) $('flnPassageTitle').textContent = activePassage.title;
    if ($('flnPassageMeta')) $('flnPassageMeta').textContent = `${activePassage.level} · ${activePassage.text.trim().split(/\s+/).length} words`;
    if ($('flnPassageText')) $('flnPassageText').textContent = activePassage.text;
    const qsEl = $('flnPassageQs');
    if (qsEl) {
      qsEl.innerHTML = activePassage.qs.map((q, i) => `<li><b>Q${i + 1}.</b> ${q}</li>`).join('');
    }
    resetTimer();
  }

  function resetTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    secondsLeft = 60;
    if ($('flnTimerDisplay')) $('flnTimerDisplay').textContent = '01:00';
    if ($('flnTimerBtn')) $('flnTimerBtn').textContent = '▶ Start 1-Min Timer';
    if ($('flnWpmResult')) $('flnWpmResult').textContent = '';
  }

  function toggleTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
      const elapsed = 60 - secondsLeft;
      if (elapsed > 0 && $('flnWpmResult')) {
        const words = activePassage.text.trim().split(/\s+/).length;
        const wpm = Math.round((words / elapsed) * 60);
        $('flnWpmResult').textContent = `Finished in ${elapsed}s · Approx. speed: ${wpm} words/min!`;
      }
      if ($('flnTimerBtn')) $('flnTimerBtn').textContent = '▶ Start 1-Min Timer';
      return;
    }
    if (secondsLeft <= 0) secondsLeft = 60;
    if ($('flnTimerBtn')) $('flnTimerBtn').textContent = '⏹ Stop & Check WPM';
    timerId = setInterval(() => {
      secondsLeft--;
      const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
      const s = String(secondsLeft % 60).padStart(2, '0');
      if ($('flnTimerDisplay')) $('flnTimerDisplay').textContent = `${m}:${s}`;
      if (secondsLeft <= 0) {
        clearInterval(timerId);
        timerId = null;
        if ($('flnTimerBtn')) $('flnTimerBtn').textContent = '▶ Start 1-Min Timer';
        if ($('flnWpmResult')) $('flnWpmResult').textContent = 'Time up! Great reading practice.';
      }
    }, 1000);
  }

  function renderMatra() {
    const grid = $('flnMatraGrid');
    if (!grid || grid.dataset.ready) return;
    grid.innerHTML = MATRA_DATA.map(m =>
      `<div class="fln-matra-card"><b>${m.name}</b><span>${m.ex}</span></div>`
    ).join('');
    grid.dataset.ready = '1';
  }

  function nextMentalMath() {
    const type = $('flnMathType')?.value || 'mix';
    const pick = type === 'mix' ? ['add', 'sub', 'mul', 'cmp', 'pv'][Math.floor(Math.random() * 5)] : type;
    let q = '', ans = '';
    if (pick === 'add') {
      const a = 12 + Math.floor(Math.random() * 78), b = 8 + Math.floor(Math.random() * 59);
      q = `${a} + ${b} = ?`; ans = String(a + b);
    } else if (pick === 'sub') {
      const a = 40 + Math.floor(Math.random() * 60), b = 10 + Math.floor(Math.random() * 35);
      q = `${a} − ${b} = ?`; ans = String(a - b);
    } else if (pick === 'mul') {
      const a = 2 + Math.floor(Math.random() * 11), b = 2 + Math.floor(Math.random() * 9);
      q = `${a} × ${b} = ?`; ans = String(a * b);
    } else if (pick === 'cmp') {
      const a = 100 + Math.floor(Math.random() * 899), b = 100 + Math.floor(Math.random() * 899);
      q = `Compare (<, >, =):  ${a}  ___  ${b}`;
      ans = a < b ? '<' : (a > b ? '>' : '=');
    } else {
      const n = 1000 + Math.floor(Math.random() * 8999);
      const digit = String(n)[1];
      q = `Place value of ${digit} in ${n.toLocaleString('en-IN')}?`;
      ans = String(Number(digit) * 100);
    }
    mmCurrentAns = ans;
    if ($('flnMathQuestion')) $('flnMathQuestion').textContent = q;
    if ($('flnMathInput')) { $('flnMathInput').value = ''; $('flnMathInput').focus(); }
    if ($('flnMathFeedback')) $('flnMathFeedback').textContent = '';
  }

  function checkMentalMath() {
    const val = ($('flnMathInput')?.value || '').trim().replace(/,/g, '');
    if (!val || mmCurrentAns === null) return;
    mmTotal++;
    const ok = val === mmCurrentAns;
    if (ok) mmScore++;
    if ($('flnMathFeedback')) {
      $('flnMathFeedback').innerHTML = ok
        ? `<span style="color:#15803d;font-weight:800">✓ Correct! Answer: ${mmCurrentAns}</span>`
        : `<span style="color:#b91c1c;font-weight:800">✗ Try next — Correct answer: ${mmCurrentAns}</span>`;
    }
    if ($('flnMathScore')) $('flnMathScore').textContent = `Score: ${mmScore} / ${mmTotal}`;
  }

  function renderLakshya() {
    const box = $('flnLakshyaBox');
    if (!box || box.dataset.ready) return;
    box.innerHTML = Object.entries(LAKSHYA_DATA).map(([cls, items]) => `
      <div class="fln-lakshya-card">
        <h3>${cls}</h3>
        ${items.map((it, i) => `<label class="fln-chk"><input type="checkbox" data-k="${cls}-${i}"> <span>${it}</span></label>`).join('')}
      </div>
    `).join('');
    box.dataset.ready = '1';
  }

  function printLakshya() {
    const school = ($('flnSchoolName')?.value || '').trim() || 'Primary School';
    const student = ($('flnStudentName')?.value || '').trim() || '_____________________';
    const win = window.open('', '_blank');
    if (!win) { alert('Please allow pop-ups to print the NIPUN Lakshya Tracker.'); return; }
    const rows = Object.entries(LAKSHYA_DATA).map(([cls, items]) =>
      `<h3 style="background:#eef6fc;border-left:4px solid #1e3a4c;padding:4px 8px;margin:10px 0 4px;font-size:10.5pt;color:#1e3a4c">${cls}</h3>` +
      `<table style="width:100%;border-collapse:collapse;font-size:9pt"><thead><tr><th style="width:70%;background:#1e3a4c;color:#fff;padding:5px;border:1px solid #1e3a4c;text-align:left">NIPUN Lakshya Competency</th><th style="width:15%;background:#1e3a4c;color:#fff;padding:5px;border:1px solid #1e3a4c">Achieved</th><th style="width:15%;background:#1e3a4c;color:#fff;padding:5px;border:1px solid #1e3a4c">In Progress</th></tr></thead><tbody>` +
      items.map(it => `<tr><td style="padding:5px;border:1px solid #cbd5e1;text-align:left">${it}</td><td style="padding:5px;border:1px solid #cbd5e1;text-align:center">☐</td><td style="padding:5px;border:1px solid #cbd5e1;text-align:center">☐</td></tr>`).join('') +
      `</tbody></table>`
    ).join('');
    win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>NIPUN Lakshya Tracker</title>
    <style>@page{size:A4 portrait;margin:12mm}body{font-family:Arial,sans-serif;color:#1e293b;margin:0}h1{text-align:center;color:#1e3a4c;font-size:16pt;margin:0 0 4px}.meta{text-align:center;font-size:9.5pt;color:#475569;margin-bottom:10px;border-bottom:2px solid #b89b67;padding-bottom:8px}</style>
    </head><body><h1>NIPUN Bharat — FLN Lakshya Tracker</h1><div class="meta"><b>School:</b> ${school} &nbsp;|&nbsp; <b>Student:</b> ${student} &nbsp;|&nbsp; <b>Prepared on:</b> AB GyanSetu</div>${rows}<p style="margin-top:16px;font-size:9pt"><b>Teacher Signature:</b> ___________________ &nbsp;&nbsp;&nbsp; <b>Parent Signature:</b> ___________________</p><script>window.onload=()=>setTimeout(()=>window.print(),300);<\/script></body></html>`);
    win.document.close();
  }

  function wireTabs() {
    document.querySelectorAll('[data-fln-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-fln-tab');
        document.querySelectorAll('[data-fln-tab]').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.fln-panel').forEach(p => { p.hidden = p.id !== target; });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!$('flnPage')) return;
    wireTabs();
    renderReading();
    renderMatra();
    nextMentalMath();
    renderLakshya();

    $('flnPassageSelect')?.addEventListener('change', renderReading);
    $('flnTimerBtn')?.addEventListener('click', toggleTimer);
    $('flnTimerReset')?.addEventListener('click', resetTimer);
    $('flnMathCheck')?.addEventListener('click', checkMentalMath);
    $('flnMathNext')?.addEventListener('click', nextMentalMath);
    $('flnMathType')?.addEventListener('change', nextMentalMath);
    $('flnMathInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkMentalMath(); });
    $('flnPrintLakshya')?.addEventListener('click', printLakshya);
  });
})();
