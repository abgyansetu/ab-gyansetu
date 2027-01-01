(function () {
  if (document.getElementById('gyanu-fab')) return;

  const style = document.createElement('style');
  style.textContent = `
    #gyanu-fab{position:fixed;right:12px;bottom:16px;z-index:9990;background:transparent;border:none;padding:0;cursor:grab;display:flex;flex-direction:column;align-items:center;opacity:.88;transition:opacity .18s,transform .18s;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none}
    #gyanu-fab:hover,#gyanu-fab:active{opacity:1;transform:scale(1.06)}
    .gy-mascot-ring{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#d97706);border:2.5px solid #fff;box-shadow:0 6px 16px rgba(15,41,71,.28);display:flex;align-items:center;justify-content:center;position:relative}
    .gy-online-dot{position:absolute;top:1px;right:1px;width:10px;height:10px;border-radius:50%;background:#22c55e;border:2px solid #fff}
    .gy-mascot-lbl{margin-top:-6px;background:#0f2947;color:#fef08a;font:800 8.5px/1 'Segoe UI',Arial,sans-serif;padding:2px 7px;border-radius:999px;border:1.5px solid #fff;letter-spacing:.3px;box-shadow:0 2px 6px rgba(15,41,71,.28)}
    .gy-head-ico{display:inline-flex;align-items:center;vertical-align:middle;margin-right:6px}
    .gs-ps-btn{display:inline-flex;align-items:center;gap:5px;margin-top:7px;background:linear-gradient(135deg,#0f2942,#1e4b75);color:#fff!important;text-decoration:none!important;font:700 12px/1 'Segoe UI',Arial,sans-serif;padding:7px 12px;border-radius:999px;box-shadow:0 2px 8px rgba(15,41,66,.2)}
    #gyanu-panel{position:fixed;right:12px;bottom:76px;width:332px;max-width:calc(100vw - 24px);background:#fff;border-radius:16px;box-shadow:0 14px 36px rgba(15,23,42,.26);border:1.5px solid #cbd5e1;z-index:9991;display:none;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif}
    #gyanu-panel.open{display:block}
    .gy-head{background:linear-gradient(135deg,#0f2942,#1e4b75);color:#fff;padding:10px 13px;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:13.5px}
    .gy-close{cursor:pointer;font-size:16px;line-height:1;opacity:.9;padding:0 4px}
    .gy-msgs{padding:10px;height:250px;overflow-y:auto;background:#f8fafc;font-size:12.5px}
    .gy-m{margin-bottom:8px;padding:7px 10px;border-radius:10px;line-height:1.45;word-wrap:break-word}
    .gy-bot{background:#e0f2fe;color:#0c4a6e;border-bottom-left-radius:2px}
    .gy-bot a{color:#0369a1;font-weight:700;text-decoration:underline}
    .gy-user{background:#0f2942;color:#fff;margin-left:36px;border-bottom-right-radius:2px}
    .gy-chips{display:flex;flex-wrap:wrap;gap:5px;padding:7px 10px;border-top:1px solid #e2e8f0;background:#fff}
    .gy-chip{font-size:11px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;padding:3px 9px;border-radius:999px;cursor:pointer;font-weight:600}
    .gy-chip:hover{background:#fde68a}
    .gy-inp-row{display:flex;border-top:1px solid #e2e8f0;background:#fff}
    .gy-inp-row input{flex:1;border:none;padding:9px 10px;font-size:12.5px;outline:none;color:#0f172a}
    .gy-inp-row button{border:none;background:#0f2942;color:#fff;padding:0 14px;font-weight:700;font-size:12.5px;cursor:pointer}
    @media print{#gyanu-fab,#gyanu-panel{display:none!important}}
  `;
  document.head.appendChild(style);

  const fab = document.createElement('button');
  fab.id = 'gyanu-fab';
  fab.type = 'button';
  fab.setAttribute('aria-label', 'Ask Gyanu');
  fab.title = 'Ask Gyanu (slide up/down to move)';
  fab.innerHTML = '<div class="gy-mascot-ring"><div class="gy-online-dot"></div><svg width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M12 19L32 10L52 19L32 27L12 19Z" fill="#0f2947"/><path d="M22 22V29C22 32 42 32 42 29V22" fill="#1e3a8a"/><circle cx="51" cy="24" r="2.3" fill="#fef08a"/><line x1="51" y1="19" x2="51" y2="23" stroke="#fef08a" stroke-width="2"/><ellipse cx="32" cy="42" rx="18" ry="16" fill="#fff8eb" stroke="#0f2947" stroke-width="2.5"/><circle cx="24" cy="40" r="6.5" fill="#fff" stroke="#0f2947" stroke-width="2.2"/><circle cx="40" cy="40" r="6.5" fill="#fff" stroke="#0f2947" stroke-width="2.2"/><line x1="30.5" y1="40" x2="33.5" y2="40" stroke="#0f2947" stroke-width="2.2"/><circle cx="24.5" cy="40" r="2.8" fill="#0f2947"/><circle cx="39.5" cy="40" r="2.8" fill="#0f2947"/><circle cx="25.5" cy="38.8" r="1" fill="#fff"/><circle cx="40.5" cy="38.8" r="1" fill="#fff"/><path d="M29 46L32 51L35 46Z" fill="#f97316" stroke="#9a3412" stroke-width="1"/></svg></div><div class="gy-mascot-lbl">Gyanu</div>';

  const panel = document.createElement('div');
  panel.id = 'gyanu-panel';
  panel.innerHTML = `
    <div class="gy-head">
      <span><span class="gy-head-ico"><svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M12 19L32 10L52 19L32 27L12 19Z" fill="#0f2947"/><path d="M22 22V29C22 32 42 32 42 29V22" fill="#1e3a8a"/><circle cx="51" cy="24" r="2.3" fill="#fef08a"/><line x1="51" y1="19" x2="51" y2="23" stroke="#fef08a" stroke-width="2"/><ellipse cx="32" cy="42" rx="18" ry="16" fill="#fff8eb" stroke="#0f2947" stroke-width="2.5"/><circle cx="24" cy="40" r="6.5" fill="#fff" stroke="#0f2947" stroke-width="2.2"/><circle cx="40" cy="40" r="6.5" fill="#fff" stroke="#0f2947" stroke-width="2.2"/><line x1="30.5" y1="40" x2="33.5" y2="40" stroke="#0f2947" stroke-width="2.2"/><circle cx="24.5" cy="40" r="2.8" fill="#0f2947"/><circle cx="39.5" cy="40" r="2.8" fill="#0f2947"/><circle cx="25.5" cy="38.8" r="1" fill="#fff"/><circle cx="40.5" cy="38.8" r="1" fill="#fff"/><path d="M29 46L32 51L35 46Z" fill="#f97316" stroke="#9a3412" stroke-width="1"/></svg></span>Gyanu — AB GyanSetu Guide</span>
      <span class="gy-close" id="gyanu-close" title="Close">✕</span>
    </div>
    <div class="gy-msgs" id="gyanu-msgs">
      <div class="gy-m gy-bot">Namaste! I'm <b>Gyanu</b> 🦉 — your smart AB GyanSetu buddy. Ask me about <b>Notes</b>, <b>Hindi &amp; English Grammar</b>, <b>KVS Paper Studio</b>, <b>TLM Studio</b>, <b>Worksheets</b>, <b>Water Cycle / Planets / GK</b>, <b>Tables</b> (try <i>“table of 7”</i>), or quick <b>Maths</b> (<i>25*4</i>)!</div>
    </div>
    <div class="gy-chips">
      <span class="gy-chip" data-q="Paper Setter">📝 Paper Setter</span>
      <span class="gy-chip" data-q="Word DOCX export">📄 Word / PDF</span>
      <span class="gy-chip" data-q="Replace or add question">🔄 Edit Qs</span>
      <span class="gy-chip" data-q="Class 4 & 5 Notes">📚 Notes (96 Ch.)</span>
      <span class="gy-chip" data-q="KVS Blueprint">📋 KVS Blueprint</span>
      <span class="gy-chip" data-q="TLM Studio">🎨 TLM Studio</span>
    </div>
    <div class="gy-inp-row">
      <input type="text" id="gyanu-inp" placeholder="Ask Gyanu anything..." />
      <button type="button" id="gyanu-send">Send</button>
    </div>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const msgs = panel.querySelector('#gyanu-msgs');
  const inp = panel.querySelector('#gyanu-inp');

  function toggle() { panel.classList.toggle('open'); if (panel.classList.contains('open')) inp.focus(); }
  let _gyDrag = false, _gyMoved = false, _gyStartY = 0, _gyStartBottom = 16;
  function _applyBottom(px) {
    const maxB = Math.max(16, window.innerHeight - 86);
    const clamped = Math.max(12, Math.min(maxB, Math.round(px)));
    fab.style.bottom = clamped + 'px';
    fab.style.top = 'auto';
    panel.style.bottom = Math.min(Math.max(12, clamped + 62), Math.max(72, window.innerHeight - 360)) + 'px';
    return clamped;
  }
  try {
    const savedB = parseInt(localStorage.getItem('ab_gyanu_bottom_px') || '', 10);
    if (!Number.isNaN(savedB) && savedB >= 12) _applyBottom(savedB);
  } catch (e) {}
  fab.addEventListener('pointerdown', (e) => {
    _gyDrag = true; _gyMoved = false; _gyStartY = e.clientY;
    _gyStartBottom = parseInt(getComputedStyle(fab).bottom, 10) || 16;
    if (fab.setPointerCapture) try { fab.setPointerCapture(e.pointerId); } catch (err) {}
  });
  fab.addEventListener('pointermove', (e) => {
    if (!_gyDrag) return;
    const dy = _gyStartY - e.clientY;
    if (Math.abs(dy) > 6) {
      _gyMoved = true;
      _applyBottom(_gyStartBottom + dy);
    }
  });
  fab.addEventListener('pointerup', () => {
    if (!_gyDrag) return;
    _gyDrag = false;
    if (_gyMoved) {
      try { localStorage.setItem('ab_gyanu_bottom_px', String(parseInt(fab.style.bottom, 10) || 16)); } catch (e) {}
    } else {
      toggle();
    }
  });
  fab.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  panel.querySelector('#gyanu-close').addEventListener('click', toggle);

  function addMsg(html, cls) {
    const d = document.createElement('div');
    d.className = 'gy-m ' + cls;
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  // Scored offline knowledge base covering English, Hindi & Hinglish queries
  const KB = [
    {
      keys: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'good morning', 'good evening', 'hlo', 'hii'],
      exactWord: true,
      ans: `Namaste! How can I help you today? You can ask about:<br>• <b>Paper Setter</b> &amp; <b>Word (.docx) / PDF export</b><br>• <b>Class 4 &amp; 5 NCERT Notes</b> (96 chapters)<br>• <b>KVS 2026–27 Blueprint</b> &amp; <b>Competencies</b><br>• <b>Grammar, FLN, Quizzes, Worksheets, Assembly Corner</b>`
    },
    {
      keys: ['who are you', 'what are you', 'tum kaun', 'kaun ho', 'about gyanu', 'your name'],
      ans: `I'm <b>Gyanu</b>, the built-in offline guide for <b>AB GyanSetu</b>. I help students and teachers quickly find notes, tools, KVS blueprints, and instructions — without collecting any personal data.`
    },
    {
      keys: ['thank', 'thanks', 'dhanyawad', 'shukriya', 'thx', 'great', 'awesome', 'nice', 'bahut accha', 'good job'],
      ans: `You're welcome! Happy teaching and learning on <b>AB GyanSetu</b>. Let me know if you need anything else.`
    },
    {
      keys: ['abhishek', 'creator', 'educator', 'founder', 'owner', 'who made', 'kisne banaya', 'teacher behind', 'burdwan', 'bardhaman'],
      ans: `<b>AB GyanSetu</b> is a personal learning initiative created by <b>Abhishek Prajapati</b> (Primary School Educator) to make competency-based resources, notes, lesson plans, and KVS tools easy to access for students and teachers.`
    },
    {
      keys: ['docx', 'word', 'doc', 'export', 'download', 'pdf', 'print', 'corrupt', 'format'],
      ans: `In the <a href="paper-setter.html">Paper Setter →</a>:<br>• Use <b>Print / PDF</b> for instant A4 print-ready PDF.<br>• Use <b>Download Word (.docx)</b> for a genuine Microsoft Word file with real KVS &amp; PM SHRI logos, fixed tables, CG/Competency grid, and Page 2 Answer Key.<br>• Action buttons (<i>Replace, Delete, + Image</i>) automatically hide when printing.`
    },
    {
      keys: ['replace', 'delete', 'remove', 'edit', 'custom', 'change question', 'hard question', 'hatakar', 'badalna', 'khud ka'],
      ans: `You can edit every question inside <a href="paper-setter.html">Paper Setter →</a>:<br>• Tap <b>🔄 Replace</b> on any question → use <b>Auto-Pick Another Q</b> or type your own.<br>• Tap <b>🗑️</b> to delete a question (marks &amp; grid auto-update).<br>• Use <b>➕ Add Custom / Hard Q</b> at the top to add extra questions.<br>• Tap any text directly to edit it inline.`
    },
    {
      keys: ['image', 'photo', 'picture', 'diagram', 'creative writing', 'upload image', 'tasveer', 'chitra'],
      ans: `To add a picture question (for <i>Creative Writing, Picture Composition, Maths, or TWAU</i>), open <a href="paper-setter.html">Paper Setter →</a> and tap <b>📷 + Image</b> right inside any question row. Your image stays local in your browser and prints cleanly.`
    },
    {
      keys: ['lat', 'learning assessment', 'class test', 'practice paper', 'sample paper', 'difficulty', 'easy', 'hard', 'balanced', 'level'],
      boost: 6,
      ans: `The <a href="paper-setter.html">Paper Setter →</a> supports <b>7 exam types</b>: PT-1, Half Yearly, PT-2, Annual, <b>Class Test</b>, <b>LAT (Learning Assessment Test)</b>, and <b>Sample / Practice Paper</b>.<br>Choose your level with the <b>Difficulty</b> dropdown: <i>Balanced (30/50/20)</i>, <i>Easy (50/40/10)</i>, or <i>Hard (20/30/50)</i>.`
    },
    {
      keys: ['unseen', 'passage', 'comprehension', 'reading passage', 'gadyansh'],
      ans: `For <b>English &amp; Hindi</b> papers, unseen passages are built naturally into Section A and rotate automatically when you tap <b>Shuffle Questions</b>. You can also click inside the passage box to edit it directly.`
    },
    {
      keys: ['paper', 'setter', 'question paper', 'exam', 'pt-1', 'pt-2', 'pt1', 'pt2', 'half yearly', 'annual', 'shuffle', 'answer key'],
      ans: `Open the <b>KVS 2026–27 Question Paper Setter</b> here: <a href="paper-setter.html">Open Paper Setter →</a><br>Includes exact CG/Competency pills, Shuffle, Replace/Delete, Image Upload, Answer Key, clean PDF, and native Word (<b>.docx</b>) export.`
    },
    {
      keys: ['internal', 'mdp', 'sea', 'pbl', 'notebook', 'oral', 'marking', 'assessment', 'weightage'],
      ans: `<b>KVS Internal Assessment (outside written paper):</b><br>• MDP: <b>20 marks</b><br>• Oral / Communication: <b>20 marks</b><br>• PT (reduced): <b>10 marks</b><br>• SEA / PBL: <b>5 marks</b> · Notebook: <b>5 marks</b>`
    },
    {
      keys: ['blueprint', 'cg', 'competenc', 'cct', 'kvs', 'ncf', 'nep'],
      ans: `<b>KVS 2026–27 Blueprint (Classes III–V):</b><br>• <b>English &amp; Hindi:</b> PT = 30m (1 Hr), HY/Annual = 40m (1½ Hr), Sec C = 5m.<br>• <b>Maths &amp; TWAU:</b> PT = 30m (18 Qs), HY/Annual = 40m (22 Qs), Sec C = 4m.<br>• Minimum <b>50% questions</b> should be <b>CCT-based</b> (Creative &amp; Critical Thinking).`
    },
    {
      keys: ['class 4', '4th', 'iv'],
      ans: `<b>Class 4</b> has <b>49 chapters</b> live in 7-section Gold Standard format across <b>English (Santoor)</b>, <b>Hindi (Veena)</b>, <b>Mathematics (Maths Mela)</b>, and <b>TWAU (Our Wondrous World)</b>. Open <b>NCERT Notes</b> or search any chapter name in the top bar.`
    },
    {
      keys: ['class 5', '5th', 'v'],
      exactWord: true,
      ans: `<b>Class 5</b> has <b>47 chapters</b> live across <b>English</b>, <b>Hindi</b>, <b>Mathematics</b>, and <b>TWAU</b> in the 7-section format. Check <b>NCERT Notes</b> or type the chapter name in the top Search Bar.`
    },
    {
      keys: ['class 3', '3rd', 'iii'],
      exactWord: true,
      ans: `<b>Class 3</b> resources are available in <b>Quick Access — For Classes</b> on the homepage, including notes, worksheets, and practice items as they are added.`
    },
    {
      keys: ['twau', 'evs', 'world around us', 'science', 'nature'],
      ans: `On AB GyanSetu, Environmental Studies is organized under the New NCERT subject name <b>TWAU (The World Around Us)</b> with chapter-wise notes, activities, and competency-based questions.`
    },
    {
      keys: ['note', 'chapter', 'ncert', 'subject', 'hindi', 'math', 'maths', 'english', 'santoor', 'veena', 'mela'],
      ans: `All <b>96 chapters</b> (Class 4: 49 ch. · Class 5: 47 ch.) across <b>English, Hindi, Maths, and TWAU</b> are live in the 7-section format. Open <b>NCERT Notes</b> from the homepage or use the top <b>Search Bar</b> to jump to any chapter.`
    },
    {
      keys: ['grammar', 'noun', 'verb', 'tense', 'adjective', 'pronoun', 'sentence', 'punctuation', 'plural'],
      ans: `Visit the <b>Grammar Hub</b> from the top menu or homepage cards for structured English grammar lessons, rules, and practice exercises for Classes 4 and 5.`
    },
    {
      keys: ['fln', 'reading', 'wpm', 'matra', 'nipun', 'mental math', 'fluency', 'tracker'],
      ans: `Open <b>FLN &amp; Reading Mission</b> on the homepage for the <b>WPM Reading Timer</b>, <b>Hindi Matra Cards</b>, <b>Mental Math</b> practice, and <b>NIPUN Tracker</b>.`
    },
    {
      keys: ['assembly', 'thought', 'word of the day', 'pronunciation', 'morning', 'suvichar'],
      ans: `Open <b>Assembly Corner</b> on the homepage for <b>100 English &amp; Hindi words</b> with audio pronunciation plus daily famous thoughts for morning assembly.`
    },
    {
      keys: ['quiz', 'quizzes', 'mcq', 'certificate', 'score', 'practice test'],
      ans: `Visit <b>Quizzes &amp; Tests</b> from the top navigation or homepage card for class-wise interactive quizzes and instant practice feedback.`
    },
    {
      keys: ['worksheet', 'activity', 'activities', 'project', 'homework', 'printable'],
      ans: `Check <b>Worksheets</b> and <b>Activities &amp; Projects</b> on the homepage for printable practice sheets, classroom activities, and PBL ideas.`
    },
    {
      keys: ['tlm', 'lesson plan', 'lesson', 'teacher corner', 'teachers corner', 'cbq', 'teaching'],
      ans: `Open <b>Teacher's Corner</b> on the homepage for:<br>• <b>1-Click KVS Lesson Plans</b> (PDF &amp; Word) with TLM, Homework &amp; CBQs<br>• <b>📝 Open Paper Setter →</b> (<a href="paper-setter.html">direct link</a>)<br>• <b>TLM Studio</b> visual teaching cards`
    },
    {
      keys: ['watermark', 'logo', 'kv logo', 'pm shri', 'print border', 'border'],
      ans: `On printable <b>AB GyanSetu</b> worksheets, a clean <b>4-sided border watermark</b> (<i>AB GyanSetu • Prepared by ABHISHEK PRAJAPATI</i>) runs around the edges while the center stays <b>100% pure white</b> for easy reading! The subtle center watermark appears only in the website view. Inside <a href="paper-setter.html">KVS Paper Studio →</a>, KVS &amp; PM SHRI logos can be toggled anytime.`
    },
    {
      keys: ['privacy', 'data', 'login', 'password', 'email', 'safe', 'store', 'save', 'personal'],
      ans: `<b>Zero Personal Data Policy:</b> AB GyanSetu does not collect or store any email, name, password, or generated question paper. The Paper Setter runs 100% locally in your browser.`
    },
    {
      keys: ['search', 'find', 'dhund', 'kahan', 'where'],
      ans: `Use the <b>Search Bar</b> at the top of the page — type any chapter name (like <i>Fractions</i>, <i>आहार</i>, <i>Living Together</i>) or tool name (<i>Paper</i>, <i>TLM</i>, <i>Grammar</i>) for instant clickable results.`
    },
    {
      keys: ['hindi grammar', 'hindi vyakaran', 'vyakaran', 'व्याकरण', 'हिंदी व्याकरण'],
      ans: `Open <b>Grammar Hub</b> → tap the <b>🇮🇳 हिंदी व्याकरण</b> tab (Amber/Kesariya theme). You get pure Hindi notes, comparison tables, memory tricks, <b>17+ interactive questions</b>, <b>10 written Q&amp;As + unseen passage</b>, and a <b>30-mark printable A4 worksheet</b> with a clean 4-sided border watermark!`
    },
    {
      keys: ['sangya', 'संज्ञा', 'noun hindi'],
      ans: `<b>संज्ञा (Noun):</b> किसी व्यक्ति, वस्तु, स्थान, प्राणी या भाव के नाम को संज्ञा कहते हैं — जैसे: <i>राम, बर्धमान, गंगा, किताब, मिठास</i>।<br><b>3 मुख्य भेद:</b> ① व्यक्तिवाचक ② जातिवाचक ③ भाववाचक। पूरा पाठ और 30-अंक वर्कशीट <b>Grammar Hub → हिंदी व्याकरण</b> में देखें!`
    },
    {
      keys: ['sarvanam', 'सर्वनाम', 'pronoun hindi'],
      ans: `<b>सर्वनाम (Pronoun):</b> जो शब्द संज्ञा के स्थान पर आते हैं, जैसे: <i>मैं, हम, तुम, आप, वह, वे, यह, कौन, क्या, कोई, कुछ, स्वयं</i>। पूरा पाठ, ट्रिक्स और अभ्यास <b>Grammar Hub → हिंदी व्याकरण</b> में उपलब्ध है!`
    },
    {
      keys: ['visheshan', 'विशेषण', 'विशेष्य', 'adjective hindi'],
      ans: `<b>विशेषण (Adjective):</b> संज्ञा या सर्वनाम की विशेषता बताने वाले शब्द — जैसे <i>मीठा आम, पाँच किताबें, दो लीटर दूध</i>। जिसकी विशेषता बताई जाए उसे <b>विशेष्य</b> कहते हैं। (4 भेद: गुणवाचक, संख्यावाचक, परिमाणवाचक, सार्वनामिक)।`
    },
    {
      keys: ['varn', 'matra', 'anuswar', 'chandrabindu', 'वर्ण', 'मात्रा', 'अनुस्वार', 'चंद्रबिंदु', 'रेफ', 'पदेन'],
      ans: `<b>वर्ण, मात्रा व बिंदु नियम:</b><br>• हिंदी में <b>11 स्वर</b> और <b>33 मूल व्यंजन</b> हैं।<br>• <b>अनुस्वार (ं):</b> आवाज़ केवल नाक से (<i>रंग, पंख, सुंदर</i>)।<br>• <b>चंद्रबिंदु (ँ):</b> आवाज़ नाक + मुँह दोनों से (<i>आँख, चाँद, माँ</i>)। ऊपर मात्रा हो तो सिर्फ़ बिंदु (<i>मैं, हैं, नहीं</i>)!`
    },
    {
      keys: ['water cycle', 'evaporation', 'condensation', 'precipitation', 'जल चक्र'],
      ans: `💧 <b>Water Cycle (जल चक्र) — 4 Simple Steps:</b><br>1. <b>Evaporation:</b> Sun heats water → turns into vapour.<br>2. <b>Condensation:</b> Vapour cools high up → forms clouds.<br>3. <b>Precipitation:</b> Heavy clouds fall as rain/snow.<br>4. <b>Collection:</b> Water flows back into rivers, lakes &amp; underground.`
    },
    {
      keys: ['photosynthesis', 'plant food', 'leaf food', 'प्रकाश संश्लेषण'],
      ans: `🌿 <b>Photosynthesis:</b> Green leaves make food for the plant using <b>sunlight + water + air (CO₂)</b> with the help of green pigment <b>chlorophyll</b>. They release fresh <b>oxygen</b>!`
    },
    {
      keys: ['planet', 'solar system', 'planets', 'सौर मंडल', 'ग्रह'],
      ans: `🪐 <b>8 Planets of our Solar System (in order from Sun):</b><br>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.<br><i>Tip:</i> <b>Earth</b> is our home (3rd); <b>Jupiter</b> is the largest!`
    },
    {
      keys: ['balanced diet', 'nutrition', 'food group', 'संतुलित आहार'],
      ans: `🍽️ <b>Balanced Diet (3 Main Food Groups):</b><br>• <b>Energy-giving:</b> Rice, Roti, Potato<br>• <b>Body-building:</b> Dal, Milk, Egg, Paneer<br>• <b>Protective:</b> Fruits &amp; Green Vegetables`
    },
    {
      keys: ['solid', 'liquid', 'gas', 'states of matter', 'पदार्थ की अवस्था'],
      ans: `🧊 <b>3 States of Matter:</b><br>• <b>Solid:</b> Fixed shape (Ice, Book)<br>• <b>Liquid:</b> Flows, takes container shape (Water, Milk)<br>• <b>Gas:</b> Spreads freely (Air, Steam)`
    },
    {
      keys: ['renewable', 'fossil', 'solar energy', 'wind energy', 'नवीकरणीय'],
      ans: `☀️ <b>Clean (Renewable) Energy:</b> Sun, Wind, Water — never run out!<br>🛢️ <b>Limited (Fossil) Fuels:</b> Coal, Petrol, Diesel — take millions of years to form, so save energy!`
    },
    {
      keys: ['green bin', 'blue bin', 'waste', 'compost', 'recycle', 'कचरा'],
      ans: `♻️ <b>3-Bin Waste Sorting:</b><br>• <b>Green Bin (Wet):</b> Peels, food scraps, leaves → Compost<br>• <b>Blue Bin (Dry):</b> Paper, cans, clean plastic → Recycle<br>• <b>Reuse:</b> Jars, cloth bags &amp; old boxes!`
    },
    {
      keys: ['angle', 'acute', 'obtuse', 'right angle', 'straight angle', 'कोण'],
      ans: `📐 <b>Types of Angles:</b><br>• <b>Acute:</b> Less than 90° (sharp)<br>• <b>Right:</b> Exactly 90° (L-shape)<br>• <b>Obtuse:</b> Between 90° and 180° (wide)<br>• <b>Straight:</b> Exactly 180° (flat line)`
    },
    {
      keys: ['perimeter', 'area', 'परिमाप', 'क्षेत्रफल'],
      ans: `📏 <b>Perimeter (Boundary):</b><br>• Square = <b>4 × side</b><br>• Rectangle = <b>2 × (L + B)</b><br>🟩 <b>Area (Inside Surface):</b><br>• Square = <b>side × side</b><br>• Rectangle = <b>L × B</b>`
    },
    {
      keys: ['convert', 'unit', 'km', 'metre', 'gram', 'litre', '1 kg', '1 km', '1 l'],
      ans: `⚖️ <b>Quick Metric Conversions:</b><br>• 1 km = <b>1,000 m</b> &nbsp;|&nbsp; 1 m = <b>100 cm</b> &nbsp;|&nbsp; 1 cm = <b>10 mm</b><br>• 1 kg = <b>1,000 g</b> &nbsp;|&nbsp; ½ kg = <b>500 g</b> &nbsp;|&nbsp; ¼ kg = <b>250 g</b><br>• 1 L = <b>1,000 mL</b> &nbsp;|&nbsp; 1 hr = <b>60 min</b> &nbsp;|&nbsp; 1 min = <b>60 sec</b>`
    },
    {
      keys: ['symmetry', 'sammiti', 'सममिति'],
      ans: `🦋 <b>Lines of Symmetry:</b><br>• Square: <b>4</b> &nbsp;|&nbsp; Rectangle: <b>2</b> &nbsp;|&nbsp; Circle: <b>Infinite</b><br>• Letters <b>A, H, M, O, T</b> have symmetry; <b>F, G, P, R</b> do not!`
    },
    {
      keys: ['national symbol', 'national animal', 'national bird', 'national flower', 'national anthem', 'राष्ट्रीय'],
      ans: `🇮🇳 <b>India’s National Symbols:</b><br>• Animal: <b>Bengal Tiger</b> &nbsp;|&nbsp; Bird: <b>Peacock</b><br>• Flower: <b>Lotus</b> &nbsp;|&nbsp; Fruit: <b>Mango</b><br>• Tree: <b>Banyan</b> &nbsp;|&nbsp; Anthem: <b>Jana Gana Mana</b><br>• Song: <b>Vande Mataram</b> &nbsp;|&nbsp; Capital: <b>New Delhi</b>`
    },
    {
      keys: ['study tip', 'exam tip', 'motivation', 'nervous', 'padhai', 'पढ़ाई कैसे'],
      ans: `🌟 <b>Smart Study Tip:</b> Read for 20 minutes, take a 5-minute break, and practice writing answers without peeking (use our <b>Hide All Answers</b> button!). Small daily steps always win — you’ve got this! 💪`
    },
    {
      keys: ['creator', 'who made', 'abhishek', 'owner', 'built', 'kisne banaya'],
      ans: `<b>AB GyanSetu</b> is created by <b>Abhishek Prajapati</b> (Primary Educator, PM SHRI KV Burdwan) as a free, simple learning &amp; teaching hub for students and teachers.`
    }
  ];

  function tryMath(raw) {
    const cleaned = raw.toLowerCase().replace(/what is|calculate|solve|kitna hoga|equals?|\?/g, '').replace(/×/g,'*').replace(/÷/g,'/').trim();
    if (/^[\d\s+\-*/().]{3,40}$/.test(cleaned) && /[+\-*/]/.test(cleaned)) {
      try {
        const res = Function('"use strict"; return (' + cleaned + ')')();
        if (typeof res === 'number' && isFinite(res)) {
          return `🧮 <b>${cleaned.replace(/\s+/g,' ')}</b> = <b>${Number.isInteger(res) ? res : res.toFixed(2)}</b>`;
        }
      } catch (e) {}
    }
    return null;
  }

  function tryMiniAI(raw) {
    const q = raw.toLowerCase().trim();
    // Multiplication table: "table of 7", "7 ka pahada", "12 table"
    let m = q.match(/(?:table\s*(?:of)?|pahada|पहाड़ा)\s*(\d{1,2})/) || q.match(/^(\d{1,2})\s*(?:table|ka pahada|का पहाड़ा)$/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n >= 1 && n <= 30) {
        const rows = [];
        for (let i = 1; i <= 10; i++) rows.push(`${n} × ${i} = <b>${n * i}</b>`);
        return `✖️ <b>Table of ${n}:</b><br>` + rows.join(' &nbsp;|&nbsp; ');
      }
    }
    // Even / Odd check
    m = q.match(/(?:even|odd|sam|visham)\D*(\d+)/) || q.match(/(\d+)\s*(?:even|odd|sam|visham)/);
    if (m) {
      const n = parseInt(m[1], 10);
      return n % 2 === 0
        ? `🔢 <b>${n}</b> is an <b>Even number (सम संख्या)</b> — divisible by 2.`
        : `🔢 <b>${n}</b> is an <b>Odd number (विषम संख्या)</b> — leaves remainder 1 when divided by 2.`;
    }
    // Square / Double / Half
    m = q.match(/(square|double|half)\s*(?:of)?\s*(\d+(?:\.\d+)?)/);
    if (m) {
      const num = parseFloat(m[2]);
      if (m[1] === 'square') return `🧮 Square of <b>${num}</b> = <b>${num * num}</b>`;
      if (m[1] === 'double') return `🧮 Double of <b>${num}</b> = <b>${num * 2}</b>`;
      if (m[1] === 'half') return `🧮 Half of <b>${num}</b> = <b>${num / 2}</b>`;
    }
    return null;
  }

  // Universal Live Auto-Scanner: reads ALL website modules, Hindi Grammar, TLM & live DOM cards/chapters automatically!
  function tryLiveSiteData(raw) {
    const q = raw.toLowerCase().trim();
    const tokens = q.split(/\s+/).filter(w => w.length >= 2 && !['what','is','are','the','how','to','where','kya','hai','ka','ki','ke','me','in','on','for','about','tell','show','find','batao','kahan'].includes(w));
    if (!tokens.length) return null;

    // 1. Live Hindi Grammar data (auto-updates whenever new chapters are added to hindi-grammar.js)
    try {
      const hg = window.AB_HINDI_GRAMMAR_DATA;
      if (hg && typeof hg === 'object') {
        for (const cls of Object.keys(hg)) {
          for (const ch of (hg[cls] || [])) {
            const hay = ((ch.title || '') + ' ' + (ch.id || '') + ' ' + (ch.goal || '')).toLowerCase();
            if (tokens.some(t => hay.includes(t))) {
              const iq = (ch.mcqs?.length || 0) + (ch.sortItems?.length || 0) + (ch.tfItems?.length || 0) + (ch.fillItems?.length || 0);
              return `📘 <b>कक्षा ${cls} · ${ch.title}</b><br>${ch.goal || ''}<br>✨ इसमें <b>${iq} अभ्यास प्रश्न</b>, <b>${ch.qa?.length || 0} लिखित प्रश्नोत्तर</b> और <b>${ch.ws?.marks || 15} अंक की प्रिंट वर्कशीट</b> है। ऊपर <b>Grammar Hub → हिंदी व्याकरण</b> में खोलें!`;
            }
          }
        }
      }
    } catch (e) {}

    // 2. Universal Live DOM Scanner: automatically finds ANY newly added section, note, English grammar topic, TLM card, quiz, or activity on the site!
    try {
      const nodes = document.querySelectorAll('[id$="Page"] h1, [id$="Page"] h2, [id$="Page"] h3, .gh-tchip, .hg-tchip, .ab-card, .hub-nav-btn, [data-goto], .nn-ch-title, .tlm-card b');
      const matches = [];
      const seen = new Set();
      nodes.forEach(el => {
        if (matches.length >= 3) return;
        const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!txt || txt.length < 3 || txt.length > 90) return;
        const low = txt.toLowerCase();
        if (seen.has(low)) return;
        const hitCount = tokens.filter(t => low.includes(t)).length;
        if (hitCount > 0) {
          seen.add(low);
          const pageEl = el.closest('[id$="Page"]');
          const pageName = pageEl ? pageEl.id.replace(/Page$/,'').replace(/([A-Z])/g,' $1').trim() : 'Home';
          const shortSnippet = (el.parentElement && el.parentElement.querySelector('p')) ? (el.parentElement.querySelector('p').textContent || '').replace(/\s+/g,' ').trim().slice(0, 95) : '';
          matches.push({ txt, pageName, shortSnippet, hitCount });
        }
      });
      if (matches.length) {
        matches.sort((a, b) => b.hitCount - a.hitCount);
        return `🔎 <b>Found on AB GyanSetu:</b><br>` + matches.map(m =>
          `• <b>${m.txt.replace(/</g,'&lt;')}</b> <i>(${m.pageName})</i>${m.shortSnippet ? '<br><small>' + m.shortSnippet.replace(/</g,'&lt;') + '…</small>' : ''}`
        ).join('<br>') + `<br><small>💡 Use the top <b>Search Bar</b> to jump right there in 1 tap!</small>`;
      }
    } catch (e) {}
    return null;
  }

  function answer(raw) {
    const mathAns = tryMath(raw);
    if (mathAns) return mathAns;
    const miniAns = tryMiniAI(raw);
    if (miniAns) return miniAns;

    const q = raw.toLowerCase().trim();
    let best = null, bestScore = 0;

    for (const item of KB) {
      let score = 0;
      for (const k of item.keys) {
        if (item.exactWord) {
          const re = new RegExp('(^|\\s|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|\\s|[^a-z0-9])', 'i');
          if (re.test(q)) score += k.length + 2;
        } else {
          if (q.includes(k)) score += k.length + 1;
        }
      }
      if (score > 0 && item.boost) score += item.boost;
      if (score > bestScore) { bestScore = score; best = item; }
    }

    if (best) return best.ans;
    const liveAns = tryLiveSiteData(raw);
    if (liveAns) return liveAns;

    return `I don't have a specific offline answer for <i>"${raw.replace(/</g,'&lt;')}"</i> yet. Try asking about:<br>• <b>Paper Setter</b>, <b>Word (.docx)</b>, <b>Replace/Delete Qs</b>, or <b>Image Upload</b><br>• <b>Class 4 / 5 Notes</b>, <b>Grammar</b>, <b>FLN</b>, <b>Quizzes</b>, <b>Assembly</b>, or <b>TLM</b><br>• Or a quick math sum like <code>15 * 12</code>.<br><a href="paper-setter.html">Open Paper Setter →</a>`;
  }

  function handleSend(text) {
    const val = (text ?? inp.value).trim();
    if (!val) return;
    addMsg(val.replace(/</g, '&lt;'), 'gy-user');
    inp.value = '';
    setTimeout(() => addMsg(answer(val), 'gy-bot'), 150);
  }

  panel.querySelector('#gyanu-send').addEventListener('click', () => handleSend());
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSend(); });
  panel.querySelectorAll('.gy-chip').forEach((c) => {
    c.addEventListener('click', () => handleSend(c.getAttribute('data-q')));
  });

  function injectPaperSetterLink() {
    if (document.getElementById('gs-auto-ps-link')) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const txt = (node.nodeValue || '').trim();
      if (txt.includes('Open Lesson Plan')) {
        let host = node.parentElement;
        if (!host) continue;
        if (host.tagName === 'SPAN' && host.parentElement && (host.parentElement.tagName === 'A' || host.parentElement.tagName === 'BUTTON')) {
          host = host.parentElement;
        }
        const btn = document.createElement('a');
        btn.id = 'gs-auto-ps-link';
        btn.href = 'paper-setter.html';
        btn.className = 'gs-ps-btn';
        btn.textContent = '📝 KVS Paper Studio →';
        btn.addEventListener('click', (e) => { e.stopPropagation(); });
        host.insertAdjacentElement('afterend', btn);
        return;
      }
    }
  }

  function injectTeachersCornerTab() {
    if (!document.getElementById('gs-tc-ps-style')) {
      const st = document.createElement('style');
      st.id = 'gs-tc-ps-style';
      st.textContent = `
        #tcSwPs.gs-ps-tab{display:flex;align-items:center;justify-content:space-between;gap:8px;text-decoration:none;background:linear-gradient(90deg,#fffbeb,#fef3c7)!important;color:#78350f!important;border:1.5px solid #f59e0b!important;font-weight:800;padding:11px 16px;border-radius:10px;cursor:pointer;transition:transform .15s,box-shadow .15s}
        #tcSwPs.gs-ps-tab:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(245,158,11,.25)}
        #tcSwPs .gs-ps-new-tag{background:#ea580c;color:#fff;font-size:10px;font-weight:900;padding:3px 8px;border-radius:999px;letter-spacing:.3px;white-space:nowrap}
        @media(max-width:620px){
          .ab-v2-category .ab-v2-card-copy b{padding-right:42px}
        }
      `;
      document.head.appendChild(st);
    }
    const oldStrip = document.getElementById('gs-kvs-ps-strip');
    if (oldStrip) oldStrip.remove();
    if (document.getElementById('tcSwPs')) return;
    const switcher = document.querySelector('#lessonPlanPage .tc-switcher') || document.querySelector('.tc-switcher');
    if (!switcher) return;
    const tab = document.createElement('a');
    tab.id = 'tcSwPs';
    tab.className = 'tc-sw-btn gs-ps-tab';
    tab.href = 'paper-setter.html';
    tab.innerHTML = '<span>📝 KVS Paper Studio</span><span class="gs-ps-new-tag">NEW →</span>';
    switcher.appendChild(tab);
  }

  function runInjectors() {
    injectPaperSetterLink();
    injectTeachersCornerTab();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runInjectors);
  else runInjectors();
  setTimeout(runInjectors, 600);
  setTimeout(runInjectors, 1800);
})();