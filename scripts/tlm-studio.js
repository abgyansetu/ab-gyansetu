(function () {
  'use strict';

  const SUPA_URL = 'https://jstolroyvfsomlrnigxr.supabase.co';
  const SUPA_KEY = 'sb_publishable_2p4GqebZdKxyWVnrvLmRow_YX_-u-3E';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const getClient = () => (typeof window.abGrammarClient === 'function' ? window.abGrammarClient() : null);

  // Verified topic-aligned DIY visual guide images (served locally via Cloudflare Workers Static Assets)
  const TLM_IMAGE_MAP = {
    '5|Mathematics|1': 'images/tlm/c5-math-ch1.webp',
    '5|Mathematics|2': 'images/tlm/c5-math-ch2.webp',
    '5|Mathematics|3': 'images/tlm/c5-math-ch3.webp',
    '5|Mathematics|4': 'images/tlm/c5-math-ch4.webp',
    '5|Mathematics|5': 'images/tlm/c5-math-ch5.webp',
    '5|Mathematics|6': 'images/tlm/c5-math-ch6.webp',
    '5|Mathematics|7': 'images/tlm/c5-math-ch7.webp',
    '5|Mathematics|8': 'images/tlm/c5-math-ch8.webp',
    '5|Mathematics|9': 'images/tlm/c5-math-ch9.webp',
    '5|Mathematics|10': 'images/tlm/c5-math-ch10.webp',
    '5|Mathematics|11': 'images/tlm/c5-math-ch11.webp',
    '5|Mathematics|12': 'images/tlm/c5-math-ch12.webp',
    '5|Mathematics|13': 'images/tlm/c5-math-ch13.webp',
    '5|Mathematics|14': 'images/tlm/c5-math-ch14.webp',
    '5|Mathematics|15': 'images/tlm/c5-math-ch15.webp'
  };


  // Built-in starter New NCERT Class 5 Maths Mela TLM Kits (Ch. 1-5) so TLM Studio works instantly
  const BUILTIN_TLMS = [
    {
      class_no: 5, subject: 'Mathematics', book_name: 'Maths Mela', chapter_no: 1,
      chapter_title: 'We the Travellers — I',
      printable_title: 'Indian Place-Value Arrow Cards (Ones to Ten Lakhs)',
      printable_tip: 'Overlap cards by matching the right edge to build any 5-digit or 6-digit number instantly.',
      printable_html: `
        <div class="tlm-grid-2">
          <div class="tlm-card c-blue"><b>1,00,000</b><span>1 Lakh (L)</span></div>
          <div class="tlm-card c-blue"><b>5,00,000</b><span>5 Lakhs (L)</span></div>
          <div class="tlm-card c-green"><b>10,000</b><span>1 Ten Thousand</span></div>
          <div class="tlm-card c-green"><b>40,000</b><span>4 Ten Thousands</span></div>
          <div class="tlm-card c-amber"><b>1,000</b><span>1 Thousand</span></div>
          <div class="tlm-card c-amber"><b>7,000</b><span>7 Thousands</span></div>
          <div class="tlm-card c-rose"><b>100</b><span>1 Hundred</span></div>
          <div class="tlm-card c-rose"><b>600</b><span>6 Hundreds</span></div>
          <div class="tlm-card c-violet"><b>10</b><span>1 Ten</span></div>
          <div class="tlm-card c-violet"><b>80</b><span>8 Tens</span></div>
          <div class="tlm-card c-slate"><b>1</b><span>1 One</span></div>
          <div class="tlm-card c-slate"><b>9</b><span>9 Ones</span></div>
        </div>`,
      diy_title: 'Abacus / Place-Value Slider Chart',
      diy_cost: '₹0–₹10', diy_time: '12 mins', diy_concept: 'Large Numbers & Indian Commas (3-2-2)', diy_mode: 'Pair / Class Demo',
      diy_materials: ['1 used cardboard sheet & marker', '6 narrow paper strips (0–9 written vertically)', 'Scissors & tape / glue'],
      diy_steps: ['Draw 6 columns labelled L, TTh, Th, H, T, O on the cardboard.', 'Cut 2 small horizontal slits above and below each column.', 'Slide one vertical 0–9 strip through each column.', 'Pull strips up/down to show expanded form, successor, and predecessor live.'],
      board_title: 'INDIAN PLACE VALUE CHART (L | TTh | Th | H | T | O)',
      board_cards: [
        { h: 'Comma Rule (3-2-2)', b: 'Right to left: 3 digits, then 2.<br>Example: <b>4,52,819</b>' },
        { h: 'Expanded Form', b: '4,00,000 + 50,000 + 2,000<br>+ 800 + 10 + 9' },
        { h: 'Quick Check', b: 'Which is larger:<br><b>89,999</b> or <b>1,00,000</b>?' }
      ],
      game_title: 'Build the Distance Race',
      game_text: 'Read a distance between two Indian cities (e.g., “2,45,080 m”). Groups race to assemble the exact number using place-value arrow cards and clap when done!'
    },
    {
      class_no: 5, subject: 'Mathematics', book_name: 'Maths Mela', chapter_no: 2,
      chapter_title: 'Fractions',
      printable_title: 'Colour-Coded Fraction Strips Kit (1 Whole to 1/8)',
      printable_tip: 'Place two 1/4 strips directly over one 1/2 strip to show 2/4 = 1/2 visually.',
      printable_html: `
        <div class="tlm-strip-row"><div class="tlm-strip-cell c-blue">1 Whole</div></div>
        <div class="tlm-strip-row"><div class="tlm-strip-cell c-green">1/2</div><div class="tlm-strip-cell c-green">1/2</div></div>
        <div class="tlm-strip-row"><div class="tlm-strip-cell c-amber">1/3</div><div class="tlm-strip-cell c-amber">1/3</div><div class="tlm-strip-cell c-amber">1/3</div></div>
        <div class="tlm-strip-row"><div class="tlm-strip-cell c-rose">1/4</div><div class="tlm-strip-cell c-rose">1/4</div><div class="tlm-strip-cell c-rose">1/4</div><div class="tlm-strip-cell c-rose">1/4</div></div>
        <div class="tlm-strip-row"><div class="tlm-strip-cell c-violet">1/6</div><div class="tlm-strip-cell c-violet">1/6</div><div class="tlm-strip-cell c-violet">1/6</div><div class="tlm-strip-cell c-violet">1/6</div><div class="tlm-strip-cell c-violet">1/6</div><div class="tlm-strip-cell c-violet">1/6</div></div>
        <div class="tlm-strip-row"><div class="tlm-strip-cell c-orange">1/8</div><div class="tlm-strip-cell c-orange">1/8</div><div class="tlm-strip-cell c-orange">1/8</div><div class="tlm-strip-cell c-orange">1/8</div><div class="tlm-strip-cell c-orange">1/8</div><div class="tlm-strip-cell c-orange">1/8</div><div class="tlm-strip-cell c-orange">1/8</div><div class="tlm-strip-cell c-orange">1/8</div></div>`,
      diy_title: 'Rotating Paper-Plate Fraction Wheel',
      diy_cost: '₹0–₹10', diy_time: '10 mins', diy_concept: 'Equivalent & Like Fractions', diy_mode: 'Pair / Group Activity',
      diy_materials: ['2 disposable paper plates / cardboard circles (2 colours)', 'Scissors & sketch pen', 'Paper clip or brass pin (optional)'],
      diy_steps: ['Fold one circle into halves 3 times to create 8 equal creases.', 'Draw lines on the creases and label each slice 1/8.', 'Cut one straight slit from the edge to the centre of BOTH circles.', 'Slide the two circles together and rotate to display 1/8, 2/8 (1/4), 4/8 (1/2) live.'],
      board_title: 'FRACTIONS — EQUIVALENT & COMPARISON',
      board_cards: [
        { h: 'Numerator / Denominator', b: '3 → Equal parts shaded<br>4 → Total equal parts' },
        { h: 'Equivalent Pair', b: '1/2 = 2/4 = 3/6 = 4/8<br>(Same size, more cuts)' },
        { h: 'Quick Check', b: 'Which is bigger:<br><b>1/3</b> or <b>1/6</b>? (Check strip!)' }
      ],
      game_title: 'Make a Whole Race',
      game_text: 'Call out a target like “Build 1 Whole using two different colours!” First group to match the exact length of the blue 1 Whole strip (e.g., 1/2 + 2/4) wins!'
    },
    {
      class_no: 5, subject: 'Mathematics', book_name: 'Maths Mela', chapter_no: 3,
      chapter_title: 'Angles as Turns',
      printable_title: 'Cut-Out Angle Tester & Turn Cards',
      printable_tip: 'Fold a circular paper twice to make an instant 90° Right-Angle Checker.',
      printable_html: `
        <div class="tlm-grid-2">
          <div class="tlm-card c-blue"><b>¼ Turn</b><span>Right Angle (90°) — L Shape</span></div>
          <div class="tlm-card c-green"><b>½ Turn</b><span>Straight Angle (180°)</span></div>
          <div class="tlm-card c-amber"><b>&lt; ¼ Turn</b><span>Acute Angle (Sharp Corner)</span></div>
          <div class="tlm-card c-rose"><b>&gt; ¼ Turn</b><span>Obtuse Angle (Wide Corner)</span></div>
          <div class="tlm-card c-violet"><b>¾ Turn</b><span>Reflex / 270° Clock Turn</span></div>
          <div class="tlm-card c-orange"><b>1 Full Turn</b><span>Complete Circle (360°)</span></div>
        </div>`,
      diy_title: 'Two-Strip Angle Maker (Clock Hands)',
      diy_cost: '₹0–₹5', diy_time: '5 mins', diy_concept: 'Turns as Acute, Right, Obtuse & Straight Angles', diy_mode: 'Individual / Whole Class',
      diy_materials: ['2 thick cardboard strips (or ice-cream sticks)', '1 push-pin / thread knot / split pin', 'Sketch pen for arrows'],
      diy_steps: ['Cut two equal arrow-shaped strips from scrap cardboard.', 'Poke a small hole near one end of each strip.', 'Join them loosely with a split pin or knotted thread so they rotate smoothly.', 'Hold one strip flat and rotate the second strip to act out clock turns and angles.'],
      board_title: 'ANGLES AS TURNS — CLOCK & CORNERS',
      board_cards: [
        { h: 'Right Angle (¼ Turn)', b: 'Exact “L” corner<br>Example: Book corner, 3:00 clock' },
        { h: 'Acute (&lt; ¼ Turn)', b: 'Narrower than “L”<br>Example: Open scissors, 2:00 clock' },
        { h: 'Obtuse (&gt; ¼ Turn)', b: 'Wider than “L”<br>Example: Open fan, 4:00 clock' }
      ],
      game_title: 'Simon Says: Turn Like a Clock!',
      game_text: 'Students stand facing north. Call out “Make a ¼ turn clockwise!”, “Make a ½ turn!” or “Show an acute angle with your arms!” Last student facing the right direction scores a point.'
    },
    {
      class_no: 5, subject: 'Mathematics', book_name: 'Maths Mela', chapter_no: 4,
      chapter_title: 'We the Travellers — II',
      printable_title: 'Estimation & Rounding Flashcard Set',
      printable_tip: 'Use cards to practise rounding to nearest 100 and 1,000 before exact addition/subtraction.',
      printable_html: `
        <div class="tlm-grid-2">
          <div class="tlm-card c-blue"><b>3,480 + 2,110</b><span>Estimate → 3,500 + 2,100 = 5,600</span></div>
          <div class="tlm-card c-green"><b>7,920 − 2,890</b><span>Estimate → 7,900 − 2,900 = 5,000</span></div>
          <div class="tlm-card c-amber"><b>4,050 − 1,999</b><span>Mental Trick: − 2,000 + 1</span></div>
          <div class="tlm-card c-rose"><b>6,500 + 990</b><span>Mental Trick: + 1,000 − 10</span></div>
          <div class="tlm-card c-violet"><b>12,400 − 8,600</b><span>Count-Up Strategy → 3,800</span></div>
          <div class="tlm-card c-orange"><b>Check with Inverse</b><span>Difference + Subtrahend = Minuend</span></div>
        </div>`,
      diy_title: 'Zero-Borrow Mental Number Line Strip',
      diy_cost: '₹0', diy_time: '5 mins', diy_concept: 'Compensation & Counting-Up Subtraction', diy_mode: 'Whole Class / Small Group',
      diy_materials: ['1 long strip of chart paper or old calendar back', 'Black & red sketch pens'],
      diy_steps: ['Draw a clean horizontal line with big tick marks.', 'Write benchmark jumps (+100, +1,000, −10) above curved jump arrows.', 'Use a coin or bottle cap as a “traveller token” to hop between numbers during word problems.'],
      board_title: 'SMART ADDITION & SUBTRACTION STRATEGIES',
      board_cards: [
        { h: 'Jump / Count-Up', b: '2,000 − 1,680:<br>1,680 → +20 → 1,700 → +300 → 2,000<br>Answer: <b>320</b>' },
        { h: 'Friendly Rounding', b: '+999 = +1,000 − 1<br>−99 = −100 + 1' },
        { h: 'Inverse Check', b: 'Always verify subtraction by adding back!' }
      ],
      game_title: 'Closest Estimate Wins',
      game_text: 'Flash a 5-digit sum card for 5 seconds only. Each team writes an estimate on a slate. The team closest to the actual sum without calculating on paper wins 2 points!'
    },
    {
      class_no: 5, subject: 'Mathematics', book_name: 'Maths Mela', chapter_no: 5,
      chapter_title: 'Far and Near',
      printable_title: 'Metric Conversion Staircase & Scale Cards',
      printable_tip: 'Fold and paste the staircase inside notebooks as a permanent quick-reference ruler guide.',
      printable_html: `
        <div class="tlm-grid-2">
          <div class="tlm-card c-blue"><b>1 km = 1,000 m</b><span>Distance between towns</span></div>
          <div class="tlm-card c-green"><b>1 m = 100 cm</b><span>Length of door / table</span></div>
          <div class="tlm-card c-amber"><b>1 cm = 10 mm</b><span>Thickness of coin / pencil tip</span></div>
          <div class="tlm-card c-rose"><b>½ km = 500 m</b><span>Half a kilometre walk</span></div>
          <div class="tlm-card c-violet"><b>¼ m = 25 cm</b><span>Quarter metre ribbon</span></div>
          <div class="tlm-card c-orange"><b>1.5 km = 1,500 m</b><span>1 km + 500 m</span></div>
        </div>`,
      diy_title: '1-Metre Paper Tape Measure',
      diy_cost: '₹0–₹5', diy_time: '10 mins', diy_concept: 'Real-world Estimation in cm & m', diy_mode: 'Pair Measurement Activity',
      diy_materials: ['Used newspaper/chart strips glued to 100 cm length', 'Standard 15 cm/30 cm school ruler & marker'],
      diy_steps: ['Tape strips together to make one sturdy 100 cm strip.', 'Mark every 10 cm clearly (10, 20, 30... 100 cm = 1 m).', 'Highlight 25 cm (¼ m) and 50 cm (½ m) with a bright colour.', 'Use the strip to measure classroom desk width, blackboard, and arm-span.'],
      board_title: 'FAR & NEAR — METRIC LENGTH CONVERSION',
      board_cards: [
        { h: 'Big → Small (Multiply)', b: 'km → m (× 1,000)<br>m → cm (× 100)<br>cm → mm (× 10)' },
        { h: 'Small → Big (Divide)', b: 'mm → cm (÷ 10)<br>cm → m (÷ 100)<br>m → km (÷ 1,000)' },
        { h: 'Quick Check', b: '3 m 45 cm = <b>345 cm</b>' }
      ],
      game_title: 'Estimate Before You Measure!',
      game_text: 'Point to 3 classroom objects (bench, window, pencil). Teams write their estimate in cm/m first, then measure with the 1-metre paper tape. Lowest error gap wins!'
    }
  ];


  const CHAPTER_TITLES_M5 = {
    1:'We the Travellers — I',2:'Fractions',3:'Angles as Turns',4:'We the Travellers — II',5:'Far and Near',
    6:'The Dairy Farm',7:'Shapes and Patterns',8:'Weight and Capacity',9:'Coconut Farm',10:'Symmetrical Designs',
    11:'Grandmother’s Quilt',12:'Racing Seconds',13:'Animal Jumps',14:'Maps and Locations',15:'Data Through Pictures'
  };
  function buildFromLpData() {
    const out = [];
    const data = window.AB_LP_DATA || {};
    Object.keys(data).forEach(k => {
      const [clsStr, subj, chStr] = k.split('|');
      const d = data[k];
      if (!d || !d.tlm) return;
      const cls = Number(clsStr), ch = Number(chStr);
      const t = d.tlm;
      const cards = (d.concepts || []).slice(0, 4).map((c, idx) =>
        `<div class="tlm-card c-${['blue','green','amber','rose'][idx%4]}"><b>Concept ${idx+1}</b><span>${esc(c)}</span></div>`
      ).join('');
      out.push({
        class_no: cls, subject: subj, book_name: 'Maths Mela', chapter_no: ch,
        chapter_title: CHAPTER_TITLES_M5[ch] || `Chapter ${ch}`,
        printable_title: t.name,
        printable_tip: t.use || '',
        printable_html: `<div class="tlm-grid-2">${cards}</div>`,
        diy_title: t.name,
        diy_cost: t.cost || '₹0–₹10',
        diy_time: t.time || '10 mins',
        diy_concept: (d.concepts && d.concepts[0]) || '',
        diy_mode: 'Group / Whole Class',
        diy_materials: String(t.materials || '').split(',').map(s => s.trim()).filter(Boolean),
        diy_steps: [t.make || '', t.use || ''].filter(Boolean),
        board_title: `${CHAPTER_TITLES_M5[ch] || 'Chapter ' + ch} — Key Visuals`,
        board_cards: (d.concepts || []).slice(0, 3).map((c, i) => ({ h: `Key Idea ${i+1}`, b: esc(c) })),
        game_title: (String(t.game || '').split('—')[0] || 'Classroom Activity').trim(),
        game_text: t.game || ''
      });
    });
    return out;
  }

  let allTlms = [];
  function seedMerged() {
    const map = new Map();
    buildFromLpData().forEach(t => map.set(`${t.class_no}|${t.subject}|${t.chapter_no}`, t));
    BUILTIN_TLMS.forEach(t => map.set(`${t.class_no}|${t.subject}|${t.chapter_no}`, t));
    allTlms = [...map.values()].sort((a, b) => a.class_no - b.class_no || a.subject.localeCompare(b.subject) || a.chapter_no - b.chapter_no);
  }
  seedMerged();
  let currentTlm = null;
  let loadedFromDb = false;

  async function loadTlms() {
    if (loadedFromDb) return;
    let rows = null;
    try {
      const client = getClient();
      if (client) {
        const { data, error } = await client
          .from('ncert_tlm')
          .select('*')
          .eq('is_published', true)
          .order('class_no', { ascending: true })
          .order('subject', { ascending: true })
          .order('chapter_no', { ascending: true });
        if (!error && data && data.length) rows = data;
      }
    } catch (_) {}

    if (!rows) {
      try {
        const res = await fetch(`${SUPA_URL}/rest/v1/ncert_tlm?select=*&is_published=eq.true&order=class_no.asc,subject.asc,chapter_no.asc`, {
          headers: { apikey: SUPA_KEY, Authorization: `Bearer ${SUPA_KEY}` }
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length) rows = data;
        }
      } catch (_) {}
    }

    if (rows && rows.length) {
      // Merge DB rows over built-in starters by (class_no, subject, chapter_no)
      const map = new Map();
      BUILTIN_TLMS.forEach(t => map.set(`${t.class_no}|${t.subject}|${t.chapter_no}`, t));
      rows.forEach(t => map.set(`${t.class_no}|${t.subject}|${t.chapter_no}`, t));
      allTlms = [...map.values()].sort((a, b) => a.class_no - b.class_no || a.subject.localeCompare(b.subject) || a.chapter_no - b.chapter_no);
      loadedFromDb = true;
    }
    populateClasses();
    const badge = $('tlmLoadedBadge');
    if (badge) badge.textContent = `${allTlms.length} TLM kits ready`;
    const status = $('tlmLoadStatus');
    if (status) status.textContent = `${allTlms.length} New NCERT TLM kits ready.`;
  }

  function populateClasses() {
    const sel = $('tlmClassSel');
    if (!sel) return;
    const prev = sel.value;
    const classes = [...new Set(allTlms.map(t => Number(t.class_no)))].sort((a, b) => a - b);
    sel.innerHTML = '<option value="">— Select Class —</option>' + classes.map(c => `<option value="${c}">Class ${c}</option>`).join('');
    if (prev && classes.includes(Number(prev))) sel.value = prev;
    else if (classes.length === 1) {
      sel.value = String(classes[0]);
      populateSubjects();
    }
  }

  function populateSubjects() {
    const cls = Number($('tlmClassSel')?.value || 0);
    const subjSel = $('tlmSubjectSel');
    const chSel = $('tlmChapterSel');
    if (!subjSel || !chSel) return;
    const subs = [...new Set(allTlms.filter(t => Number(t.class_no) === cls).map(t => t.subject))];
    subjSel.innerHTML = '<option value="">— Select Subject —</option>' + subs.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
    chSel.innerHTML = '<option value="">— Select Chapter —</option>';
    if (subs.length === 1) {
      subjSel.value = subs[0];
      populateChapters();
    }
  }

  function populateChapters() {
    const cls = Number($('tlmClassSel')?.value || 0);
    const subj = $('tlmSubjectSel')?.value || '';
    const chSel = $('tlmChapterSel');
    if (!chSel) return;
    const chs = allTlms.filter(t => Number(t.class_no) === cls && t.subject === subj);
    chSel.innerHTML = '<option value="">— Select Chapter —</option>' + chs.map(t => `<option value="${t.chapter_no}">Ch. ${t.chapter_no} — ${esc(t.chapter_title)}</option>`).join('');
    if (chs.length && !chSel.value) {
      chSel.value = String(chs[0].chapter_no);
    }
  }

  function showTlm() {
    const cls = Number($('tlmClassSel')?.value || 0);
    const subj = $('tlmSubjectSel')?.value || '';
    const chNo = Number($('tlmChapterSel')?.value || 0);
    const t = allTlms.find(x => Number(x.class_no) === cls && x.subject === subj && Number(x.chapter_no) === chNo);
    if (!t) {
      alert('Please select Class, Subject, and Chapter first.');
      return;
    }
    currentTlm = t;
    const mats = Array.isArray(t.diy_materials) ? t.diy_materials : [];
    const steps = Array.isArray(t.diy_steps) ? t.diy_steps : [];
    const bCards = Array.isArray(t.board_cards) ? t.board_cards : [];

    const out = $('tlmPreview');
    if (out) {
      out.innerHTML = `
        <div class="tlm-out-head">
          <div>
            <span class="tlm-tag">Class ${esc(t.class_no)} · ${esc(t.subject)}${t.book_name ? ' (' + esc(t.book_name) + ')' : ''}</span>
            <h2>Ch. ${esc(t.chapter_no)}: ${esc(t.chapter_title)}</h2>
          </div>
          <button id="tlmPrintSheetBtn" type="button" class="nn-btn gold">🖨 Print A4 Cut-Out Sheet</button>
        </div>

        ${(() => {
          const imgSrc = t.image_url || TLM_IMAGE_MAP[`${t.class_no}|${t.subject}|${t.chapter_no}`] || '';
          if (!imgSrc) return '';
          return `
        <div class="tlm-sec-card" id="tlmVisualCard">
          <div class="tlm-sec-top"><h3>🖼 Visual Guide — How It Looks When Made</h3><span class="tlm-pill green">Step-by-Step Idea</span></div>
          <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;padding:10px;text-align:center;">
            <a href="${esc(imgSrc)}" target="_blank" rel="noopener" title="Tap to open full-size image">
              <img src="${esc(imgSrc)}" alt="DIY TLM Visual Guide for ${esc(t.chapter_title)}" style="width:100%;max-width:760px;height:auto;border-radius:8px;display:block;margin:0 auto;" onerror="this.closest('#tlmVisualCard').style.display='none';">
            </a>
            <div style="font-size:12px;color:#475569;margin-top:6px;">Tap the image to zoom in or save for reference while crafting this TLM.</div>
          </div>
        </div>`;
        })()}

        <div class="tlm-sec-card">
          <div class="tlm-sec-top"><h3>🖨 1. Printable Cut-Out TLM: ${esc(t.printable_title)}</h3><span class="tlm-pill">A4 Ready · Cut &amp; Use</span></div>
          <div class="tlm-sheet">
            <div class="tlm-sheet-bar"><strong>AB GYANSETU · Class ${esc(t.class_no)} ${esc(t.subject)} — Ch. ${esc(t.chapter_no)}</strong><span>✂ Cut along dashed lines</span></div>
            ${t.printable_html || ''}
            <div class="tlm-sheet-foot"><span><b>Tip:</b> ${esc(t.printable_tip || '')}</span><span>Prepared by ABHISHEK PRAJAPATI</span></div>
          </div>
        </div>

        <div class="tlm-sec-card">
          <div class="tlm-sec-top"><h3>🛠 2. DIY Low-Cost Model: ${esc(t.diy_title)}</h3><span class="tlm-pill green">Zero / Low Cost</span></div>
          <div class="tlm-meta-pills">
            <span>💰 Cost: ${esc(t.diy_cost || '₹0–₹10')}</span>
            <span>⏱ Time: ${esc(t.diy_time || '10 mins')}</span>
            <span>🎯 ${esc(t.diy_concept || '')}</span>
            <span>👥 ${esc(t.diy_mode || 'Group')}</span>
          </div>
          <div class="tlm-two-col">
            <div class="tlm-sub-box"><h4>Materials Needed</h4><ul>${mats.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>
            <div class="tlm-sub-box"><h4>Step-by-Step Making</h4><ol>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
          </div>
        </div>

        <div class="tlm-sec-card">
          <div class="tlm-sec-top"><h3>🧑‍🏫 3. Blackboard Visual &amp; 5-Minute Group Activity</h3><span class="tlm-pill amber">NEP 2020 · Activity Based</span></div>
          <div class="tlm-board">
            <div class="tlm-board-title">${esc(t.board_title || t.chapter_title)}</div>
            <div class="tlm-board-grid">${bCards.map(c => `<div class="tlm-board-card"><b>${esc(c.h)}</b><br>${c.b}</div>`).join('')}</div>
          </div>
          <div class="tlm-game"><strong>🎲 5-Min Game — “${esc(t.game_title || 'Classroom Challenge')}”:</strong> ${esc(t.game_text || '')}</div>
        </div>
      `;
      out.hidden = false;
      $('tlmPrintSheetBtn')?.addEventListener('click', printSheet);
    }
    if ($('tlmEmptyState')) $('tlmEmptyState').hidden = true;
    if ($('tlmPrintTopBtn')) $('tlmPrintTopBtn').hidden = false;
  }

  function printSheet() {
    if (!currentTlm) {
      showTlm();
      if (!currentTlm) return;
    }
    const t = currentTlm;
    const win = window.open('', '_blank', 'width=960,height=720');
    if (!win) {
      alert('Please allow pop-ups to print the A4 TLM sheet.');
      return;
    }
    win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(t.printable_title)}</title>
    <style>
      @page{size:A4 portrait;margin:10mm}
      *{box-sizing:border-box}
      body{font-family:Arial,sans-serif;margin:0;color:#0f172a;background:#fff}
      .tlm-sheet{border:2px dashed #1e293b;border-radius:10px;padding:16px}
      .tlm-sheet-bar{display:flex;justify-content:space-between;font-size:12px;border-bottom:1px solid #cbd5e1;padding-bottom:8px;margin-bottom:12px}
      .tlm-sheet-foot{display:flex;justify-content:space-between;font-size:11px;color:#334155;margin-top:12px;border-top:1px solid #e2e8f0;padding-top:8px}
      .tlm-strip-row{display:flex;width:100%;margin-bottom:10px;border:1.5px dashed #1e293b;border-radius:6px;overflow:hidden}
      .tlm-strip-cell{flex:1;text-align:center;padding:16px 4px;font-weight:800;font-size:15px;border-right:1.5px dashed #1e293b}
      .tlm-strip-cell:last-child{border-right:none}
      .tlm-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .tlm-card{border:2px dashed #1e293b;border-radius:8px;padding:18px 12px;text-align:center;page-break-inside:avoid}
      .tlm-card b{display:block;font-size:20px;margin-bottom:4px}
      .tlm-card span{font-size:12.5px;color:#334155}
      .c-blue{background:#dbeafe}.c-green{background:#dcfce7}.c-amber{background:#fef3c7}.c-rose{background:#ffe4e6}.c-violet{background:#ede9fe}.c-orange{background:#ffedd5}.c-slate{background:#f1f5f9}
    </style></head><body>
    <div class="tlm-sheet">
      <div class="tlm-sheet-bar"><strong>AB GYANSETU · ${esc(t.printable_title)} (Class ${esc(t.class_no)} ${esc(t.subject)} Ch. ${esc(t.chapter_no)})</strong><span>✂ Cut along dashed lines</span></div>
      ${t.printable_html || ''}
      <div class="tlm-sheet-foot"><span><b>Classroom Tip:</b> ${esc(t.printable_tip || '')}</span><span>Prepared by ABHISHEK PRAJAPATI</span></div>
    </div>
    <script>window.onload=()=>setTimeout(()=>window.print(),250);</script>
    </body></html>`);
    win.document.close();
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!$('tlmPanel')) return;
    window.abRefreshTlmLibrary = () => { seedMerged(); populateClasses(); loadTlms(); };
    populateClasses();
    const badge = $('tlmLoadedBadge');
    if (badge) badge.textContent = `${allTlms.length} TLM kits ready`;
    loadTlms();
    $('tlmClassSel')?.addEventListener('change', populateSubjects);
    $('tlmSubjectSel')?.addEventListener('change', populateChapters);
    $('tlmGenerateBtn')?.addEventListener('click', showTlm);
    $('tlmPrintTopBtn')?.addEventListener('click', printSheet);

    // Tab switching inside Teacher's Corner
    const tabLp = $('tcTabLp');
    const tabTlm = $('tcTabTlm');
    const pLp = $('lpPanel');
    const pTlm = $('tlmPanel');
    const switchTab = (mode) => {
      if (!pLp || !pTlm || !tabLp || !tabTlm) return;
      const isTlm = mode === 'tlm';
      pLp.hidden = isTlm;
      pTlm.hidden = !isTlm;
      tabLp.classList.toggle('active', !isTlm);
      tabTlm.classList.toggle('active', isTlm);
      if (isTlm) loadTlms();
    };
    tabLp?.addEventListener('click', () => switchTab('lp'));
    tabTlm?.addEventListener('click', () => switchTab('tlm'));
    document.querySelectorAll('[data-open-tlm="1"]').forEach(el => {
      el.addEventListener('click', () => switchTab('tlm'));
    });
    if (location.hash === '#tlm') switchTab('tlm');
  });
})();
