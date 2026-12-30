(function () {
  if (document.getElementById('gyanu-fab')) return;

  const style = document.createElement('style');
  style.textContent = `
    #gyanu-fab{position:fixed;right:0;top:54%;transform:translateY(-50%);z-index:9990;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;border:2px solid #fff;border-right:none;border-radius:999px 0 0 999px;padding:10px 13px 10px 15px;font:800 13px/1 'Segoe UI',Arial,sans-serif;box-shadow:-4px 6px 18px rgba(234,88,12,.45);cursor:pointer;display:flex;align-items:center;gap:6px;transition:padding-right .15s}
    #gyanu-fab:hover{padding-right:18px}
    .gs-ps-btn{display:inline-flex;align-items:center;gap:5px;margin-top:7px;background:linear-gradient(135deg,#0f2942,#1e4b75);color:#fff!important;text-decoration:none!important;font:700 12px/1 'Segoe UI',Arial,sans-serif;padding:7px 12px;border-radius:999px;box-shadow:0 2px 8px rgba(15,41,66,.2)}
    
    #gyanu-panel{position:fixed;right:12px;top:54%;transform:translateY(-50%);width:320px;max-width:calc(100vw - 32px);background:#fff;border-radius:14px;box-shadow:0 14px 36px rgba(15,23,42,.24);border:1px solid #cbd5e1;z-index:9991;display:none;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif}
    #gyanu-panel.open{display:block}
    .gy-head{background:linear-gradient(135deg,#0f2942,#1e4b75);color:#fff;padding:10px 13px;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:13.5px}
    .gy-close{cursor:pointer;font-size:16px;line-height:1;opacity:.9;padding:0 4px}
    .gy-msgs{padding:10px;height:230px;overflow-y:auto;background:#f8fafc;font-size:12.5px}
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
      <div class="gy-m gy-bot">Namaste! I'm <b>Gyanu</b>, your AB GyanSetu guide. Ask me anything about NCERT Notes, the KVS 2026–27 Paper Setter, Lesson Plans, TLM Studio, or site navigation.</div>
    </div>
    <div class="gy-chips">
      <span class="gy-chip" data-q="Paper Setter">📝 Paper Setter</span>
      <span class="gy-chip" data-q="Class 4 & 5 Notes">📚 Notes (96 Ch.)</span>
      <span class="gy-chip" data-q="KVS Blueprint">📋 KVS Blueprint</span>
      <span class="gy-chip" data-q="TLM Studio">🎨 TLM Studio</span>
      <span class="gy-chip" data-q="Watermark">💧 Watermark</span>
      <span class="gy-chip" data-q="Privacy">🔒 Privacy</span>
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

  function answer(raw) {
    const q = raw.toLowerCase();
    if (q.includes('paper') || q.includes('exam') || q.includes('test') || q.includes('pt')) {
      return `Open the <b>KVS 2026–27 Question Paper Setter</b> here: <a href="paper-setter.html">Open Paper Setter →</a><br>Supports PT-1/PT-2 (30 marks) and Half Yearly/Annual (40 marks) with exact CG/Competency mapping, Shuffle, Answer Key, and clean PDF/Word export.`;
    }
    if (q.includes('blueprint') || q.includes('cg') || q.includes('competenc') || q.includes('kvs')) {
      return `<b>KVS 2026–27 Blueprint:</b><br>• <b>English & Hindi:</b> PT = 30m (1 Hr), HY/Annual = 40m (1½ Hr), Sec C = 5m.<br>• <b>Maths & TWAU:</b> PT = 30m (18 Qs), HY/Annual = 40m (22 Qs), Sec C = 4m.<br>• Follows the guideline of at least <b>50% CCT</b> (Creative &amp; Critical Thinking) questions.`;
    }
    if (q.includes('note') || q.includes('chapter') || q.includes('class 4') || q.includes('class 5') || q.includes('hindi') || q.includes('math') || q.includes('twau') || q.includes('english')) {
      return `<b>Class 4 (49 ch.) &amp; Class 5 (47 ch.)</b> — all <b>96 chapters</b> across English, Hindi, Mathematics, and TWAU are live in the 7-section format. Use the top <b>Search Bar</b> or open <b>NCERT Notes</b>.`;
    }
    if (q.includes('tlm') || q.includes('image') || q.includes('lesson')) {
      return `<b>TLM Studio</b> includes visual teaching cards and interactive aids for all 96 chapters. Visit <b>Teacher's Corner → Lesson Plan</b> for chapter-wise NEP/NCF-SE lesson plans.`;
    }
    if (q.includes('watermark')) {
      return `The AB GyanSetu watermark appears automatically on the <b>Notes</b> page (hidden during print). In the <b>Question Paper Setter</b>, the watermark is <b>OFF by default</b> so exam papers print cleanly.`;
    }
    if (q.includes('privacy') || q.includes('data') || q.includes('login') || q.includes('save')) {
      return `<b>Zero Personal Data Policy:</b> AB GyanSetu does not collect or store any email, name, password, or generated question papers. Everything runs locally in your browser.`;
    }
    if (q.includes('search') || q.includes('dhund')) {
      return `Type any chapter title (e.g., <i>Fractions</i>, <i>आहार</i>, <i>Living Together</i>) or tool name (<i>Paper</i>, <i>TLM</i>) in the top <b>Search Bar</b> for instant clickable results.`;
    }
    return `I can help you with the <b>Paper Setter</b>, <b>KVS Blueprint</b>, <b>Class 4 &amp; 5 Notes</b>, <b>TLM Studio</b>, <b>Watermark</b>, or <b>Privacy Policy</b>. Try tapping one of the quick buttons below!`;
  }

  function handleSend(text) {
    const val = (text ?? inp.value).trim();
    if (!val) return;
    addMsg(val.replace(/</g, '&lt;'), 'gy-user');
    inp.value = '';
    setTimeout(() => addMsg(answer(val), 'gy-bot'), 180);
  }

  panel.querySelector('#gyanu-send').addEventListener('click', () => handleSend());
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSend(); });
  panel.querySelectorAll('.gy-chip').forEach((c) => {
    c.addEventListener('click', () => handleSend(c.getAttribute('data-q')));
  });

  function injectPaperSetterLink() {
    if (document.getElementById('gs-auto-ps-link')) return;
    // Bulletproof: find the exact "Open Lesson Plan" link/span at ANY nesting depth
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const txt = (node.nodeValue || '').trim();
      if (txt.includes('Open Lesson Plan')) {
        let host = node.parentElement;
        if (!host) continue;
        // Walk up slightly if inside a tiny span inside an <a> or <button>
        if (host.tagName === 'SPAN' && host.parentElement && (host.parentElement.tagName === 'A' || host.parentElement.tagName === 'BUTTON')) {
          host = host.parentElement;
        }
        const btn = document.createElement('a');
        btn.id = 'gs-auto-ps-link';
        btn.href = 'paper-setter.html';
        btn.className = 'gs-ps-btn';
        btn.textContent = '📝 Open Paper Setter →';
        btn.addEventListener('click', (e) => { e.stopPropagation(); });
        host.insertAdjacentElement('afterend', btn);
        return;
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectPaperSetterLink);
  else injectPaperSetterLink();
  setTimeout(injectPaperSetterLink, 600);
  setTimeout(injectPaperSetterLink, 1800);

})();