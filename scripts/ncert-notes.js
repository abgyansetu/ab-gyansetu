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
    const wmText = 'AB GYANSETU — Prepared by ABHISHEK PRAJAPATI';
    const wmRowH = `<span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span>`;
    const wmRowV = `<span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span><span class="wm-item">${wmText}</span>`;
    const printDoc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Class ${note.class_no} ${esc(note.subject)} Ch.${note.chapter_no} — ${esc(note.chapter_title)}</title>
<style>
  @page{size:A4 portrait;margin:6mm}
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#fff;color:#243039;font-family:Arial,Helvetica,sans-serif;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}
  .wm-outer,.wm-inner,.wm-strip,.wm-corner{display:none}
  .print-layout{width:100%;border-collapse:collapse;table-layout:fixed;position:relative;z-index:2}
  .print-layout thead{display:table-header-group}
  .print-layout tfoot{display:table-footer-group}
  .print-gap-top,.print-gap-bot{height:10mm;padding:0;border:none;background:transparent}
  .print-body-cell{padding:0 11mm;vertical-align:top;text-align:left!important;border:none;background:transparent}
  .p-head{text-align:center;border-bottom:1.5px solid #cbd5e1;padding:0 0 9px;margin-bottom:11px}
  .p-logo-row{display:inline-flex;align-items:center;gap:8px;margin-bottom:4px}
  .p-logo-mark{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:#1e3a4c;color:#f5c542;font-weight:900;font-size:15px;border:1.5px solid #b89b67}
  .p-brand{font-weight:800;letter-spacing:2.5px;color:#b89b67;font-size:10.5pt}
  h1{font-family:Georgia,serif;font-size:16.5pt;color:#1e3a4c;margin:3px 0 3px;text-align:center}
  .p-meta{font-size:9pt;color:#475569;text-align:center}
  .p-cg{background:#fffaf0;border:1px solid #e2d3b3;border-left:3.5px solid #b89b67;border-radius:6px;padding:7px 11px;margin:0 0 10px;font-size:9pt;line-height:1.45;text-align:left!important;break-inside:avoid;page-break-inside:avoid}
  .p-cg div{margin:2px 0;text-align:left!important}
  .nn-cg-tag{display:inline-block;background:#1e3a4c;color:#fff;font-size:7.2pt;font-weight:800;padding:1.5px 6px;border-radius:4px;margin-right:5px;vertical-align:middle}
  .nn-sec{background:#eef6fc;border-left:4px solid #1e3a4c;color:#1e3a4c;font-weight:800;font-size:10.2pt;padding:5px 10px;margin:11px 0 6px;text-align:left!important;break-after:avoid;page-break-after:avoid}
  .nn-sub{font-weight:700;font-size:9.6pt;color:#1e3a4c;margin:8px 0 3px;text-align:left!important;break-after:avoid;page-break-after:avoid}
  p{font-size:9.3pt;line-height:1.5;margin:3px 0 5px;text-align:left!important}
  li{font-size:9.3pt;line-height:1.48;margin:2.5px 0;text-align:left!important}
  ul,ol{margin:4px 0 7px;padding-left:20px;text-align:left!important}
  ul li{list-style-type:disc}
  .nn-table-wrap{margin:7px 0;break-inside:avoid;page-break-inside:avoid}
  .nn-table-wrap table{width:100%;border-collapse:collapse;font-size:8.8pt}
  .nn-table-wrap th{background:#1e3a4c;color:#fff;padding:5px 6px;border:1px solid #1e3a4c;text-align:center;font-weight:700}
  .nn-table-wrap td{padding:5px 6px;border:1px solid #cbd5e1;text-align:center;vertical-align:middle}
  .nn-ex,.nn-q{border:1px solid #dbe6f0;border-left:3px solid #3b82f6;border-radius:5px;padding:6px 10px;margin:5px 0;font-size:9.1pt;line-height:1.46;text-align:left!important;break-inside:avoid;page-break-inside:avoid;background:#ffffff}
  .nn-ex{border-left-color:#1e3a4c;background:#f8fafc}
  .nn-ans{display:block!important;margin-top:4px;padding:4px 8px;background:#faf7f0;border-left:2.5px solid #b89b67;font-size:8.8pt;text-align:left!important;color:#1e293b}
  .nn-tip{background:#f0fdf4;border:1px solid #86efac;border-left:3.5px solid #16a34a;border-radius:5px;padding:6px 10px;margin:8px 0;font-size:9pt;line-height:1.45;text-align:left!important;break-inside:avoid;page-break-inside:avoid}
  .nn-warn{background:#fef2f2;border:1px solid #fecaca;border-left:3.5px solid #dc2626;border-radius:5px;padding:6px 10px;margin:7px 0;font-size:9pt;line-height:1.45;text-align:left!important;break-inside:avoid;page-break-inside:avoid}
  @media print{
    .wm-outer{display:block!important;position:fixed!important;inset:0!important;border:0.5mm solid #1e3a4c!important;z-index:0!important;pointer-events:none!important}
    .wm-inner{display:block!important;position:fixed!important;top:4.2mm!important;right:4.2mm!important;bottom:4.2mm!important;left:4.2mm!important;border:0.25mm solid #b89b67!important;z-index:0!important;pointer-events:none!important}
    .wm-strip{display:flex!important;align-items:center!important;justify-content:space-around!important;position:fixed!important;font:4.8pt Arial,sans-serif!important;font-weight:700!important;letter-spacing:.35pt!important;color:rgba(30,58,76,0.48)!important;white-space:nowrap!important;overflow:hidden!important;z-index:1!important;pointer-events:none!important}
    .wm-item{display:inline-block!important;padding:0 4mm!important}
    .wm-top{top:0.35mm!important;left:5mm!important;right:5mm!important;height:3.7mm!important}
    .wm-bottom{bottom:0.35mm!important;left:5mm!important;right:5mm!important;height:3.7mm!important}
    .wm-left{top:5mm!important;bottom:5mm!important;left:0.35mm!important;width:3.7mm!important;writing-mode:vertical-rl!important;transform:rotate(180deg)!important}
    .wm-right{top:5mm!important;bottom:5mm!important;right:0.35mm!important;width:3.7mm!important;writing-mode:vertical-rl!important}
    .wm-corner{display:flex!important;align-items:center!important;justify-content:center!important;position:fixed!important;width:4mm!important;height:4mm!important;font-size:6pt!important;color:#b89b67!important;background:#fff!important;z-index:2!important}
    .c-tl{top:0.2mm!important;left:0.2mm!important}
    .c-tr{top:0.2mm!important;right:0.2mm!important}
    .c-bl{bottom:0.2mm!important;left:0.2mm!important}
    .c-br{bottom:0.2mm!important;right:0.2mm!important}
  }
</style>
</head>
<body>
  <div class="wm-outer"></div>
  <div class="wm-inner"></div>
  <div class="wm-strip wm-top">${wmRowH}</div>
  <div class="wm-strip wm-bottom">${wmRowH}</div>
  <div class="wm-strip wm-left">${wmRowV}</div>
  <div class="wm-strip wm-right">${wmRowV}</div>
  <div class="wm-corner c-tl">✦</div>
  <div class="wm-corner c-tr">✦</div>
  <div class="wm-corner c-bl">✦</div>
  <div class="wm-corner c-br">✦</div>
  <table class="print-layout">
    <thead><tr><td class="print-gap-top"></td></tr></thead>
    <tfoot><tr><td class="print-gap-bot"></td></tr></tfoot>
    <tbody><tr><td class="print-body-cell">
      <div class="p-head">
        <div class="p-logo-row"><span class="p-logo-mark">अ</span><span class="p-brand">AB GYANSETU</span></div>
        <h1>Chapter ${note.chapter_no}: ${esc(note.chapter_title)}</h1>
        <div class="p-meta">Class ${note.class_no} · ${esc(note.subject)}${note.book_name ? ' · New NCERT (' + esc(note.book_name) + ')' : ''}</div>
      </div>
      <div class="p-cg">
        ${note.curricular_goal ? `<div><span class="nn-cg-tag">CG</span> ${esc(note.curricular_goal)}</div>` : ''}
        ${note.competencies ? `<div><span class="nn-cg-tag">Competencies</span> ${esc(note.competencies)}</div>` : ''}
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

  function init() {
    if (!$('notesPage')) return;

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
