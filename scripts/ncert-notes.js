(function () {
  'use strict';

  const db = () => (window.abGrammarClient && window.abGrammarClient()) || null;
  const getAdmin = () => (window.abGrammarAdmin && window.abGrammarAdmin()) || null;

  let publicNotes = [];
  let currentNote = null;
  let answersShown = false;
  let editingId = null;

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = $('nnToast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function setAdminStatus(msg) {
    const el = $('nnAdminStatus');
    if (el) el.textContent = msg || '';
  }

  // ---- Public Class -> Subject -> Chapter Cascade ----
  async function loadPublicNotes() {
    const client = db();
    const state = $('nnStateMsg');
    if (!client) {
      if (state) state.textContent = 'Supabase connection loading... Please refresh in a moment.';
      return;
    }
    if (state) state.textContent = 'Loading NCERT Notes...';

    const { data, error } = await client
      .from('ncert_notes')
      .select('id,class_no,subject,book_name,chapter_no,chapter_title,curricular_goal,competencies,content_html,is_published,updated_at')
      .eq('is_published', true)
      .order('class_no', { ascending: true })
      .order('subject', { ascending: true })
      .order('chapter_no', { ascending: true });

    if (error) {
      if (state) {
        state.textContent = 'Notes are temporarily unavailable. Please try again in a moment.';
      }
      return;
    }

    publicNotes = data || [];
    if (!publicNotes.length) {
      if (state) state.textContent = 'No published notes available yet.';
      return;
    }

    populateClassSelect();
    if (state) state.hidden = true;
    const emptyEl = $('nnEmptyState');
    if (emptyEl) emptyEl.hidden = false;

    try {
      const np = new URLSearchParams(window.location.search).get('note');
      if (np) {
        const parts = np.split('-');
        if (parts.length >= 3) {
          const c = Number(parts[0]);
          const ch = Number(parts[parts.length - 1]);
          const s = decodeURIComponent(parts.slice(1, -1).join('-'));
          const hit = publicNotes.find(n => Number(n.class_no) === c && n.subject.toLowerCase() === s.toLowerCase() && Number(n.chapter_no) === ch);
          if (hit) {
            document.querySelector('[data-page="notesPage"]')?.click();
            renderNote(hit);
          }
        }
      }
    } catch (_) {}
  }

  window.abFindAndOpenNote = function (query) {
    if (!query || !publicNotes.length) return false;
    const q = String(query).toLowerCase().trim();
    const hit = publicNotes.find(n =>
      (n.chapter_title || '').toLowerCase().includes(q) ||
      (n.book_name || '').toLowerCase().includes(q) ||
      (n.subject || '').toLowerCase().includes(q)
    );
    if (!hit) return false;
    document.querySelector('[data-page="notesPage"]')?.click();
    renderNote(hit);
    return true;
  };

  function populateClassSelect() {
    const selC = $('nnSelClass');
    if (!selC) return;
    const classes = [...new Set(publicNotes.map(n => n.class_no))].sort((a, b) => a - b);
    selC.innerHTML = classes.map(c => `<option value="${c}">Class ${c}</option>`).join('');
    if (classes.includes(5)) selC.value = '5';
    populateSubjectSelect();
  }

  function populateSubjectSelect() {
    const selC = $('nnSelClass');
    const selS = $('nnSelSubject');
    if (!selC || !selS) return;
    const c = Number(selC.value);
    const subjects = [...new Set(publicNotes.filter(n => n.class_no === c).map(n => n.subject))];
    selS.innerHTML = subjects.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
    populateChapterSelect();
  }

  function populateChapterSelect() {
    const selC = $('nnSelClass');
    const selS = $('nnSelSubject');
    const selCh = $('nnSelChapter');
    if (!selC || !selS || !selCh) return;
    const c = Number(selC.value);
    const s = selS.value;
    const chapters = publicNotes
      .filter(n => n.class_no === c && n.subject === s)
      .sort((a, b) => a.chapter_no - b.chapter_no);
    selCh.innerHTML = chapters.map(ch =>
      `<option value="${esc(ch.id)}">Ch. ${ch.chapter_no} — ${esc(ch.chapter_title)}</option>`
    ).join('');
  }

  function renderSelectedNote() {
    const selCh = $('nnSelChapter');
    if (!selCh || !selCh.value) return;
    const note = publicNotes.find(n => String(n.id) === String(selCh.value));
    if (!note) return;

    currentNote = note;
    answersShown = false;

    const emptyEl = $('nnEmptyState');
    const sheet = $('nnNoteSheet');
    const bar = $('nnToolbar');
    if (emptyEl) emptyEl.hidden = true;
    if (bar) bar.hidden = false;
    if (sheet) sheet.hidden = false;

    $('nnBadge').textContent = `Class ${note.class_no} · ${note.subject}${note.book_name ? ' · ' + note.book_name : ''}`;
    $('nnTitle').textContent = `Chapter ${note.chapter_no}: ${note.chapter_title}`;

    const cgBox = $('nnCgBox');
    if (cgBox) {
      let cgHtml = '';
      if (note.curricular_goal) cgHtml += `<div><span class="nn-cg-tag">CG</span> ${esc(note.curricular_goal)}</div>`;
      if (note.competencies) cgHtml += `<div><span class="nn-cg-tag">Competencies</span> ${esc(note.competencies)}</div>`;
      cgBox.innerHTML = cgHtml;
      cgBox.hidden = !cgHtml;
    }

    const body = $('nnBody');
    if (body) {
      body.innerHTML = note.content_html || '';
      body.querySelectorAll('.nn-ans').forEach(a => { a.hidden = true; });
    }
    const toggleBtn = $('nnToggleAnsBtn');
    if (toggleBtn) toggleBtn.textContent = '👁 Show All Answers';

    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}?note=${note.class_no}-${encodeURIComponent(note.subject)}-${note.chapter_no}`;
      const sb = $('nnShareBtn');
      if (sb) {
        sb.dataset.shareUrl = shareUrl;
        sb.dataset.shareTitle = `Class ${note.class_no} ${note.subject} — Ch. ${note.chapter_no}: ${note.chapter_title}`;
      }
    } catch (_) {}
    sheet?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openPrintWindow(note) {
    if (!note) return;
    const win = window.open('', '_blank');
    if (!win) {
      alert('Please allow pop-ups in your browser to print or save the full chapter PDF.');
      return;
    }
    const wmText = 'AB GYANSETU · ab-gyansetu.pages.dev';
    const wmRowH = `<span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span>`;
    const wmRowV = `<span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span>`;
    const printDoc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Class ${note.class_no} ${esc(note.subject)} Ch.${note.chapter_no} — ${esc(note.chapter_title)}</title>
<style>
  @page{size:A4 portrait;margin:0}
  *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  html,body{margin:0;padding:0;background:#ffffff;color:#111111;font-family:Arial,"Segoe UI",sans-serif;font-size:8.7pt;line-height:1.42}
  .wm-outer,.wm-inner,.wm-strip{display:none}
  .print-layout{width:100%;border-collapse:collapse;table-layout:fixed;position:relative;z-index:2}
  .print-layout thead{display:table-header-group}
  .print-layout tfoot{display:table-footer-group}
  .print-gap-top,.print-gap-bot{height:12mm;padding:0;border:none;background:transparent}
  .print-body-cell{padding:0 13mm;vertical-align:top;text-align:left!important;border:none;background:transparent}
  .p-head{text-align:center;border-bottom:1.2pt solid #111111;padding-bottom:6px;margin-bottom:9px;background:none;color:#111111}
  .p-brand{font-size:7.2pt;font-weight:700;letter-spacing:0.16em;color:#444444;text-transform:uppercase}
  h1{font-family:Georgia,serif;font-size:15.5pt;margin:2px 0;color:#111111;text-align:center}
  .p-meta{font-size:8.2pt;color:#444444;text-align:center}
  .p-cg{background:none;border:0.6pt solid #777777;padding:5.5px 9px;margin:0 0 8px;font-size:8pt;line-height:1.4;text-align:left!important;break-inside:avoid;page-break-inside:avoid}
  .p-cg div{margin:1.5px 0;text-align:left!important}
  .nn-cg-tag{display:inline-block;font-weight:800;color:#111111;font-size:7pt;margin-right:4px;border:0.6pt solid #333333;padding:0 4px;background:none}
  .nn-sec{background:none;border:none;border-bottom:1pt solid #111111;color:#111111;font-weight:800;font-size:9.5pt;text-transform:uppercase;letter-spacing:0.03em;padding:3px 0 2px;margin:11px 0 5px;text-align:left!important;break-after:avoid;page-break-after:avoid}
  .nn-sub{font-weight:700;font-size:8.9pt;color:#111111;margin:7px 0 2.5px;text-align:left!important;break-after:avoid;page-break-after:avoid}
  p{font-size:8.6pt;line-height:1.42;margin:2.5px 0 4.5px;text-align:left!important}
  ul,ol{margin:2.5px 0 5px;padding-left:17px;text-align:left!important}
  li{font-size:8.6pt;line-height:1.4;margin:1.8px 0;text-align:left!important}
  .nn-table-wrap{margin:5px 0 7px;break-inside:avoid;page-break-inside:avoid}
  .nn-table-wrap table{width:100%;border-collapse:collapse;font-size:8.2pt}
  .nn-table-wrap th{background:#f2f2f2;color:#111111;padding:4.5px 5px;border:0.7pt solid #333333;font-weight:700;text-align:center}
  .nn-table-wrap td{padding:4.5px 5px;border:0.6pt solid #555555;text-align:center;background:#ffffff;vertical-align:middle}
  .nn-try{background:none;border:0.6pt dashed #444444;border-left:1.8pt solid #111111;padding:5px 9px;margin:5px 0 7px;font-size:8.1pt;line-height:1.4;break-inside:avoid;page-break-inside:avoid}
  .nn-try-title{font-weight:800;color:#111111;font-size:7.5pt;text-transform:uppercase;margin-bottom:1.5px}
  .nn-tip,.nn-warn{background:none;border-top:0.6pt dashed #666666;border-bottom:0.6pt dashed #666666;padding:4px 2px;margin:5px 0;font-size:8pt;color:#222222;line-height:1.4;break-inside:avoid;page-break-inside:avoid}
  .nn-ex,.nn-q{background:none;border:none;border-bottom:0.5pt dotted #888888;padding:4px 0 4.5px;margin:1px 0;font-size:8.5pt;line-height:1.4;text-align:left!important;break-inside:avoid;page-break-inside:avoid}
  .nn-cbadge{display:inline-block;background:none;color:#222222;border:0.6pt solid #444444;font-size:6.4pt;font-weight:700;padding:0 4px;border-radius:2px;margin:0 2px;vertical-align:middle}
  .nn-ans{display:block!important;margin-top:2px;padding-left:8px;border-left:1pt solid #666666;font-size:8pt;color:#222222;background:none;text-align:left!important}
  @media print{
    .wm-outer{display:block!important;position:fixed!important;inset:4mm!important;border:0.45mm solid #222222!important;pointer-events:none!important;z-index:0!important}
    .wm-inner{display:block!important;position:fixed!important;inset:7.8mm!important;border:0.2mm solid #888888!important;pointer-events:none!important;z-index:0!important}
    .wm-strip{display:flex!important;align-items:center!important;justify-content:space-around!important;position:fixed!important;font:4.8pt Arial,sans-serif!important;font-weight:700!important;letter-spacing:0.35pt!important;color:#666666!important;white-space:nowrap!important;pointer-events:none!important;z-index:1!important}
    .wm-top{top:4.5mm!important;left:9mm!important;right:9mm!important;height:3mm!important}
    .wm-bot{bottom:4.5mm!important;left:9mm!important;right:9mm!important;height:3mm!important}
    .wm-left{top:146.9mm!important;left:-124.1mm!important;width:260mm!important;height:3.2mm!important;line-height:3.2mm!important;transform:rotate(-90deg)!important;transform-origin:center center!important}
    .wm-right{top:146.9mm!important;left:74.1mm!important;width:260mm!important;height:3.2mm!important;line-height:3.2mm!important;transform:rotate(90deg)!important;transform-origin:center center!important}
  }
</style>
</head>
<body>
  <div class="wm-outer"></div>
  <div class="wm-inner"></div>
  <div class="wm-strip wm-top">${wmRowH}</div>
  <div class="wm-strip wm-bot">${wmRowH}</div>
  <div class="wm-strip wm-left">${wmRowV}</div>
  <div class="wm-strip wm-right">${wmRowV}</div>
  <table class="print-layout">
    <thead><tr><td class="print-gap-top"></td></tr></thead>
    <tfoot><tr><td class="print-gap-bot"></td></tr></tfoot>
    <tbody><tr><td class="print-body-cell">
      <div class="p-head">
        <div class="p-brand">AB GYANSETU · NEW NCERT (2026–27)</div>
        <h1>Chapter ${note.chapter_no}: ${esc(note.chapter_title)}</h1>
        <div class="p-meta">Class ${note.class_no} · ${esc(note.subject)}${note.book_name ? ' · ' + esc(note.book_name) : ''} · Complete Notes, Practice &amp; Competency Bank</div>
      </div>
      <div class="p-cg">
        ${note.curricular_goal ? `<div><span class="nn-cg-tag">CURRICULAR GOAL</span> ${esc(note.curricular_goal)}</div>` : ''}
        ${note.competencies ? `<div><span class="nn-cg-tag">COMPETENCIES</span> ${esc(note.competencies)}</div>` : ''}
      </div>
      <div class="p-content">${note.content_html || ''}</div>
    </td></tr></tbody>
  </table>
</body>
</html>`;
    win.document.open();
    win.document.write(printDoc);
    win.document.close();
    setTimeout(() => {
      try { win.focus(); win.print(); } catch (e) {}
    }, 600);
  }

  // ---- Admin-Only Manager (Full Supabase CRUD) ----
  async function loadAdminNotes() {
    const client = db();
    const admin = getAdmin();
    const list = $('nnAdminList');
    if (!client || !admin || !list) return;

    const { data, error } = await client
      .from('ncert_notes')
      .select('id,class_no,subject,book_name,chapter_no,chapter_title,curricular_goal,competencies,content_html,is_published')
      .order('class_no', { ascending: true })
      .order('subject', { ascending: true })
      .order('chapter_no', { ascending: true });

    if (error) {
      list.innerHTML = `<p class="admin-muted">Run <code>ncert_notes_setup.sql</code> in Supabase SQL Editor first. (${esc(error.message)})</p>`;
      return;
    }

    if (!data || !data.length) {
      list.innerHTML = '<p class="admin-muted">No NCERT notes saved yet.</p>';
      return;
    }

    list.innerHTML = data.map(n => `
      <div class="nn-admin-row">
        <div>
          <strong>Class ${n.class_no} · ${esc(n.subject)} · Ch.${n.chapter_no}: ${esc(n.chapter_title)}</strong>
          <div class="admin-muted">${esc(n.book_name || '')} · ${n.is_published ? 'Published' : 'Draft'}</div>
        </div>
        <div class="nn-admin-row-btns">
          <button type="button" data-nn-edit="${esc(n.id)}">Edit</button>
          <button type="button" data-nn-pub="${esc(n.id)}" data-pub="${n.is_published ? '1' : '0'}">${n.is_published ? 'Unpublish' : 'Publish'}</button>
          <button type="button" data-nn-del="${esc(n.id)}">Delete</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('[data-nn-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const x = data.find(r => r.id === btn.dataset.nnEdit);
        if (!x) return;
        editingId = x.id;
        $('nnAdClass').value = String(x.class_no);
        $('nnAdSubject').value = x.subject || 'Mathematics';
        $('nnAdBook').value = x.book_name || '';
        $('nnAdChNo').value = String(x.chapter_no);
        $('nnAdChTitle').value = x.chapter_title || '';
        $('nnAdCg').value = x.curricular_goal || '';
        $('nnAdComp').value = x.competencies || '';
        $('nnAdHtml').value = x.content_html || '';
        $('nnAdPublished').checked = !!x.is_published;
        $('nnAdSaveBtn').textContent = 'Update Note';
        setAdminStatus(`Editing Class ${x.class_no} ${x.subject} Ch.${x.chapter_no}`);
        $('adminNotesManager')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    list.querySelectorAll('[data-nn-pub]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const makePub = btn.dataset.pub !== '1';
        const { error: err } = await db().from('ncert_notes').update({ is_published: makePub, updated_at: new Date().toISOString() }).eq('id', btn.dataset.nnPub);
        if (err) { setAdminStatus(err.message); return; }
        setAdminStatus(makePub ? 'Note published!' : 'Note moved to draft.');
        loadAdminNotes();
        loadPublicNotes();
      });
    });

    list.querySelectorAll('[data-nn-del]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!confirm('Delete this NCERT chapter note?')) return;
        const { error: err } = await db().from('ncert_notes').delete().eq('id', btn.dataset.nnDel);
        if (err) { setAdminStatus(err.message); return; }
        setAdminStatus('Note deleted.');
        loadAdminNotes();
        loadPublicNotes();
      });
    });
  }

  function clearAdminForm() {
    editingId = null;
    $('nnAdClass').value = '5';
    $('nnAdSubject').value = 'Mathematics';
    $('nnAdBook').value = '';
    $('nnAdChNo').value = '';
    $('nnAdChTitle').value = '';
    $('nnAdCg').value = '';
    $('nnAdComp').value = '';
    $('nnAdHtml').value = '';
    $('nnAdPublished').checked = true;
    $('nnAdSaveBtn').textContent = 'Save Note';
  }

  function injectDualViewStyles() {
    if (document.getElementById('nn-dual-view-css')) return;
    const st = document.createElement('style');
    st.id = 'nn-dual-view-css';
    st.textContent = `
      #nnNoteSheet{position:relative!important;overflow:hidden!important}
      .nn-wm-overlay{position:absolute!important;top:0;right:0;bottom:0;left:0;z-index:9!important;pointer-events:none!important;background-repeat:repeat!important;background-size:210px 92px!important;background-image:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMTAiIGhlaWdodD0iOTIiIHZpZXdCb3g9IjAgMCAyMTAgOTIiPjxnIHRyYW5zZm9ybT0icm90YXRlKC0xNiAxMDUgNDYpIj48Y2lyY2xlIGN4PSIzNCIgY3k9IjQ2IiByPSIyLjYiIGZpbGw9IiNiODliNjciIGZpbGwtb3BhY2l0eT0iMC40OCIvPjx0ZXh0IHg9IjQ0IiB5PSI1MCIgZm9udC1mYW1pbHk9IlNlZ29lIFVJLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjgwMCIgZm9udC1zaXplPSIxMy41IiBsZXR0ZXItc3BhY2luZz0iMS40IiBmaWxsPSIjMWUzYTRjIiBmaWxsLW9wYWNpdHk9IjAuMTEiPkFCIEd5YW5TZXR1PC90ZXh0PjwvZz48L3N2Zz4=")!important}
      @media print{.nn-wm-overlay{display:none!important}}
      #nnBody .nn-sec{background:#eef4f8;border-left:4px solid #1e3a4c;color:#1e3a4c;font-weight:800;font-size:15px;padding:8px 13px;border-radius:0 8px 8px 0;margin:18px 0 9px}
      #nnBody .nn-sub{font-weight:700;font-size:14px;color:#1e3a4c;margin:11px 0 4px}
      #nnBody .nn-table-wrap{overflow-x:auto;margin:9px 0 12px}
      #nnBody .nn-table-wrap table{width:100%;border-collapse:collapse;font-size:13.5px}
      #nnBody .nn-table-wrap th{background:#1e3a4c;color:#fff;padding:7px 9px;border:1px solid #1e3a4c;text-align:center;font-weight:700}
      #nnBody .nn-table-wrap td{padding:7px 9px;border:1px solid #dae2e8;text-align:center}
      #nnBody .nn-table-wrap tr.nn-alt td,#nnBody .nn-table-wrap tr:nth-child(even) td{background:#f2f6f8}
      #nnBody .nn-try{background:#f0f9f8;border:1px solid #99d6cf;border-left:4px solid #0f766e;border-radius:8px;padding:10px 13px;margin:10px 0 13px;font-size:13.8px;line-height:1.55}
      #nnBody .nn-try-title{font-weight:800;color:#0f766e;font-size:11.5px;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px}
      #nnBody .nn-tip{background:#fffdf5;border:1px dashed #b89b67;border-radius:8px;padding:9px 12px;margin:10px 0;font-size:13.6px;color:#5c4b2b;line-height:1.5}
      #nnBody .nn-warn{background:#fef2f2;border:1px solid #fecaca;border-left:4px solid #dc2626;border-radius:8px;padding:9px 12px;margin:10px 0;font-size:13.6px;color:#7f1d1d;line-height:1.5}
      #nnBody .nn-ex,#nnBody .nn-q{background:#f9fbfd;border:1px solid #dde6ee;border-radius:9px;padding:9px 13px;margin:7px 0;font-size:14px;line-height:1.55}
      #nnBody .nn-ex{border-left:4px solid #1e3a4c;background:#f4f7fa}
      #nnBody .nn-cbadge{display:inline-block;background:#e3edf4;color:#1e3a4c;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;margin:0 4px 2px 2px;vertical-align:middle;border:1px solid #c6d7e4}
      #nnBody .nn-ans{margin-top:6px;padding:6px 10px;background:#faf7f0;border-left:3.5px solid #b89b67;font-size:13.5px;border-radius:4px;color:#1e293b}
    `;
    document.head.appendChild(st);
    const sheet = document.getElementById('nnNoteSheet');
    if (sheet && !sheet.querySelector('.nn-wm-overlay')) {
      const ov = document.createElement('div');
      ov.className = 'nn-wm-overlay';
      ov.setAttribute('aria-hidden', 'true');
      sheet.appendChild(ov);
    }
  }

  function init() {
    if (!$('notesPage')) return;
    injectDualViewStyles();

    $('nnSelClass')?.addEventListener('change', populateSubjectSelect);
    $('nnSelSubject')?.addEventListener('change', populateChapterSelect);
    $('nnOpenBtn')?.addEventListener('click', renderSelectedNote);

    $('nnToggleAnsBtn')?.addEventListener('click', () => {
      answersShown = !answersShown;
      $('nnBody')?.querySelectorAll('.nn-ans').forEach(a => { a.hidden = !answersShown; });
      $('nnToggleAnsBtn').textContent = answersShown ? '🙈 Hide All Answers' : '👁 Show All Answers';
    });

    $('nnPdfBtn')?.addEventListener('click', () => openPrintWindow(currentNote));
    $('nnShareBtn')?.addEventListener('click', () => {
      const sb = $('nnShareBtn');
      const url = sb?.dataset.shareUrl || window.location.href;
      const title = sb?.dataset.shareTitle || 'AB GyanSetu NCERT Notes';
      const msg = `${title}\nRead free on AB GyanSetu:\n${url}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });

    // Admin form submit
    $('nnAdminForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const client = db();
      const admin = getAdmin();
      if (!client || !admin) {
        setAdminStatus('Please sign in as authorised Admin first.');
        return;
      }
      const row = {
        class_no: Number($('nnAdClass').value),
        subject: ($('nnAdSubject').value || '').trim(),
        book_name: ($('nnAdBook').value || '').trim(),
        chapter_no: Number($('nnAdChNo').value),
        chapter_title: ($('nnAdChTitle').value || '').trim(),
        curricular_goal: ($('nnAdCg').value || '').trim(),
        competencies: ($('nnAdComp').value || '').trim(),
        content_html: ($('nnAdHtml').value || '').trim(),
        is_published: !!$('nnAdPublished').checked,
        updated_at: new Date().toISOString()
      };
      if (!row.subject || !row.chapter_no || !row.chapter_title || !row.content_html) {
        setAdminStatus('Please fill Subject, Chapter No, Title, and Content.');
        return;
      }

      const res = editingId
        ? await client.from('ncert_notes').update(row).eq('id', editingId)
        : await client.from('ncert_notes').upsert(row, { onConflict: 'class_no,subject,chapter_no' });

      if (res.error) {
        setAdminStatus(res.error.message);
        return;
      }
      setAdminStatus(`Saved Class ${row.class_no} · ${row.subject} · Ch.${row.chapter_no} live to Supabase!`);
      clearAdminForm();
      loadAdminNotes();
      loadPublicNotes();
    });

    $('nnAdClearBtn')?.addEventListener('click', () => { clearAdminForm(); setAdminStatus(''); });
    $('nnAdRefreshBtn')?.addEventListener('click', loadAdminNotes);

    // Watch Admin Dashboard unlock
    const dash = $('adminDashboard');
    if (dash) {
      const obs = new MutationObserver(() => {
        if (!dash.hidden && getAdmin()) loadAdminNotes();
      });
      obs.observe(dash, { attributes: true, attributeFilter: ['hidden'] });
    }

    // Load public notes once Supabase client is ready
    let tries = 0;
    const waitClient = setInterval(() => {
      tries += 1;
      if (db()) {
        clearInterval(waitClient);
        loadPublicNotes();
        if (getAdmin()) loadAdminNotes();
      } else if (tries > 20) {
        clearInterval(waitClient);
      }
    }, 250);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();