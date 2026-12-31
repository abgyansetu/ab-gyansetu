(function () {
  if (document.getElementById('gyanu-fab')) return;

  const style = document.createElement('style');
  style.textContent = `
    #gyanu-fab{position:fixed;right:0;top:54%;transform:translateY(-50%);z-index:9990;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;border:2px solid #fff;border-right:none;border-radius:999px 0 0 999px;padding:10px 13px 10px 15px;font:800 13px/1 'Segoe UI',Arial,sans-serif;box-shadow:-4px 6px 18px rgba(234,88,12,.45);cursor:pointer;display:flex;align-items:center;gap:6px;transition:padding-right .15s}
    #gyanu-fab:hover{padding-right:18px}
    .gs-ps-btn{display:inline-flex;align-items:center;gap:5px;margin-top:7px;background:linear-gradient(135deg,#0f2942,#1e4b75);color:#fff!important;text-decoration:none!important;font:700 12px/1 'Segoe UI',Arial,sans-serif;padding:7px 12px;border-radius:999px;box-shadow:0 2px 8px rgba(15,41,66,.2)}
    #gyanu-panel{position:fixed;right:12px;top:54%;transform:translateY(-50%);width:332px;max-width:calc(100vw - 28px);background:#fff;border-radius:14px;box-shadow:0 14px 36px rgba(15,23,42,.24);border:1px solid #cbd5e1;z-index:9991;display:none;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif}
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
  fab.innerHTML = '<span>✨</span><span>Ask Gyanu</span>';

  const panel = document.createElement('div');
  panel.id = 'gyanu-panel';
  panel.innerHTML = `
    <div class="gy-head">
      <span>🤖 Gyanu — AB GyanSetu Guide</span>
      <span class="gy-close" id="gyanu-close" title="Close">✕</span>
    </div>
    <div class="gy-msgs" id="gyanu-msgs">
      <div class="gy-m gy-bot">Namaste! I'm <b>Gyanu</b>, your smart AB GyanSetu guide. Ask me anything about the <b>Paper Setter</b>, <b>DOCX / PDF export</b>, <b>Class 4 &amp; 5 Notes</b>, <b>KVS Blueprint</b>, <b>Grammar</b>, <b>FLN</b>, <b>Assembly</b>, <b>Quizzes</b>, <b>TLM Studio</b>, or try a quick math calculation!</div>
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
  fab.addEventListener('click', toggle);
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
      keys: ['watermark', 'logo', 'kv logo', 'pm shri'],
      ans: `The AB GyanSetu watermark appears on <b>Notes</b> pages (auto-hidden when printed). Inside the <a href="paper-setter.html">Paper Setter →</a>, the watermark is <b>OFF by default</b>, and <b>KVS &amp; PM SHRI logos</b> can be toggled on/off with one checkbox.`
    },
    {
      keys: ['privacy', 'data', 'login', 'password', 'email', 'safe', 'store', 'save', 'personal'],
      ans: `<b>Zero Personal Data Policy:</b> AB GyanSetu does not collect or store any email, name, password, or generated question paper. The Paper Setter runs 100% locally in your browser.`
    },
    {
      keys: ['search', 'find', 'dhund', 'kahan', 'where'],
      ans: `Use the <b>Search Bar</b> at the top of the page — type any chapter name (like <i>Fractions</i>, <i>आहार</i>, <i>Living Together</i>) or tool name (<i>Paper</i>, <i>TLM</i>, <i>Grammar</i>) for instant clickable results.`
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

  function answer(raw) {
    const mathAns = tryMath(raw);
    if (mathAns) return mathAns;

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

  function injectTopPaperStudioStrip() {
    if (!document.getElementById('gs-ps-strip-style')) {
      const st = document.createElement('style');
      st.id = 'gs-ps-strip-style';
      st.textContent = `
        .gs-ps-strip{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 14px;background:linear-gradient(90deg,#0b2e59,#0f5288);color:#fff;border-bottom:2px solid #f5c34a;text-decoration:none;font-family:inherit;line-height:1.25}
        .gs-ps-strip:hover{filter:brightness(1.06)}
        .gs-ps-strip-left{display:flex;align-items:center;gap:8px;min-width:0}
        .gs-ps-strip-new{background:#f5c34a;color:#082f59;font-size:9px;font-weight:900;padding:2px 6px;border-radius:4px;letter-spacing:.4px;flex-shrink:0}
        .gs-ps-strip-copy{display:flex;flex-direction:column;min-width:0}
        .gs-ps-strip-copy b{font-size:13px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .gs-ps-strip-copy small{font-size:10.5px;color:#dbeafe;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .gs-ps-strip-btn{background:#f5c34a;color:#082f59;font-size:11.5px;font-weight:900;padding:5px 12px;border-radius:999px;white-space:nowrap;flex-shrink:0}
        @media(max-width:620px){
          .gs-ps-strip{padding:6px 11px;gap:8px}
          .gs-ps-strip-copy b{font-size:12px}
          .gs-ps-strip-copy small{font-size:9.5px}
          .gs-ps-strip-btn{font-size:10.5px;padding:4px 10px}
          .ab-v2-category .ab-v2-card-copy b{padding-right:42px}
        }
      `;
      document.head.appendChild(st);
    }
    if (document.getElementById('gs-kvs-ps-strip')) return;
    const nav = document.querySelector('nav.hub-nav.ab-main-nav') || document.querySelector('nav.hub-nav');
    if (!nav) return;
    const strip = document.createElement('a');
    strip.id = 'gs-kvs-ps-strip';
    strip.className = 'gs-ps-strip';
    strip.href = 'paper-setter.html';
    strip.innerHTML = '<span class="gs-ps-strip-left"><span class="gs-ps-strip-new">NEW</span><span class="gs-ps-strip-copy"><b>📝 KVS Paper Studio</b><small>PT-1, PT-2 &amp; SEE Papers + Blueprint (.docx)</small></span></span><span class="gs-ps-strip-btn">Open →</span>';
    nav.insertAdjacentElement('afterend', strip);
  }

  function runInjectors() {
    injectPaperSetterLink();
    injectTopPaperStudioStrip();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runInjectors);
  else runInjectors();
  setTimeout(runInjectors, 600);
  setTimeout(runInjectors, 1800);
})();