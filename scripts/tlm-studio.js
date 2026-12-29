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
    '5|English|10': 'images/tlm/c5-eng-ch10.webp'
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
    {"class_no": 5, "subject": "English", "book_name": "Santoor", "chapter_no": 10, "chapter_title": "Glass Bangles", "printable_title": "Material Sorting & Singular-Plural Flashcards", "printable_tip": "Sort items under Glass/Wood/Cloth/Metal, then practice -s, -es, -ies, and -ves plurals.", "printable_html": "<div class=\"tlm-grid-2\"><div class=\"tlm-card c-blue\"><b>bangle → bangles</b><span>add -s</span></div><div class=\"tlm-card c-amber\"><b>box → boxes</b><span>add -es</span></div><div class=\"tlm-card c-rose\"><b>city → cities</b><span>y → -ies</span></div><div class=\"tlm-card c-green\"><b>leaf → leaves</b><span>f → -ves</span></div><div class=\"tlm-card c-violet\"><b>Materials</b><span>Glass, Wood</span></div><div class=\"tlm-card c-slate\"><b>Materials</b><span>Cloth, Metal</span></div></div>", "diy_title": "Paper-Strip Bangle Stand (Red, Green, Blue, Gold)", "diy_cost": "₹0–₹10", "diy_time": "12 mins", "diy_concept": "Materials, Plurals & Process Steps", "diy_mode": "Group Sorting", "diy_materials": ["Coloured paper strips & glue", "Cardboard tube stand", "Printable sorting cards"], "diy_steps": ["Loop red, green, blue, and gold paper strips into rings.", "Slide them onto a cardboard rod with colour tags.", "Sequence the 4 steps of bangle-making."], "board_title": "GLASS BANGLES — 4 PLURAL RULES", "board_cards": [{"h": "Add -s / -es", "b": "bangle → bangles<br>box → boxes"}, {"h": "y → -ies", "b": "city → cities<br>story → stories"}, {"h": "f/fe → -ves", "b": "leaf → leaves<br>knife → knives"}], "game_title": "Plural Pop!", "game_text": "Hold up '1 leaf' or '1 city'. Teams race to shout and spell 'leaves!' or 'cities!' first."}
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