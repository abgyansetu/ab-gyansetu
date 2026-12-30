(function () {
  const ITEMS = [{"t": "KVS 2026–27 Question Paper Setter", "m": "PT-1, Half Yearly, PT-2, Annual · Word & PDF", "tag": "Tool", "u": "paper-setter.html"}, {"t": "NCERT Notes (Classes 1–5)", "m": "96 Chapters · English, Hindi, Maths, TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "TLM Studio — Visual Teaching Aids", "m": "Class 4 & 5 Chapter Images & Tools", "tag": "Tool", "u": "#tlmStudioPage"}, {"t": "Lesson Plan Generator", "m": "NEP / NCF-SE Competency-Based Plans", "tag": "Tool", "u": "#lessonPlanPage"}, {"t": "Quizzes & Tests", "m": "Interactive Practice MCQs", "tag": "Quiz", "u": "quizzes-tests/"}, {"t": "Reading Practice / Mission", "m": "Fluency & Comprehension Aids", "tag": "Reading", "u": "reading-practice/"}, {"t": "Printable Worksheets", "m": "Classroom Practice Sheets", "tag": "Worksheet", "u": "worksheets/"}, {"t": "English Grammar Hub", "m": "Foundational Grammar Rules & Exercises", "tag": "Grammar", "u": "english-grammar/"}, {"t": "Ch. 1 — चिड़िया का गीत", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 2 — बगीचे का घोंघा", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 3 — नीम", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 4 — हमारा आहार", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 5 — आसमान गिरा", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 6 — जयपुर से पत्र", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 7 — नकली हीरे", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 8 — ओणम के रंग", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 9 — मिठाइयों का सम्मेलन", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 10 — कैमरा", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 11 — कविता का कमाल", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 12 — शतरंज में मात", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 13 — हमारा आदित्य", "m": "Class 4 · Hindi", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 1 — Shapes Around Us", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 2 — Hide and Seek", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 3 — Pattern Around Us", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 4 — Thousands Around Us", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 5 — Sharing and Measuring", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 6 — Measuring Length", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 7 — The Cleanest Village", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 8 — Weigh it, Pour it", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 9 — Equal Groups", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 10 — Elephants, Tigers and Leopards", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 11 — Fun with Symmetry", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 12 — Ticking Clocks and Turning Calendar", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 13 — The Transport Museum", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 14 — Data Handling", "m": "Class 4 · Mathematics", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 1 — Living Together", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 2 — Exploring Our Neighbourhood", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 3 — Nature Trail", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 4 — Growing up with Nature", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 5 — Food for Health", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 6 — Happy and Healthy Living", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 7 — How Things Work", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 8 — How Things Are Made", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 9 — Different Lands, Different Lives", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}, {"t": "Ch. 10 — Our Sky", "m": "Class 4 · TWAU", "tag": "Notes", "u": "#notesPage"}];

  const style = document.createElement('style');
  style.textContent = `
    .gs-sf-wrap{position:relative!important}
    .gs-sf-drop{position:absolute;top:105%;left:0;right:0;min-width:260px;background:#fff;color:#0f172a;border:1px solid #cbd5e1;border-radius:12px;box-shadow:0 12px 30px rgba(15,23,42,.22);max-height:310px;overflow-y:auto;z-index:9995;display:none;font-family:'Segoe UI',Arial,sans-serif;text-align:left}
    .gs-sf-drop.open{display:block}
    .gs-sf-item{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border-bottom:1px solid #f1f5f9;text-decoration:none;color:#0f172a;font-size:13px;cursor:pointer}
    .gs-sf-item:hover{background:#eff6ff}
    .gs-sf-meta{font-size:11px;color:#64748b;margin-top:2px}
    .gs-sf-tag{font-size:10px;font-weight:700;padding:2px 8px;border-radius:999px;background:#e0f2fe;color:#0369a1;white-space:nowrap}
    .gs-sf-empty{padding:11px 12px;color:#64748b;font-size:12.5px}
  `;
  document.head.appendChild(style);

  function attach(input) {
    if (!input || input.dataset.gsSearchFixed) return;
    input.dataset.gsSearchFixed = '1';
    const parent = input.parentElement;
    if (parent) parent.classList.add('gs-sf-wrap');

    const drop = document.createElement('div');
    drop.className = 'gs-sf-drop';
    (parent || document.body).appendChild(drop);

    function render(q) {
      q = (q || '').trim().toLowerCase();
      if (!q) { drop.classList.remove('open'); return; }
      const hits = ITEMS.filter(x => (x.t + ' ' + x.m + ' ' + x.tag).toLowerCase().includes(q)).slice(0, 14);
      if (!hits.length) {
        drop.innerHTML = '<div class="gs-sf-empty">No exact match found — try "Paper", "Hindi", "Maths", "TWAU", or a chapter title.</div>';
      } else {
        drop.innerHTML = hits.map(x => `
          <a class="gs-sf-item" href="${x.u}">
            <div><div><b>${x.t}</b></div><div class="gs-sf-meta">${x.m}</div></div>
            <span class="gs-sf-tag">${x.tag}</span>
          </a>`).join('');
      }
      drop.classList.add('open');
    }

    input.addEventListener('input', (e) => render(e.target.value));
    input.addEventListener('focus', (e) => { if (e.target.value.trim()) render(e.target.value); });
    document.addEventListener('click', (e) => {
      if (!drop.contains(e.target) && e.target !== input) drop.classList.remove('open');
    });
  }

  function init() {
    const candidates = document.querySelectorAll('input[type="search"], input[placeholder*="Search" i], input[placeholder*="search" i]');
    candidates.forEach(attach);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();