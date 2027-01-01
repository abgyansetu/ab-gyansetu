/* =====================================================================
   AB GyanSetu — Model Papers Corner (Classes 1–5 · 100% Login-Free)
   File: scripts/model-papers.js
   - Repurposes any existing "Activities & Projects" tile/link into
     "Model Papers (Classes 1–5)" with zero dead redirects.
   - Reads live rows from Supabase `public.model_papers`.
   - Filters: Class (1–5) · Subject · Exam Type (PT-1, Half Yearly, PT-2, Annual).
   ===================================================================== */
(function () {
  'use strict';

  var state = {
    papers: [],
    loaded: false,
    cls: 'all',
    sub: 'all',
    exam: 'all'
  };

  function getSb() {
    var candidates = [window.abGrammarClient, window.supabaseClient, window.sb, window._sb];
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i];
      if (typeof c === 'function') {
        try { c = c(); } catch (_e) { c = null; }
      }
      if (c && typeof c.from === 'function') return c;
    }
    return null;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function injectStyles() {
    if (document.getElementById('ab-mp-styles')) return;
    var css = [
      '.ab-mp-ov{position:fixed;inset:0;z-index:99980;background:rgba(8,31,58,.68);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:12px;font-family:"Segoe UI",Roboto,Arial,sans-serif}',
      '.ab-mp-box{width:100%;max-width:960px;max-height:92vh;overflow-y:auto;background:#f8fafc;border-radius:18px;border:1.5px solid #cbd5e1;box-shadow:0 22px 54px rgba(8,31,58,.3)}',
      '.ab-mp-hdr{position:sticky;top:0;z-index:2;background:linear-gradient(120deg,#0b2545,#133a6b);color:#fff;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px}',
      '.ab-mp-hdr h2{margin:0;font-size:17px;font-weight:800}',
      '.ab-mp-hdr small{display:block;font-size:11.5px;color:#cbd5e1;margin-top:2px}',
      '.ab-mp-close{border:0;background:rgba(255,255,255,.16);color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;font-weight:700;cursor:pointer}',
      '.ab-mp-body{padding:16px}',
      '.ab-mp-flbl{font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.35px;margin:9px 0 4px}',
      '.ab-mp-chips{display:flex;gap:6px;flex-wrap:wrap}',
      '.ab-mp-chip{border:1.5px solid #cbd5e1;background:#fff;color:#334155;border-radius:999px;padding:5px 11px;font-size:11.5px;font-weight:700;cursor:pointer}',
      '.ab-mp-chip.on{background:#0b2545;border-color:#0b2545;color:#fff}',
      '.ab-mp-chip.sub.on{background:#d97706;border-color:#d97706;color:#fff}',
      '.ab-mp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}',
      '@media(max-width:760px){.ab-mp-grid{grid-template-columns:1fr}}',
      '.ab-mp-card{background:#fff;border:1.5px solid #e2e8f0;border-radius:13px;padding:12px;display:flex;flex-direction:column;gap:7px}',
      '.ab-mp-tags{display:flex;gap:4px;flex-wrap:wrap}',
      '.ab-mp-tag{font-size:10px;font-weight:800;padding:2px 7px;border-radius:999px;background:#e0f2fe;color:#0369a1}',
      '.ab-mp-tag.ex{background:#fef3c7;color:#92400e}',
      '.ab-mp-card b{font-size:13.5px;color:#0b2545;line-height:1.3}',
      '.ab-mp-meta{font-size:11px;color:#64748b;font-weight:600}',
      '.ab-mp-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:auto;padding-top:4px}',
      '.ab-mp-btn{text-align:center;text-decoration:none;border-radius:8px;padding:8px 6px;font-size:11.5px;font-weight:800;cursor:pointer;display:block}',
      '.ab-mp-pdf{background:#0b2545;color:#fff;border:0}',
      '.ab-mp-key{background:#fff;color:#0b2545;border:1.5px solid #cbd5e1}',
      '.ab-mp-empty{grid-column:1/-1;text-align:center;padding:24px 14px;background:#fff;border:1.5px dashed #cbd5e1;border-radius:12px;color:#64748b;font-size:13px}'
    ].join('\n');
    var st = document.createElement('style');
    st.id = 'ab-mp-styles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  async function fetchPapers() {
    var sb = getSb();
    if (!sb) { state.loaded = true; return; }
    try {
      var res = await sb
        .from('model_papers')
        .select('id,class_no,subject,exam_type,title,marks,duration,pdf_url,answer_key_url')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });
      if (!res.error && Array.isArray(res.data)) {
        state.papers = res.data;
      }
    } catch (_e) {}
    state.loaded = true;
  }

  function renderCards() {
    var grid = document.getElementById('ab-mp-grid');
    if (!grid) return;
    if (!state.loaded) {
      grid.innerHTML = '<div class="ab-mp-empty">Loading model papers…</div>';
      return;
    }
    var list = state.papers.filter(function (p) {
      return (state.cls === 'all' || String(p.class_no) === state.cls) &&
             (state.sub === 'all' || p.subject === state.sub) &&
             (state.exam === 'all' || p.exam_type === state.exam);
    });
    if (!list.length) {
      grid.innerHTML = '<div class="ab-mp-empty">More model papers for this selection are being added soon.</div>';
      return;
    }
    grid.innerHTML = list.map(function (p) {
      var keyBtn = p.answer_key_url
        ? '<a class="ab-mp-btn ab-mp-key" href="' + esc(p.answer_key_url) + '" target="_blank" rel="noopener">Answer Key</a>'
        : '<span class="ab-mp-btn ab-mp-key" style="opacity:.45;cursor:default">No Key Yet</span>';
      return (
        '<div class="ab-mp-card">' +
          '<div class="ab-mp-tags">' +
            '<span class="ab-mp-tag">Class ' + esc(p.class_no) + '</span>' +
            '<span class="ab-mp-tag">' + esc(p.subject) + '</span>' +
            '<span class="ab-mp-tag ex">' + esc(p.exam_type) + '</span>' +
          '</div>' +
          '<b>' + esc(p.title) + '</b>' +
          '<div class="ab-mp-meta">' + esc(p.marks || '30 Marks') + ' · ' + esc(p.duration || '1 Hr') + ' · KVS Pattern</div>' +
          '<div class="ab-mp-acts">' +
            '<a class="ab-mp-btn ab-mp-pdf" href="' + esc(p.pdf_url) + '" target="_blank" rel="noopener">View / PDF</a>' +
            keyBtn +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function openCorner() {
    injectStyles();
    var old = document.getElementById('ab-mp-ov');
    if (old) old.remove();

    var ov = document.createElement('div');
    ov.id = 'ab-mp-ov';
    ov.className = 'ab-mp-ov';
    ov.innerHTML =
      '<div class="ab-mp-box" role="dialog" aria-modal="true" aria-label="Model Papers">' +
        '<div class="ab-mp-hdr">' +
          '<div><h2>📝 Model Papers (Classes 1–5)</h2><small>Free exam-pattern practice papers — no login needed</small></div>' +
          '<button type="button" class="ab-mp-close" id="ab-mp-close" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="ab-mp-body">' +
          '<div class="ab-mp-flbl">Class</div>' +
          '<div class="ab-mp-chips" id="ab-mp-cls">' +
            '<span class="ab-mp-chip on" data-v="all">All</span>' +
            '<span class="ab-mp-chip" data-v="1">Class 1</span>' +
            '<span class="ab-mp-chip" data-v="2">Class 2</span>' +
            '<span class="ab-mp-chip" data-v="3">Class 3</span>' +
            '<span class="ab-mp-chip" data-v="4">Class 4</span>' +
            '<span class="ab-mp-chip" data-v="5">Class 5</span>' +
          '</div>' +
          '<div class="ab-mp-flbl">Subject</div>' +
          '<div class="ab-mp-chips" id="ab-mp-sub">' +
            '<span class="ab-mp-chip sub on" data-v="all">All</span>' +
            '<span class="ab-mp-chip sub" data-v="English">English</span>' +
            '<span class="ab-mp-chip sub" data-v="Hindi">Hindi</span>' +
            '<span class="ab-mp-chip sub" data-v="Mathematics">Mathematics</span>' +
            '<span class="ab-mp-chip sub" data-v="TWAU">TWAU</span>' +
          '</div>' +
          '<div class="ab-mp-flbl">Exam Type</div>' +
          '<div class="ab-mp-chips" id="ab-mp-exam">' +
            '<span class="ab-mp-chip on" data-v="all">All</span>' +
            '<span class="ab-mp-chip" data-v="PT-1">PT-1</span>' +
            '<span class="ab-mp-chip" data-v="Half Yearly">Half Yearly</span>' +
            '<span class="ab-mp-chip" data-v="PT-2">PT-2</span>' +
            '<span class="ab-mp-chip" data-v="Annual">Annual</span>' +
          '</div>' +
          '<div class="ab-mp-grid" id="ab-mp-grid"></div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(ov);
    document.getElementById('ab-mp-close').onclick = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };

    bindChips('ab-mp-cls', 'cls');
    bindChips('ab-mp-sub', 'sub');
    bindChips('ab-mp-exam', 'exam');

    renderCards();
    if (!state.loaded) {
      fetchPapers().then(renderCards);
    }
  }

  function bindChips(id, key) {
    var box = document.getElementById(id);
    if (!box) return;
    var chips = box.querySelectorAll('.ab-mp-chip');
    chips.forEach(function (c) {
      c.onclick = function () {
        chips.forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on');
        state[key] = c.dataset.v;
        renderCards();
      };
    });
  }

  /* Repurpose unused "Activities & Projects" tile/link into Model Papers */
  function upgradeActivitiesSlot() {
    var els = document.querySelectorAll('a, button, .card, .hub-card, [role="button"]');
    els.forEach(function (el) {
      if (el.dataset.abMpBound) return;
      var txt = (el.textContent || '').trim();
      if (/activities?\s*(&|and)\s*projects?/i.test(txt) && txt.length < 180) {
        el.dataset.abMpBound = '1';
        el.querySelectorAll('h1,h2,h3,h4,b,strong,span,p,small,div').forEach(function (node) {
          if (node.children.length !== 0) return;
          var nt = node.textContent || '';
          if (/activities?\s*(&|and)\s*projects?/i.test(nt)) {
            node.textContent = 'Model Papers';
          } else if (/creative classroom activities|pbl ideas/i.test(nt)) {
            node.textContent = 'Class 1–5 PT-1, Half Yearly, PT-2 & Annual papers';
          } else if (/explore activities/i.test(nt)) {
            node.textContent = 'Open Model Papers →';
          }
        });
        if (el.children.length === 0 && /activities?\s*(&|and)\s*projects?/i.test(txt)) {
          el.textContent = 'Model Papers';
        }
        el.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          openCorner();
        }, true);
      }
    });
  }

  function init() {
    upgradeActivitiesSlot();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.AB_MODEL_PAPERS = { open: openCorner, refresh: function () { state.loaded = false; return fetchPapers().then(renderCards); } };
})();