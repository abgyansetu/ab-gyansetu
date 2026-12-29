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
    '5|Mathematics|15': 'images/tlm/c5-math-ch15.webp',
    '5|English|1': 'images/tlm/c5-eng-ch1.webp',
    '5|English|2': 'images/tlm/c5-eng-ch2.webp',
    '5|English|3': 'images/tlm/c5-eng-ch3.webp',
    '5|English|4': 'images/tlm/c5-eng-ch4.webp',
    '5|English|5': 'images/tlm/c5-eng-ch5.webp',
    '5|English|6': 'images/tlm/c5-eng-ch6.webp',
    '5|English|7': 'images/tlm/c5-eng-ch7.webp',
    '5|English|8': 'images/tlm/c5-eng-ch8.webp',
    '5|English|9': 'images/tlm/c5-eng-ch9.webp',
    '5|English|10': 'images/tlm/c5-eng-ch10.webp',
    '5|Hindi|1': 'images/tlm/c5-hin-ch1.webp',
    '5|Hindi|2': 'images/tlm/c5-hin-ch2.webp',
    '5|Hindi|3': 'images/tlm/c5-hin-ch3.webp',
    '5|Hindi|4': 'images/tlm/c5-hin-ch4.webp',
    '5|Hindi|5': 'images/tlm/c5-hin-ch5.webp',
    '5|Hindi|6': 'images/tlm/c5-hin-ch6.webp',
    '5|Hindi|7': 'images/tlm/c5-hin-ch7.webp',
    '5|Hindi|8': 'images/tlm/c5-hin-ch8.webp',
    '5|Hindi|9': 'images/tlm/c5-hin-ch9.webp',
    '5|Hindi|10': 'images/tlm/c5-hin-ch10.webp',
    '5|Hindi|11': 'images/tlm/c5-hin-ch11.webp',
    '5|Hindi|12': 'images/tlm/c5-hin-ch12.webp'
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
    },
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 1, "chapter_title": "Papa's Spectacles", "printable_title": "Preposition Flashcards & 4-Panel Story Strip", "printable_tip": "Print on A4, cut along the borders, and reuse for speaking games and past-tense writing.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>IN</b><span>in the box / pocket</span></div><div class=\"tlm-card c-amber\"><b>ON</b><span>on the chair / head</span></div><div class=\"tlm-card c-rose\"><b>UNDER</b><span>under the chair / table</span></div><div class=\"tlm-card c-green\"><b>NEAR</b><span>near the window</span></div><div class=\"tlm-card c-violet\"><b>BEHIND</b><span>behind the newspaper</span></div><div class=\"tlm-card c-slate\"><b>a pair of ___ is</b><span>spectacles are</span></div></div>", "diy_title": "Paper Spectacles Headband + Preposition Box", "diy_cost": "₹0–₹10", "diy_time": "10 mins", "diy_concept": "Recitation, Prepositions & Spelling", "diy_mode": "Pair / Role-Play", "diy_materials": ["Old cardboard & tape", "1 empty shoebox & 1 small cube", "2 paper envelopes (CORRECT / FIX ME)"], "diy_steps": ["Cut a cardboard spectacles headband for role-play.", "Cover the shoebox and label it PREPOSITIONS.", "Paste 2 envelopes on chart paper for CORRECT vs FIX ME spelling sort.", "Move the cube around the box and ask kids to say full English sentences."], "board_title": "PAPA'S SPECTACLES — QUICK GRAMMAR BOARD", "board_cards": [{"h": "Position Words", "b": "in, on, under, near, behind"}, {"h": "is / are Trick", "b": "spectacles <b>are</b> | a pair of spectacles <b>is</b>"}, {"h": "Past Tense", "b": "search → <b>searched</b> | say → <b>said</b>"}], "game_title": "Where Are Papa's Glasses?", "game_text": "Hide the paper glasses in the classroom. Classmates ask aloud using in/on/under/near until they find them!"},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 2, "chapter_title": "Gone with the Scooter", "printable_title": "Past Tense Verb Match Cards (Present → Past)", "printable_tip": "Cut each card in half so students can pair the present verb with its past form.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>go → went</b><span>went to the park</span></div><div class=\"tlm-card c-green\"><b>fly → flew</b><span>flew into the basket</span></div><div class=\"tlm-card c-amber\"><b>catch → caught</b><span>caught the ball</span></div><div class=\"tlm-card c-rose\"><b>laugh → laughed</b><span>laughed aloud</span></div><div class=\"tlm-card c-violet\"><b>find → found</b><span>found a hockey ball</span></div><div class=\"tlm-card c-slate\"><b>hit → hit</b><span>hit the ball hard</span></div></div>", "diy_title": "Cardboard Scooter Road Mat & Safety Pockets", "diy_cost": "₹0–₹15", "diy_time": "12 mins", "diy_concept": "Past Tense Verbs & Road Safety", "diy_mode": "Group Race", "diy_materials": ["Cardboard scooter cut-out", "Chart paper road mat", "2 pockets: SAFE / UNSAFE"], "diy_steps": ["Draw a curved road mat with STOP, TURN, SLOW cards.", "Place the cardboard scooter to retell the funny ending.", "Sort road habit cards into SAFE and UNSAFE pockets."], "board_title": "GONE WITH THE SCOOTER — VERB & VALUE BOARD", "board_cards": [{"h": "Past Tense", "b": "find → found | fly → flew | hit → hit"}, {"h": "Sports Words", "b": "dribble, pass, shoot, catch"}, {"h": "Theme", "b": "Honesty & Teamwork"}], "game_title": "Past Tense Relay", "game_text": "Call out a present verb ('fly!'). Teams race to hold up 'flew!' and say one short sentence."},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 3, "chapter_title": "The Rainbow", "printable_title": "Degrees of Comparison & Rhyming Strips", "printable_tip": "Arrange adjective cards in sets of 3 to show -er and -est changes visually.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>big → bigger</b><span>biggest</span></div><div class=\"tlm-card c-rose\"><b>pretty → prettier</b><span>prettiest</span></div><div class=\"tlm-card c-amber\"><b>bright → brighter</b><span>brightest</span></div><div class=\"tlm-card c-green\"><b>seas — trees</b><span>rhyming pair</span></div><div class=\"tlm-card c-violet\"><b>sky — by</b><span>rhyming pair</span></div><div class=\"tlm-card c-slate\"><b>sail — rail</b><span>rhyming pair</span></div></div>", "diy_title": "Paper-Plate VIBGYOR Rainbow & Boat Props", "diy_cost": "₹5–₹15", "diy_time": "15 mins", "diy_concept": "Rhyming Words & Adjectives", "diy_mode": "Class Recitation", "diy_materials": ["Half paper plate & crayons", "Cotton wool & yarn", "1 paper boat & cloud stick"], "diy_steps": ["Colour the 7 VIBGYOR bands on a half paper plate.", "Glue cotton clouds on both ends.", "Hang 4 word tags: sky, clouds, bridge, river."], "board_title": "THE RAINBOW — ADJECTIVE LADDER", "board_cards": [{"h": "Positive", "b": "big, pretty, bright"}, {"h": "Comparative", "b": "bigger, prettier, brighter"}, {"h": "Superlative", "b": "biggest, prettiest, brightest"}], "game_title": "Rainbow Ladder", "game_text": "Say any adjective ('tall!'). Students quickly chant 'taller, tallest!' with hand gestures rising up."},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 4, "chapter_title": "The Wise Parrot", "printable_title": "Character Traits & Role-Play Dialogue Bubbles", "printable_tip": "Cut out speech bubbles and paste on sticks for pair speaking practice.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-amber\"><b>WISE</b><span>smart thinking</span></div><div class=\"tlm-card c-blue\"><b>CLEVER</b><span>good escape plan</span></div><div class=\"tlm-card c-rose\"><b>KIND</b><span>cares for others</span></div><div class=\"tlm-card c-green\"><b>FREE</b><span>flying in the sky</span></div><div class=\"tlm-card c-violet\"><b>has / have + V3</b><span>Present Perfect</span></div><div class=\"tlm-card c-slate\"><b>a flight of</b><span>parrots</span></div></div>", "diy_title": "Parrot Stick Puppet & Golden Cage Cut-Out", "diy_cost": "₹0–₹10", "diy_time": "12 mins", "diy_concept": "Freedom, Dialogues & Present Perfect", "diy_mode": "Role-Play", "diy_materials": ["Green & yellow chart paper", "1 ice-cream stick", "Scissors & glue"], "diy_steps": ["Draw & cut a green parrot and glue it to a stick.", "Cut a yellow cage outline with a hinged paper door.", "Act out the merchant & parrot conversation live."], "board_title": "THE WISE PARROT — PRESENT PERFECT", "board_cards": [{"h": "Rule", "b": "has/have + past participle (V3)"}, {"h": "Examples", "b": "The parrot <b>has flown</b> away.<br>Birds <b>have built</b> nests."}, {"h": "Moral", "b": "Freedom is better than a golden cage."}], "game_title": "Who Said It?", "game_text": "Read one dialogue bubble aloud. Teams guess: Merchant, Caged Parrot, or Wild Parrot."},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 5, "chapter_title": "The Frog", "printable_title": "Action Verbs, Adjectives & Joining Words", "printable_tip": "Print and cut cards to build longer sentences using 'and', 'but', and 'because'.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-green\"><b>hop / jump</b><span>action verbs</span></div><div class=\"tlm-card c-blue\"><b>swim / splash</b><span>action verbs</span></div><div class=\"tlm-card c-amber\"><b>croak</b><span>frog sound</span></div><div class=\"tlm-card c-rose\"><b>and</b><span>adds another idea</span></div><div class=\"tlm-card c-violet\"><b>but</b><span>shows contrast</span></div><div class=\"tlm-card c-slate\"><b>because</b><span>gives a reason</span></div></div>", "diy_title": "Origami Jumping Frog & Lily-Pad Word Mats", "diy_cost": "₹0–₹5", "diy_time": "10 mins", "diy_concept": "Action Verbs, Rhymes & Conjunctions", "diy_mode": "Action Play", "diy_materials": ["Green square paper (origami)", "4 green lily-pad circles", "Marker"], "diy_steps": ["Fold a paper jumping frog.", "Write POND, HOP, SPLASH, RAIN on 4 lily pads.", "Hop the frog onto a pad and speak a sentence with and/but/because."], "board_title": "THE FROG — JOINING WORDS", "board_cards": [{"h": "AND", "b": "Lives on land <b>and</b> in water."}, {"h": "BUT", "b": "Loves the pond, <b>but</b> watches for snakes."}, {"h": "BECAUSE", "b": "Swims fast <b>because</b> of webbed feet."}], "game_title": "Frog Says!", "game_text": "Do the action (hop, croak, swim) ONLY when the sentence starts with 'Frog says...'. End with 1 tongue twister!"},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 6, "chapter_title": "What a Tank!", "printable_title": "Contractions, ! vs ? Cards & Water-Saver Pledge", "printable_tip": "Use the pledge card as a take-home sticker or notebook page for Water Conservation Week.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>isn't</b><span>is not</span></div><div class=\"tlm-card c-blue\"><b>can't</b><span>cannot</span></div><div class=\"tlm-card c-green\"><b>there's</b><span>there is</span></div><div class=\"tlm-card c-amber\"><b>!</b><span>What a huge tank!</span></div><div class=\"tlm-card c-rose\"><b>?</b><span>Where is Punjab?</span></div><div class=\"tlm-card c-slate\"><b>Save Water!</b><span>Turn off taps</span></div></div>", "diy_title": "Cardboard Water Tank Model & Save/Waste Pockets", "diy_cost": "₹0–₹10", "diy_time": "12 mins", "diy_concept": "Water Conservation & Punctuation", "diy_mode": "Pair Sorting", "diy_materials": ["Cardboard box/cylinder", "4 blue paper drops", "2 envelopes: SAVE / WASTE WATER"], "diy_steps": ["Make a simple water tank model with blue drop labels (SAVE, STORE, CLEAN, REUSE).", "Sort daily habit picture cards into SAVE WATER or WASTE WATER pockets."], "board_title": "WHAT A TANK! — PUNCTUATION & CONTRACTIONS", "board_cards": [{"h": "Exclamation (!)", "b": "Strong feeling:<br><b>What a huge tank!</b>"}, {"h": "Question (?)", "b": "Asks something:<br><b>Where is Punjab?</b>"}, {"h": "Short Forms", "b": "is not → isn't | cannot → can't"}], "game_title": "Fix the Tap Punctuation", "game_text": "Read a sentence aloud. Teams hold up '!' or '?' card within 3 seconds!"},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 7, "chapter_title": "Gilli Danda", "printable_title": "Traditional vs Modern Games & Opposites Cards", "printable_tip": "Match opposite pairs first, then order the 4 game rule boxes using First, Next, Then, Finally.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-green\"><b>win ↔ lose</b><span>opposites</span></div><div class=\"tlm-card c-blue\"><b>fast ↔ slow</b><span>opposites</span></div><div class=\"tlm-card c-amber\"><b>happy ↔ sad</b><span>opposites</span></div><div class=\"tlm-card c-rose\"><b>up ↔ down</b><span>opposites</span></div><div class=\"tlm-card c-violet\"><b>Traditional</b><span>Gilli Danda, Kabaddi</span></div><div class=\"tlm-card c-slate\"><b>Modern</b><span>Video Game</span></div></div>", "diy_title": "Safe Paper Gilli-Danda Model on Green Mat", "diy_cost": "₹0–₹5", "diy_time": "10 mins", "diy_concept": "Antonyms & Step Writing", "diy_mode": "Class Demo", "diy_materials": ["Paper towel roll (danda)", "Rolled paper gilli", "Green chart mat"], "diy_steps": ["Roll a safe cardboard tube for the danda and a short tapered gilli.", "Show the 4 play steps safely on a desk mat."], "board_title": "GILLI DANDA — SEQUENCE WORDS", "board_cards": [{"h": "Step 1–2", "b": "<b>First</b>, dig a small pit.<br><b>Next</b>, place the gilli."}, {"h": "Step 3–4", "b": "<b>Then</b>, tap the gilli.<br><b>Finally</b>, measure distance."}, {"h": "Opposites", "b": "win-lose | fast-slow | up-down"}], "game_title": "Opposite Snap!", "game_text": "Teacher calls 'fast!'; students snap back 'slow!' and use both in one simple sentence."},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 8, "chapter_title": "The Decision of the Panchayat", "printable_title": "Values Cards, Dialogue Bubbles & Cause-Effect", "printable_tip": "Use the dialogue bubbles for a 3-minute mini Panchayat role-play right under the banyan tree.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>FAIR</b><span>equal for all</span></div><div class=\"tlm-card c-amber\"><b>HONEST</b><span>speaks the truth</span></div><div class=\"tlm-card c-green\"><b>WISE</b><span>smart decision</span></div><div class=\"tlm-card c-rose\"><b>fearless</b><span>without fear</span></div><div class=\"tlm-card c-violet\"><b>careless</b><span>without care</span></div><div class=\"tlm-card c-slate\"><b>useless</b><span>of no use</span></div></div>", "diy_title": "Paper Banyan Tree & Mini Village Well Model", "diy_cost": "₹0–₹10", "diy_time": "15 mins", "diy_concept": "Fairness, Prepositions & -less Suffix", "diy_mode": "Role-Play", "diy_materials": ["Brown & green chart paper", "Cardboard cylinder & tiny paper bucket", "Printable bubbles"], "diy_steps": ["Cut a banyan tree silhouette for the Panchayat backdrop.", "Glue a cardboard brick ring as The Village Well with a paper bucket on thread.", "Act out the farmer vs cunning neighbour scene."], "board_title": "DECISION OF THE PANCHAYAT — -less WORDS", "board_cards": [{"h": "Suffix -less", "b": "fear → <b>fearless</b><br>care → <b>careless</b><br>use → <b>useless</b>"}, {"h": "Prepositions", "b": "<b>under</b> the banyan tree<br>punished <b>for</b> cheating"}, {"h": "Moral", "b": "Cheating never wins."}], "game_title": "Be the Judge!", "game_text": "Present a tiny classroom sharing problem; groups hold up Values cards and give a fair decision."},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 9, "chapter_title": "Vocation", "printable_title": "Time-of-Day & Worker-to-Tool Match Cards", "printable_tip": "Match each worker with both their time of day and their main tool.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-amber\"><b>Hawker</b><span>10 AM · Bangles</span></div><div class=\"tlm-card c-green\"><b>Gardener</b><span>4 PM · Spade</span></div><div class=\"tlm-card c-blue\"><b>Watchman</b><span>Night · Lantern</span></div><div class=\"tlm-card c-rose\"><b>I wish I were...</b><span>wish pattern</span></div><div class=\"tlm-card c-violet\"><b>gong</b><span>school bell</span></div><div class=\"tlm-card c-slate\"><b>vocation</b><span>a person's job</span></div></div>", "diy_title": "3 Mini Craft Props: Bangle Tray, Spade & Lantern", "diy_cost": "₹0–₹10", "diy_time": "12 mins", "diy_concept": "Community Helpers & Wishes", "diy_mode": "Recitation / Mime", "diy_materials": ["Small tray + old bangles", "Cardboard spade", "Black/yellow paper lantern"], "diy_steps": ["Prepare 3 quick desk props for HAWKER, GARDENER, WATCHMAN.", "Hold up each prop while reciting Tagore's poem aloud."], "board_title": "VOCATION — I WISH I WERE...", "board_cards": [{"h": "Pattern", "b": "Always use <b>were</b> after <i>I wish I...</i>"}, {"h": "Example", "b": "I wish I <b>were</b> a pilot!"}, {"h": "Value", "b": "Work is Worship."}], "game_title": "Guess My Job!", "game_text": "One child silently acts out digging, swinging a lantern, or selling bangles. Class guesses the job in English!"},
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 10, "chapter_title": "Glass Bangles", "printable_title": "Material Sorting & Singular-Plural Flashcards", "printable_tip": "Sort items under Glass/Wood/Cloth/Metal, then practice -s, -es, -ies, and -ves plurals.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>bangle → bangles</b><span>add -s</span></div><div class=\"tlm-card c-amber\"><b>box → boxes</b><span>add -es</span></div><div class=\"tlm-card c-rose\"><b>city → cities</b><span>y → -ies</span></div><div class=\"tlm-card c-green\"><b>leaf → leaves</b><span>f → -ves</span></div><div class=\"tlm-card c-violet\"><b>Materials</b><span>Glass, Wood</span></div><div class=\"tlm-card c-slate\"><b>Materials</b><span>Cloth, Metal</span></div></div>", "diy_title": "Paper-Strip Bangle Stand (Red, Green, Blue, Gold)", "diy_cost": "₹0–₹10", "diy_time": "12 mins", "diy_concept": "Materials, Plurals & Process Steps", "diy_mode": "Group Sorting", "diy_materials": ["Coloured paper strips & glue", "Cardboard tube stand", "Printable sorting cards"], "diy_steps": ["Loop red, green, blue, and gold paper strips into rings.", "Slide them onto a cardboard rod with colour tags.", "Sequence the 4 steps of bangle-making."], "board_title": "GLASS BANGLES — 4 PLURAL RULES", "board_cards": [{"h": "Add -s / -es", "b": "bangle → bangles<br>box → boxes"}, {"h": "y → -ies", "b": "city → cities<br>story → stories"}, {"h": "f/fe → -ves", "b": "leaf → leaves<br>knife → knives"}], "game_title": "Plural Pop!", "game_text": "Hold up '1 leaf' or '1 city'. Teams race to shout and spell 'leaves!' or 'cities!' first."},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 1, "chapter_title": "किरन", "printable_title": "समानार्थी, विलोम एवं संज्ञा–सर्वनाम फ्लैशकार्ड शीट", "printable_tip": "A4 पर प्रिंट करें, बॉर्डर से काटें और व्याकरण अभ्यास व टीम सॉर्टिंग के लिए रखें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>नभ</b><span>आकाश / अंबर</span></div><div class=\"tlm-card c-amber\"><b>हवा</b><span>वायु / पवन</span></div><div class=\"tlm-card c-green\"><b>पेड़</b><span>वृक्ष / तरु</span></div><div class=\"tlm-card c-rose\"><b>फूल</b><span>कुसुम / सुमन</span></div><div class=\"tlm-card c-violet\"><b>सुबह ↔ शाम</b><span>विलोम युग्म</span></div><div class=\"tlm-card c-slate\"><b>जागना ↔ सोना</b><span>विलोम युग्म</span></div></div>", "diy_title": "समानार्थी–विलोम चक्र एवं संज्ञा–सर्वनाम पॉकेट चार्ट", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "समानार्थी (पर्यायवाची), विलोम शब्द एवं संज्ञा–सर्वनाम वर्गीकरण", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["पुराना गत्ता", "रंगीन चार्ट पेपर", "पेपर ब्रैड/पिन", "मार्कर", "कैंची एवं गोंद"], "diy_steps": ["गत्ते पर एक घूमने वाला 'विलोम शब्द चक्र' बनाएँ, एक स्लाइडिंग मिलान पट्टी बनाएँ और दो पॉकेट 'संज्ञा' व 'सर्वनाम' लेबल के साथ चिपकाएँ।", "चक्र घुमाकर विद्यार्थियों से विपरीत अर्थ पूछें; शब्द-कार्ड्स को संज्ञा व सर्वनाम पॉकेट में छाँटवाएँ; गेंद व टॉर्च से पृथ्वी का घूर्णन दिखाएँ।"], "board_title": "किरन — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "समानार्थी", "b": "नभ–आकाश, हवा–पवन, फूल–सुमन"}, {"h": "विलोम", "b": "आज–कल, आना–जाना, सुबह–शाम"}, {"h": "विज्ञान सूत्र", "b": "पृथ्वी का घूर्णन → दिन और रात"}], "game_title": "शब्द-दौड़", "game_text": "शिक्षक एक शब्द बोलते हैं; समूह 5 सेकंड में चक्र या पॉकेट से सही समानार्थी/विलोम या शब्द-भेद चुनकर वाक्य बनाते हैं।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 2, "chapter_title": "न्याय की कुर्सी", "printable_title": "विराम-चिह्न व विशेषण–संज्ञा अभ्यास कार्ड", "printable_tip": "प्रिंट कर काटें और संवादों में सही विराम-चिह्न भरने की गतिविधि में उपयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>। पूर्णविराम</b><span>वाक्य के अंत में</span></div><div class=\"tlm-card c-amber\"><b>? प्रश्नवाचक</b><span>प्रश्न पूछने पर</span></div><div class=\"tlm-card c-green\"><b>! विस्मयादिबोधक</b><span>आश्चर्य / ठहरो!</span></div><div class=\"tlm-card c-rose\"><b>“ ” उद्धरण</b><span>किसी के कहे शब्द</span></div><div class=\"tlm-card c-violet\"><b>तीसरी मूर्ति</b><span>विशेषण: तीसरी</span></div><div class=\"tlm-card c-slate\"><b>सुंदर सिंहासन</b><span>विशेषण: सुंदर</span></div></div>", "diy_title": "विशेषण चक्र एवं विराम-चिह्न फ्लिप बोर्ड", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "विराम-चिह्न प्रयोग (पूर्णविराम ।, अल्पविराम ,, प्रश्नवाचक ?, विस्मयादिबोधक !, उद्धरण चिह्न “ ”)", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "पेस्टल कागज़", "पेपर ब्रैड", "मास्किंग टेप", "मार्कर"], "diy_steps": ["गत्ते के बाईं ओर घूमने वाला 'विशेषण चक्र' (सुंदर फूल, बड़ा मैदान, तीसरी मूर्ति, लंबा–चौड़ा) बनाएँ और दाईं ओर 5 फ्लिप-कार्ड्स (।, ?, !, “ ”, ,) लगाएँ।", "बिना विराम-चिह्न वाला संवाद श्यामपट्ट पर लिखकर विद्यार्थियों से सही फ्लिप-कार्ड उठवाएँ; चक्र घुमाकर विशेषण से नए वाक्य बनवाएँ।"], "board_title": "न्याय की कुर्सी — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "विराम-चिह्न", "b": "।  ,  ?  !  “ ”"}, {"h": "विशेषण पहचान", "b": "जो संज्ञा की विशेषता बताए"}, {"h": "मुख्य मूल्य", "b": "निष्पक्षता, ईमानदारी, विनम्रता"}], "game_title": "विराम-चैलेंज", "game_text": "शिक्षक भाव के साथ वाक्य पढ़ते हैं; जो टीम सबसे पहले सही विराम-चिह्न फ्लिप-कार्ड दिखाती है, उसे अंक मिलता है।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 3, "chapter_title": "चाँद का कुरता", "printable_title": "शब्द-भेद एवं पुनरुक्त शब्द अभ्यास कार्ड", "printable_tip": "प्रिंट कर काटें और चार कोनों (संज्ञा, सर्वनाम, विशेषण, क्रिया) की क्लास एक्टिविटी में प्रयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>संज्ञा</b><span>नाम वाले शब्द</span></div><div class=\"tlm-card c-amber\"><b>सर्वनाम</b><span>संज्ञा के स्थान पर</span></div><div class=\"tlm-card c-green\"><b>विशेषण</b><span>गुण/आकार बताने वाले</span></div><div class=\"tlm-card c-rose\"><b>क्रिया</b><span>काम बताने वाले</span></div><div class=\"tlm-card c-violet\"><b>पुनरुक्त</b><span>जल्दी–जल्दी, धीरे–धीरे</span></div><div class=\"tlm-card c-slate\"><b>'भर' निपात</b><span>रात भर, दिन भर</span></div></div>", "diy_title": "शब्द-भेद चक्र एवं पुनरुक्त शब्द स्लाइडर", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "निपात/बलसूचक शब्द 'भर' एवं पुनरुक्त शब्दों का प्रयोग (ठिठुर–ठिठुरकर, जल्दी–जल्दी)", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "4 रंगीन चार्ट पेपर", "पेपर ब्रैड", "पेपर स्ट्रिप्स", "मार्कर"], "diy_steps": ["गोल चक्र को 4 खंडों (संज्ञा, सर्वनाम, विशेषण, क्रिया) में बाँटकर खिड़की वाले कार्ड लगाएँ; साथ में एक स्लाइडिंग बोर्ड 'पुनरुक्त शब्द' (जल्दी–जल्दी, धीरे–धीरे, रात भर, दिन भर) बनाएँ।", "चक्र घुमाकर हर वर्ग के 2-2 उदाहरण पाठ से छँटवाएँ; स्लाइडर खींचकर हर शब्द से एक नया मौखिक वाक्य बनवाएँ।"], "board_title": "चाँद का कुरता — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "शब्द-भेद", "b": "संज्ञा | सर्वनाम | विशेषण | क्रिया"}, {"h": "पुनरुक्त शब्द", "b": "अर्थ पर बल देने वाले युग्म"}, {"h": "विज्ञान जुड़ाव", "b": "चंद्रमा की कलाएँ (घटना–बढ़ना)"}], "game_title": "चक्र-घूम, शब्द-भेद बताओ", "game_text": "सुई जहाँ रुके, छात्र 5 सेकंड में कक्षा से जुड़ा एक उदाहरण बोलें।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 4, "chapter_title": "साङ्केन", "printable_title": "समानार्थी व शब्द-कड़ी (प्रक्रिया) कार्ड सेट", "printable_tip": "प्रिंट कर काटें और समूह में क्रमबद्ध शब्द-कड़ी व समानार्थी मिलान खेलें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>मकान = घर</b><span>समानार्थी</span></div><div class=\"tlm-card c-amber\"><b>सरिता = नदी</b><span>समानार्थी</span></div><div class=\"tlm-card c-green\"><b>वृक्ष = पेड़</b><span>समानार्थी</span></div><div class=\"tlm-card c-rose\"><b>ग्राम = गाँव</b><span>समानार्थी</span></div><div class=\"tlm-card c-violet\"><b>गेहूँ → आटा</b><span>→ रोटी (शब्द-कड़ी)</span></div><div class=\"tlm-card c-slate\"><b>हरियाली ही</b><span>हरियाली (अधिकता)</span></div></div>", "diy_title": "समानार्थी पॉकेट चार्ट एवं शब्द-कड़ी स्लाइडर", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "समानार्थी शब्द-भंडार (मकान–घर, सरिता–नदी, वृक्ष–पेड़, ग्राम–गाँव) एवं भावार्थ मिलान", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "पेस्टल लिफाफे/पट्टियाँ", "कागज़ की लंबी स्ट्रिप", "मार्कर"], "diy_steps": ["गत्ते पर 4 पॉकेट लगाकर 'समानार्थी शब्द' कार्ड्स (मकान–घर, नदी–सरिता, वृक्ष–पेड़, गाँव–ग्राम) डालें। पास में स्लाइडिंग 'शब्द-कड़ी' विंडो (गेहूँ → आटा → रोटी) बनाएँ।", "पॉकेट से कार्ड निकालकर वाक्य में शब्द बदलवाएँ; स्लाइडर द्वारा दूध → दही → मक्खन या कपास → धागा → कपड़ा जैसी नई कड़ियाँ बनवाएँ।"], "board_title": "साङ्केन — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "स्थान परिचय", "b": "चौखाम (अरुणाचल प्रदेश)"}, {"h": "समानार्थी", "b": "मकान–घर, सरिता–नदी, ग्राम–गाँव"}, {"h": "संस्कृति सूत्र", "b": "विविधता में एकता"}], "game_title": "समानार्थी बदलो, अर्थ वही रखो", "game_text": "टीम वाक्य पढ़कर रेखांकित शब्द का सही पॉकेट कार्ड तुरंत लगाती है।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 5, "chapter_title": "सुंदरिया", "printable_title": "आगत शब्दार्थ व प्राचीन मापन इकाई कार्ड", "printable_tip": "प्रिंट कर काटें और शब्दकोश/फ्लिप मिलान खेल के लिए उपयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>सुपुर्द</b><span>सौंपना</span></div><div class=\"tlm-card c-amber\"><b>रुसवाई</b><span>अपमान / बदनामी</span></div><div class=\"tlm-card c-green\"><b>मसनूई</b><span>बनावटी</span></div><div class=\"tlm-card c-rose\"><b>ईर्ष्या</b><span>जलन</span></div><div class=\"tlm-card c-violet\"><b>परवरिश</b><span>पालन-पोषण</span></div><div class=\"tlm-card c-slate\"><b>सेर (मापन)</b><span>प्राचीन भार इकाई</span></div></div>", "diy_title": "शब्दार्थ फ्लिप-फ्लैप बोर्ड एवं 'सेर' मापन कार्ड", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "प्रारंभिक हिंदी एवं आगत शब्दों (सुपुर्द, रुसवाई, मसनूई) का शब्दार्थ व वाक्य-प्रयोग", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "पेस्टल कागज़", "खिड़की फ्लैप", "मार्कर", "गोंद"], "diy_steps": ["गत्ते पर 3 रंगीन खिड़की वाले फ्लैप बनाएँ: सुपुर्द→सौंपना, मसनूई→बनावटी, ईर्ष्या→जलन (अर्थ फ्लैप के अंदर)। साथ में तराजू के चित्र वाला 'मापन इकाई: सेर' कार्ड रखें।", "बच्चे पहले अर्थ का अनुमान लगाएँ, फिर फ्लैप खोलकर जाँच करें; 'साढ़े तेरह सेर दूध' का अनुमान किलो/लीटर में बताएँ।"], "board_title": "सुंदरिया — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "कठिन शब्द", "b": "सुपुर्द, रुसवाई, मसनूई, ईर्ष्या"}, {"h": "मापन इकाई", "b": "सेर (लगभग 1 किग्रा समकक्ष)"}, {"h": "मुख्य मूल्य", "b": "पशु-प्रेम व संवेदनशीलता"}], "game_title": "फ्लैप खोलो, वाक्य बोलो", "game_text": "जो विद्यार्थी सबसे सटीक वाक्य बनाता है, वह अगला फ्लैप चुनता है।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 6, "chapter_title": "चतुर चित्रकार", "printable_title": "क्रिया-विस्तार व सर्वनाम रूपांतरण कार्ड", "printable_tip": "प्रिंट कर काटें और दो समूहों में 'आना' बनाम 'जाना' कार्ड सॉर्टिंग खेलें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>आना</b><span>पहुँचना / प्रवेश करना</span></div><div class=\"tlm-card c-amber\"><b>जाना</b><span>रवाना होना / खिसकना</span></div><div class=\"tlm-card c-green\"><b>चित्रकार → वह</b><span>सर्वनाम प्रयोग</span></div><div class=\"tlm-card c-rose\"><b>शेर को → उसे</b><span>सर्वनाम प्रयोग</span></div><div class=\"tlm-card c-violet\"><b>होश उड़ जाना</b><span>अर्थ: घबरा जाना</span></div><div class=\"tlm-card c-slate\"><b>जी भर साँस लेना</b><span>अर्थ: राहत मिलना</span></div></div>", "diy_title": "क्रिया शब्द पॉकेट चार्ट एवं सर्वनाम बदलें स्लाइडर", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "'आना' व 'जाना' से जुड़े विविध समानार्थी क्रिया-शब्द (पहुँचना, प्रवेश करना, रवाना होना, खिसकना)", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "2 रंग की पॉकेट शीट", "स्लाइडिंग पेपर स्ट्रिप", "मार्कर"], "diy_steps": ["चार्ट को दो भागों में बाँटकर 'आना' (पहुँचना, प्रवेश करना, दाखिल होना) व 'जाना' (रवाना होना, खिसकना, निकल पड़ना) पॉकेट बनाएँ; साथ में 'सर्वनाम बदलें' स्लाइडर (चित्रकार → वह) जोड़ें।", "छात्र पॉकेट से क्रिया-कार्ड निकालकर वाक्य बनाएँ; संज्ञा की पुनरावृत्ति वाले वाक्य पर स्लाइडर रखकर उचित सर्वनाम बदलवाएँ।"], "board_title": "चतुर चित्रकार — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "आना–जाना क्रिया", "b": "पहुँचना, प्रवेश करना | रवाना, खिसकना"}, {"h": "सर्वनाम सूत्र", "b": "संज्ञा के स्थान पर प्रयुक्त शब्द"}, {"h": "जीवन कौशल", "b": "संकट में धैर्य और सूझबूझ"}], "game_title": "सर्वनाम बदलो रेस", "game_text": "श्यामपट्ट पर लिखे वाक्य में संज्ञा की जगह सही सर्वनाम बोलकर वाक्य सुधारें।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 7, "chapter_title": "मेरा बचपन", "printable_title": "विशेषण–विशेष्य एवं आठ पहर समय-कार्ड", "printable_tip": "प्रिंट कर काटें और गणित व हिंदी दोनों कक्षाओं में समय व विशेषण अभ्यास के लिए उपयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>विलायती</b><span>खेल (विशेष्य)</span></div><div class=\"tlm-card c-amber\"><b>महँगा</b><span>सामान (विशेष्य)</span></div><div class=\"tlm-card c-green\"><b>कच्चा</b><span>घर (विशेष्य)</span></div><div class=\"tlm-card c-rose\"><b>1 पहर</b><span>3 घंटे</span></div><div class=\"tlm-card c-violet\"><b>दोपहर</b><span>दिन का दूसरा पहर</span></div><div class=\"tlm-card c-slate\"><b>8 पहर</b><span>24 घंटे (दिन-रात)</span></div></div>", "diy_title": "विशेषण–विशेष्य मिलान बोर्ड एवं आठ पहर चक्र", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "विशेषण–विशेष्य युग्म की सटीक पहचान (विलायती खेल, महँगा सामान, कच्चा घर)", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "पेस्टल पट्टियाँ", "गोल कार्डबोर्ड डायल", "पीतल पिन/ब्रैड", "मार्कर"], "diy_steps": ["बाईं ओर विशेषण–विशेष्य की मिलान पट्टियाँ (विलायती→खेल, महँगा→सामान, कच्चा→घर) लगाएँ। दाईं ओर 8 खंडों वाला 'आठ पहर चक्र' (दिन: 4 पहर, रात: 4 पहर) बनाएँ।", "छात्र गलत क्रम में लगे विशेषण व विशेष्य को सही मिलाएँ; घड़ी का समय बताकर चक्र पर संबंधित पहर की पहचान करें।"], "board_title": "मेरा बचपन — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "विशेषण–विशेष्य", "b": "जो विशेषता बताए → विशेषण"}, {"h": "आठ पहर", "b": "4 दिन + 4 रात = 24 घंटे"}, {"h": "जीवन मूल्य", "b": "सादगी व समावेशी खेल"}], "game_title": "पहर बताओ", "game_text": "शिक्षक बोलें 'सुबह 9 बजे' या 'दोपहर 2 बजे'; छात्र चक्र की सुई सही पहर पर लाएँ।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 8, "chapter_title": "काजीरंगा राष्ट्रीय उद्यान की यात्रा", "printable_title": "और/ओर–कि/की नियम व समूहवाचक शब्द कार्ड", "printable_tip": "प्रिंट कर काटें और शुद्ध वर्तनी अभ्यास में नियमित उपयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>और</b><span>जोड़ने हेतु (तथा)</span></div><div class=\"tlm-card c-amber\"><b>ओर</b><span>दिशा / तरफ़</span></div><div class=\"tlm-card c-green\"><b>कि</b><span>दो वाक्यों का योजक</span></div><div class=\"tlm-card c-rose\"><b>की</b><span>संबंध बताने हेतु</span></div><div class=\"tlm-card c-violet\"><b>झुंड / भीड़</b><span>हाथी / लोगों का समूह</span></div><div class=\"tlm-card c-slate\"><b>गुच्छा</b><span>अंगूर / चाबियों का समूह</span></div></div>", "diy_title": "'और/ओर–कि/की' फ्लिप बोर्ड एवं समूहवाचक शब्द चक्र", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "समान उच्चारण वाले शब्द-युग्मों का अंतर: 'और' बनाम 'ओर', 'कि' बनाम 'की'", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "पेस्टल फ्लिप-कार्ड", "गोल चक्र व तीर", "मार्कर"], "diy_steps": ["बाईं ओर दो फ्लिप फ्लैप 'और / ओर' और 'कि / की' बनाएँ (फ्लैप के पीछे नियम व उदाहरण लिखें)। दाईं ओर घूमने वाला 'समूहवाचक शब्द चक्र' (हाथियों का झुंड, अंगूरों का गुच्छा, लोगों की भीड़) बनाएँ।", "बोर्ड पर अधूरा वाक्य लिखें; छात्र सही फ्लिप-कार्ड ऊपर करके कारण बताएँ। चक्र घुमाकर नए समूहवाचक शब्द बनवाएँ।"], "board_title": "काजीरंगा राष्ट्रीय उद्यान की यात्रा — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "वर्तनी नियम", "b": "और (तथा) / ओर (दिशा)"}, {"h": "कि बनाम की", "b": "कि (योजक) / की (संबंध)"}, {"h": "संरक्षण संदेश", "b": "वन्यजीवों की सुरक्षा हमारा कर्तव्य"}], "game_title": "कि या की?", "game_text": "शिक्षक तेज़ वाक्य बोलें; विद्यार्थी हाथ से सही फ्लिप-कार्ड उठाकर उत्तर दें।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 9, "chapter_title": "न्याय", "printable_title": "घटनाक्रम तीर एवं संवाद-लेखन बबल शीट", "printable_tip": "प्रिंट कर किसी भी हिंदी पाठ के घटनाक्रम व जोड़ी संवाद-अभिनय में उपयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>1. आरंभ</b><span>मुख्य स्थिति/पात्र</span></div><div class=\"tlm-card c-amber\"><b>2. समस्या</b><span>विवाद या चुनौती</span></div><div class=\"tlm-card c-green\"><b>3. समाधान</b><span>समझदार उपाय/निर्णय</span></div><div class=\"tlm-card c-rose\"><b>4. निष्कर्ष</b><span>सीख या परिणाम</span></div><div class=\"tlm-card c-violet\"><b>संवाद बबल 1</b><span>मैं क्या कहूँ?</span></div><div class=\"tlm-card c-slate\"><b>संवाद बबल 2</b><span>उत्तर / विचार</span></div></div>", "diy_title": "घटनाक्रम बोर्ड एवं संवाद-लेखन बबल कार्ड्स", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "कहानी के घटनाक्रम का तर्कसंगत संयोजन (आरंभ → समस्या → समाधान → निष्कर्ष)", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "4 तीर के आकार की रंगीन पट्टियाँ", "स्पीच-बबल कार्ड", "बाइंडर क्लिप", "मार्कर"], "diy_steps": ["बोर्ड पर 4 स्लॉट वाले तीर (1. आरंभ, 2. समस्या, 3. समाधान, 4. निष्कर्ष) लगाएँ। किनारे पर दोबारा उपयोग होने वाले 'संवाद-लेखन' स्पीच-बबल कार्ड क्लिप करें।", "किसी भी कहानी की 4 मुख्य घटनाएँ मिलाकर दें और छात्रों से बोर्ड के तीरों पर सही क्रम में रखवाएँ; स्पीच बबल्स में पात्रों के संवाद लिखकर मंचन कराएँ।"], "board_title": "न्याय — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "घटनाक्रम सूत्र", "b": "आरंभ → समस्या → समाधान → निष्कर्ष"}, {"h": "संवाद कौशल", "b": "संक्षिप्त, स्पष्ट, विराम-चिह्न युक्त"}, {"h": "मुख्य मूल्य", "b": "रक्षक भक्षक से बड़ा होता है"}], "game_title": "सही तीर पर रखो", "game_text": "समूह सबसे पहले चारों घटना-पट्टियों को सही क्रम में जमाकर कहानी सुनाता है।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 10, "chapter_title": "तीन मछलियाँ", "printable_title": "6 विराम-चिह्न एवं निर्णय चार्ट कार्ड", "printable_tip": "प्रिंट कर काटें और संवादों में सही विराम-चिह्न लगाने की पहेली खेलें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>। पूर्णविराम</b><span>सामान्य वाक्य के अंत में</span></div><div class=\"tlm-card c-amber\"><b>, अल्पविराम</b><span>थोड़ा रुकने पर</span></div><div class=\"tlm-card c-green\"><b>! विस्मयादिबोधक</b><span>हर्ष / आश्चर्य / भय</span></div><div class=\"tlm-card c-rose\"><b>? प्रश्नवाचक</b><span>प्रश्न पूछने पर</span></div><div class=\"tlm-card c-violet\"><b>“ ” उद्धरण</b><span>किसी के प्रत्यक्ष शब्द</span></div><div class=\"tlm-card c-slate\"><b>- योजक चिह्न</b><span>बड़ी-बड़ी, सूझ-बूझ</span></div></div>", "diy_title": "विराम-चिह्न चक्र एवं निर्णय चार्ट", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "सभी मुख्य विराम-चिह्नों (। , ! ? “ ” -) का सटीक अभ्यास", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "पेस्टल गोल चक्र", "तीर व ब्रैड पिन", "3 बॉक्स वाला चार्ट", "मार्कर"], "diy_steps": ["गोल चक्र को 6 भागों (।, ,, !, ?, “ ”, -) में बाँटकर घुमाने वाला तीर लगाएँ। दाईं ओर 'निर्णय चार्ट' में 'स्थिति → विचार → परिणाम' के 3 बॉक्स बनाएँ।", "चक्र घुमाकर जिस चिह्न पर तीर रुके, छात्र उसका एक वाक्य उदाहरण दें; निर्णय चार्ट से तीनों मछलियों के फैसलों को अलग-अलग समझाएँ।"], "board_title": "तीन मछलियाँ — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "तीन पात्र", "b": "दूरदर्शी | त्वरित बुद्धि | भाग्यवादी"}, {"h": "विराम-चिह्न", "b": "।  ,  !  ?  “ ”  -"}, {"h": "निर्णय सूत्र", "b": "स्थिति → विचार → परिणाम"}], "game_title": "स्पिनर विराम", "game_text": "तीर रुकते ही 5 सेकंड में उस विराम-चिह्न का नाम और एक उदाहरण वाक्य बोलें।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 11, "chapter_title": "हमारे ये कलामंदिर", "printable_title": "एक-शब्द व प्रत्यय शब्द-निर्माण कार्ड", "printable_tip": "प्रिंट कर काटें और जोड़ी मिलान तथा शब्द-निर्माण अभ्यास में उपयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>चित्र बनाने वाला</b><span>चित्रकार</span></div><div class=\"tlm-card c-amber\"><b>मूर्ति बनाने वाला</b><span>मूर्तिकार</span></div><div class=\"tlm-card c-green\"><b>कला + कार</b><span>कलाकार</span></div><div class=\"tlm-card c-rose\"><b>शिल्प + कार</b><span>शिल्पकार</span></div><div class=\"tlm-card c-violet\"><b>गीत + कार</b><span>गीतकार</span></div><div class=\"tlm-card c-slate\"><b>अ + सुंदर</b><span>असुंदर (उपसर्ग)</span></div></div>", "diy_title": "एक-शब्द फ्लिप-कार्ड एवं उपसर्ग/प्रत्यय स्लाइडर", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "अनेक शब्दों के लिए एक शब्द (चित्र बनाने वाला→चित्रकार, मूर्ति बनाने वाला→मूर्तिकार)", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "डोरी/रिंग से जुड़े फ्लिप-कार्ड्स", "स्लाइडिंग पेपर स्ट्रिप", "मार्कर"], "diy_steps": ["बाईं ओर फ्लिप-कार्ड बोर्ड बनाएँ: 'चित्र बनाने वाला → चित्रकार', 'मूर्ति बनाने वाला → मूर्तिकार'। दाईं ओर 'उपसर्ग/प्रत्यय स्लाइडर' (कला + कार = कलाकार, शिल्प + कार = शिल्पकार) बनाएँ।", "छात्र वाक्यांश पढ़कर उत्तर का अनुमान लगाएँ और फ्लिप खोलकर जाँचें; स्लाइडर खींचकर 'कार' प्रत्यय से 5 नए शब्द बनवाएँ।"], "board_title": "हमारे ये कलामंदिर — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "एक शब्द", "b": "चित्रकार, मूर्तिकार, यात्री"}, {"h": "प्रत्यय नियम", "b": "मूल शब्द के अंत में जुड़े शब्दांश"}, {"h": "विरासत संदेश", "b": "भारतीय कला हमारी अमूल्य धरोहर"}], "game_title": "एक शब्द बोलो", "game_text": "शिक्षक वाक्यांश बोलें ('संगीत जानने वाला'); समूह तुरंत 'संगीतकार!' बोलकर अंक जीते।"},
    {"class_no": 5, "subject": "Hindi", "book_name": "Veena", "chapter_no": 12, "chapter_title": "गंगा की कहानी", "printable_title": "4-चरणीय अनुच्छेद-निर्माण एवं नदी-संरक्षण कार्ड", "printable_tip": "प्रिंट कर काटें और कक्षा में किसी भी विषय पर अनुच्छेद-लेखन सिखाने में उपयोग करें।", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>1. विषय परिचय</b><span>विषय क्या है?</span></div><div class=\"tlm-card c-amber\"><b>2. मुख्य बात</b><span>महत्त्व व विशेषताएँ</span></div><div class=\"tlm-card c-green\"><b>3. समस्या / प्रभाव</b><span>चुनौती व असर</span></div><div class=\"tlm-card c-rose\"><b>4. सुझाव / निष्कर्ष</b><span>उपाय व संदेश</span></div><div class=\"tlm-card c-violet\"><b>कारण: कचरा</b><span>प्रभाव: प्रदूषित जल</span></div><div class=\"tlm-card c-slate\"><b>उपाय: स्वच्छता</b><span>प्रभाव: स्वस्थ जीवन</span></div></div>", "diy_title": "अनुच्छेद-निर्माण पॉकेट बोर्ड एवं कारण–प्रभाव चक्र", "diy_cost": "₹0–₹15", "diy_time": "15 mins", "diy_concept": "जल-प्रदूषण के कारण, प्रभाव और नदी-संरक्षण के व्यावहारिक उपाय", "diy_mode": "समूह एवं युग्म गतिविधि", "diy_materials": ["गत्ता", "4 रंगीन पॉकेट पट्टियाँ", "गोल घूमने वाला चक्र व ब्रैड पिन", "मार्कर"], "diy_steps": ["बाईं ओर 4-स्तरीय 'अनुच्छेद-निर्माण' बोर्ड (1. विषय परिचय, 2. मुख्य बात, 3. समस्या/प्रभाव, 4. सुझाव/निष्कर्ष) बनाएँ। दाईं ओर 'कारण और प्रभाव' चक्र (गंदगी ↔ स्वच्छ जल) लगाएँ।", "हर पॉकेट के सामने एक-एक वाक्य जोड़कर पूरा अनुच्छेद बनाएँ; चक्र घुमाकर प्रदूषण के कारण और उसके प्रभाव (बीमारियाँ, जलीय जीव हानि) समझाएँ।"], "board_title": "गंगा की कहानी — मुख्य व्याकरण बोर्ड", "board_cards": [{"h": "उद्गम व नगर", "b": "गोमुख → हरिद्वार, प्रयागराज, काशी, कोलकाता"}, {"h": "अनुच्छेद के 4 भाग", "b": "परिचय | मुख्य बात | समस्या | निष्कर्ष"}, {"h": "संकल्प", "b": "नदियाँ जीवनदायिनी हैं, इन्हें स्वच्छ रखें"}], "game_title": "अनुच्छेद-बिल्डर", "game_text": "4 छात्रों की टीम 1-1 स्तरीय वाक्य बोलकर पूरा अनुच्छेद 1 मिनट में प्रस्तुत करे।"}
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