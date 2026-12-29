(function () {
  'use strict';

  const SUPA_URL = 'https://jstolroyvfsomlrnigxr.supabase.co';
  const SUPA_KEY = 'sb_publishable_2p4GqebZdKxyWVnrvLmRow_YX_-u-3E';
  const SITE_URL = 'ab-gyansetu.pages.dev';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const xmlEsc = (s) => String(s == null ? '' : s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
  const getClient = () => (typeof window.abGrammarClient === 'function' ? window.abGrammarClient() : null);

  let lpNotes = [];
  let chaptersLoaded = false;
  let lastPlanData = null;
  const META_KEY = 'ab_gyansetu_kvs_lp_meta_v4';

  function loadSavedMeta() {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || '{}');
      if (m.org && $('lpOrg')) $('lpOrg').value = m.org;
      if (m.teacher && $('lpTeacher')) $('lpTeacher').value = m.teacher;
      if (m.desig && $('lpDesig')) $('lpDesig').value = m.desig;
      if (m.students && $('lpStudents')) $('lpStudents').value = m.students;
    } catch (_) {}
    const fmtIso = (dt) => dt.toISOString().slice(0, 10);
    if ($('lpDateFrom') && !$('lpDateFrom').value) {
      const start = new Date();
      $('lpDateFrom').value = fmtIso(start);
      if ($('lpDateTo') && !$('lpDateTo').value) {
        const end = new Date(start.getTime() + 14 * 86400000);
        $('lpDateTo').value = fmtIso(end);
      }
    }
  }

  function saveMeta() {
    try {
      localStorage.setItem(META_KEY, JSON.stringify({
        org: $('lpOrg')?.value || '',
        teacher: $('lpTeacher')?.value || '',
        desig: $('lpDesig')?.value || '',
        students: $('lpStudents')?.value || ''
      }));
    } catch (_) {}
  }

  function populateClassSelect() {
    const clsSel = $('lpClassSel');
    if (!clsSel) return;
    const prev = clsSel.value;
    const classes = [...new Set(lpNotes.map(n => Number(n.class_no)))].sort((a, b) => a - b);
    clsSel.innerHTML = '<option value="">— Select Class —</option>' +
      classes.map(c => `<option value="${c}">Class ${c}</option>`).join('');
    if (prev && classes.includes(Number(prev))) clsSel.value = prev;
    else if (classes.length === 1) {
      clsSel.value = String(classes[0]);
      populateSubjectSelect();
    }
  }

  function populateSubjectSelect() {
    const cls = Number($('lpClassSel')?.value || 0);
    const subjSel = $('lpSubjectSel');
    const chSel = $('lpChapterSel');
    if (!subjSel || !chSel) return;
    const subs = [...new Set(lpNotes.filter(n => Number(n.class_no) === cls).map(n => n.subject))];
    subjSel.innerHTML = '<option value="">— Select Subject —</option>' +
      subs.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
    chSel.innerHTML = '<option value="">— Select Chapter —</option>';
    if (subs.length === 1) {
      subjSel.value = subs[0];
      populateChapterSelect();
    }
  }

  function populateChapterSelect() {
    const cls = Number($('lpClassSel')?.value || 0);
    const subj = $('lpSubjectSel')?.value || '';
    const chSel = $('lpChapterSel');
    if (!chSel) return;
    const chs = lpNotes.filter(n => Number(n.class_no) === cls && n.subject === subj);
    chSel.innerHTML = '<option value="">— Select Chapter —</option>' +
      chs.map(n => `<option value="${n.chapter_no}">Ch. ${n.chapter_no} — ${esc(n.chapter_title)}</option>`).join('');
  }

  function autoFillPeriods() {
    const cls = Number($('lpClassSel')?.value || 0);
    const subj = $('lpSubjectSel')?.value || '';
    const chNo = Number($('lpChapterSel')?.value || 0);
    const key = `${cls}|${subj}|${chNo}`;
    const rich = (window.AB_LP_DATA && window.AB_LP_DATA[key]) || null;
    if (rich && rich.periods && $('lpPeriods')) $('lpPeriods').value = rich.periods;
    else if ($('lpPeriods')) $('lpPeriods').value = '6 Periods';
  }

  async function loadChapters() {
    if (chaptersLoaded) return;
    const status = $('lpLoadStatus');
    const badge = $('lpLoadedBadge');
    let rows = null;
    try {
      const client = getClient();
      if (client) {
        const { data, error } = await client
          .from('ncert_notes')
          .select('id,class_no,subject,book_name,chapter_no,chapter_title,curricular_goal,competencies,content_html')
          .eq('is_published', true)
          .order('class_no', { ascending: true })
          .order('subject', { ascending: true })
          .order('chapter_no', { ascending: true });
        if (!error && data && data.length) rows = data;
      }
    } catch (_) {}

    if (!rows) {
      try {
        const url = `${SUPA_URL}/rest/v1/ncert_notes?select=id,class_no,subject,book_name,chapter_no,chapter_title,curricular_goal,competencies,content_html&is_published=eq.true&order=class_no.asc,subject.asc,chapter_no.asc`;
        const res = await fetch(url, { headers: { apikey: SUPA_KEY, Authorization: `Bearer ${SUPA_KEY}` } });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length) rows = data;
        }
      } catch (_) {}
    }

    if (!rows || !rows.length) {
      if (status) status.textContent = 'No chapters available yet.';
      if (badge) badge.textContent = '0 chapter plans loaded';
      return;
    }
    lpNotes = rows;
    chaptersLoaded = true;
    populateClassSelect();
    if (status) status.textContent = `${lpNotes.length} New NCERT chapters ready.`;
    if (badge) badge.textContent = `${lpNotes.length} chapter plans loaded`;
  }

  function extractFromNote(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    const headings = [...tmp.querySelectorAll('.nn-sub, h2, h3, h4, b, strong')]
      .map(el => el.textContent.trim().replace(/^\d+(\.\d+)?\s*[-:.]?\s*/, ''))
      .filter(s => s.length >= 6 && s.length <= 90 && !/^(example|tip|note|home activity|answer|solution)/i.test(s));
    const lis = [...tmp.querySelectorAll('li')].map(el => el.textContent.trim()).filter(s => s.length >= 10);
    return { headings: [...new Set(headings)], lis };
  }

  function splitSentences(text, parts) {
    const clean = String(text || '').trim();
    if (!clean) return Array(parts).fill('');
    const chunks = clean.split(/,\s*(?![^()]*\))|;\s*/).map(s => s.trim()).filter(Boolean);
    if (chunks.length >= parts) {
      return Array.from({ length: parts }, (_, i) => {
        if (i === parts - 1) return chunks.slice(i).join('; ');
        return chunks[i];
      });
    }
    return Array.from({ length: parts }, (_, i) => i === 0 ? clean : 'Reinforced during activity & practice');
  }

  function fmtDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function buildDataFromSelection() {
    saveMeta();
    const cls = Number($('lpClassSel')?.value || 0);
    const subj = $('lpSubjectSel')?.value || '';
    const chNo = Number($('lpChapterSel')?.value || 0);
    const n = lpNotes.find(x => Number(x.class_no) === cls && x.subject === subj && Number(x.chapter_no) === chNo);
    if (!n) {
      alert('Please select Class, Subject, and Chapter first.');
      return null;
    }

    const teacher = ($('lpTeacher')?.value || '').trim();
    const org = ($('lpOrg')?.value || '').trim() || 'KENDRIYA VIDYALAYA SANGATHAN';
    const desig = ($('lpDesig')?.value || '').trim() || 'PRT';
    const dFrom = ($('lpDateFrom')?.value || '').trim();
    const dTo = ($('lpDateTo')?.value || '').trim();
    const date = (dFrom && dTo) ? `${fmtDate(dFrom)} to ${fmtDate(dTo)}` : (dFrom ? fmtDate(dFrom) : '');
    const students = ($('lpStudents')?.value || '').trim() || '35';
    const source = document.querySelector('input[name="lpSourceGlobal"]:checked')?.value || 'Self';
    const key = `${n.class_no}|${n.subject}|${n.chapter_no}`;
    const rich = (window.AB_LP_DATA && window.AB_LP_DATA[key]) || null;
    const periods = ($('lpPeriods')?.value || '').trim() || (rich?.periods) || '6 Periods';
    const devName = teacher || 'Self';

    if (rich) {
      // Split integration/assessment/resources cleanly across the 3 rows so NOTHING repeats monotonously!
      const intgArr = splitSentences(rich.intg, 3);
      const assArr = splitSentences(rich.ass, 3);
      const skArr = splitSentences(rich.skills, 3);
      const resParts = String(rich.res || '').split('|').map(s => s.trim()).filter(Boolean);
      const resArr = [
        resParts[0] || `NCERT ${n.book_name || 'Textbook'}, chalkboard`,
        `Activity sheets, notebook & group cards`,
        resParts[1] || `Digital: AB GyanSetu Ch. ${n.chapter_no} Notes & DIKSHA`
      ];
      const tlmInline = rich.tlm ? [
        `TLM: ${rich.tlm.name} (${rich.tlm.cost}, ${rich.tlm.time})`,
        `Use: ${rich.tlm.use}`,
        `Activity: ${rich.tlm.game}`
      ] : ['', '', ''];
      const extArr = [
        `Observe 2 everyday examples linked to "${n.chapter_title}" at home.`,
        rich.ext,
        `Try the "${rich.tlm?.game?.split('—')[0]?.trim() || 'chapter game'}" challenge with a friend or parent.`
      ];

      return {
        org, date, teacher, desig,
        cls: `Class ${n.class_no}`,
        subj: n.subject,
        book: n.book_name || '',
        chapter: `Chapter ${n.chapter_no}: ${n.chapter_title}`,
        periods, students,
        src: [source, source, source],
        dev: [devName, devName, devName],
        conceptsList: rich.concepts,
        rows: [
          { concept: rich.concepts[0] || n.chapter_title, lo: rich.lo[0] || n.curricular_goal || '', ped: rich.ped[0] || '', intg: intgArr[0], ass: assArr[0], res: resArr[0], tlmNote: tlmInline[0], sk: skArr[0], ext: extArr[0] },
          { concept: rich.concepts[1] || '', lo: rich.lo[1] || '', ped: rich.ped[1] || '', intg: intgArr[1], ass: assArr[1], res: resArr[1], tlmNote: tlmInline[1], sk: skArr[1], ext: extArr[1] },
          { concept: (rich.concepts[2] || '') + (rich.concepts[3] ? ` • ${rich.concepts[3]}` : ''), lo: rich.lo[2] || '', ped: rich.ped[2] || '', intg: intgArr[2], ass: assArr[2], res: resArr[2], tlmNote: tlmInline[2], sk: skArr[2], ext: extArr[2] }
        ],
        tlm: rich.tlm,
        homework: rich.homework || [],
        cbq: rich.cbq || []
      };
    }

    const parsed = extractFromNote(n.content_html);
    const cList = parsed.headings.length ? parsed.headings.slice(0, 6) : [n.chapter_title];
    const loList = parsed.lis.slice(0, 3);
    return {
      org, date, teacher, desig,
      cls: `Class ${n.class_no}`,
      subj: n.subject,
      book: n.book_name || '',
      chapter: `Chapter ${n.chapter_no}: ${n.chapter_title}`,
      periods, students,
      src: [source, source, source],
      dev: [devName, devName, devName],
      conceptsList: cList,
      rows: [0, 1, 2].map(i => ({
        concept: cList[i] || n.chapter_title,
        lo: loList[i] || n.curricular_goal || (n.competencies || `Demonstrates understanding of ${n.chapter_title}.`),
        ped: i === 0 ? `Warm-up discussion & visual chalkboard introduction of "${cList[i] || n.chapter_title}".` :
             i === 1 ? `Think-Pair-Share, guided practice & notebook exercise on "${cList[i] || n.chapter_title}".` :
                       `Activity-based group recap & real-life questions on "${n.chapter_title}".`,
        intg: i === 0 ? 'Language & vocabulary' : i === 1 ? 'Art / visual drawing' : 'Everyday life applications',
        ass: i === 0 ? 'Oral questioning & check-in' : i === 1 ? 'Notebook & slip test' : 'Exit ticket & recap quiz',
        res: i === 0 ? `NCERT ${n.book_name || 'Textbook'}, chalkboard` : i === 1 ? 'Flashcards & worksheet' : 'AB GyanSetu Chapter Notes',
        sk: i === 0 ? 'Observation' : i === 1 ? 'Critical Thinking' : 'Collaboration',
        ext: i === 1 ? `Find 2 real-life examples related to "${n.chapter_title}".` : 'Share one key takeaway with family.'
      })),
      tlm: {
        name: `${n.chapter_title} Concept Flashcards & Anchor Chart`,
        cost: '₹0–₹5', time: '8 mins',
        materials: 'Chart paper, scrap index cards, sketch pens, scissors.',
        make: `Write key terms, rules, and visual examples from "${n.chapter_title}" on cut-out flashcards and draw a summary anchor chart.`,
        use: 'Display flashcards during warm-up and recap; let pairs match term cards with example cards on the desk.',
        game: 'Quick-Fire Match — first pair to match all chapter cards accurately explains one example aloud.'
      },
      homework: [],
      cbq: []
    };
  }

  function chkBox(checked) {
    return checked ? '&#9745;' : '&#9744;';
  }

  function buildKvsHtml(d) {
    const tlm = d.tlm || null;
    return `
      <!-- PAGE 1: Header, General Facts & 8-Column Content Matrix -->
      <div class="kvs-page-block">
        <div class="kvs-hdr">
          <div class="kvs-org">${esc(d.org)}</div>
          <div class="kvs-accent-line"></div>
        </div>

        <div class="kvs-meta-bar">
          <span><b>General Facts</b></span>
          <span><b>Fortnight / Period:</b> ${esc(d.date || '___________')}</span>
        </div>

        <table class="kvs-tbl kvs-facts">
          <tr>
            <td style="width:23%"><span class="lbl">Name of the Teacher</span><div class="val">${esc(d.teacher || '—')}</div></td>
            <td style="width:14%"><span class="lbl">Class</span><div class="val">${esc(d.cls)}</div></td>
            <td style="width:41%" rowspan="2"><span class="lbl">Name of Chapter</span><div class="val ch-val">${esc(d.chapter)}${d.book ? '<br><span class="book-sub">' + esc(d.book) + ' · New NCERT</span>' : ''}</div></td>
            <td style="width:22%"><span class="lbl">No. of Periods Required</span><div class="val">${esc(d.periods)}</div></td>
          </tr>
          <tr>
            <td><span class="lbl">Designation</span><div class="val">${esc(d.desig)}</div></td>
            <td><span class="lbl">Subject</span><div class="val">${esc(d.subj)}</div></td>
            <td><span class="lbl">No. of Students</span><div class="val">${esc(d.students)}</div></td>
          </tr>
          <tr>
            <td colspan="2">
              <span class="lbl">Source of the LP</span>
              <div class="src-line"><b>${esc(d.src[0])}</b></div>
            </td>
            <td colspan="2">
              <span class="lbl">Key Concepts Covered</span>
              <ol class="kvs-ol">${(d.conceptsList || []).map(c => `<li>${esc(c)}</li>`).join('')}</ol>
            </td>
          </tr>
        </table>

        <div class="kvs-sec-bar">Content</div>
        <table class="kvs-tbl kvs-content">
          <thead>
            <tr>
              <th style="width:14%">Concepts</th>
              <th style="width:13%">Learning Outcomes<br>(NCERT)</th>
              <th style="width:15%">Pedagogical<br>Strategies</th>
              <th style="width:9%">Subject<br>Integration</th>
              <th style="width:9%">Assessment<br>(Item Format)</th>
              <th style="width:21%">Resources<br>(Physical / Digital)</th>
              <th style="width:8%">21<sup>st</sup> C. Skills /<br>Values</th>
              <th style="width:11%">Extension /<br>Real Life</th>
            </tr>
          </thead>
          <tbody>
            ${d.rows.map((r, i) => `
              <tr class="${i % 2 === 1 ? 'zebra' : ''}">
                <td><b>${i + 1}.</b> ${esc(r.concept)}</td>
                <td>${esc(r.lo)}</td>
                <td>${esc(r.ped)}</td>
                <td>${esc(r.intg)}</td>
                <td>${esc(r.ass)}</td>
                <td>${esc(r.res)}${r.tlmNote ? `<div class="kvs-tlm-inline">${esc(r.tlmNote)}</div>` : ''}</td>
                <td>${esc(r.sk)}</td>
                <td>${esc(r.ext)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <!-- PAGE 2: Homework & CBQ, Reflection, Self-Assessment & Signatures -->
      <div class="kvs-page-break"></div>
      <div class="kvs-page-block kvs-page-2">
        ${(d.homework.length || d.cbq.length) ? `
        <div class="kvs-sec-bar">Homework &amp; Competency-Based Questions</div>
        <table class="kvs-tbl kvs-two">
          <tr>
            <td style="width:50%">
              <span class="lbl">Homework Tasks</span>
              <ul class="kvs-ul">${d.homework.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
            </td>
            <td style="width:50%">
              <span class="lbl">Competency-Based Assessment Questions</span>
              <ul class="kvs-ul">${d.cbq.map(q => `<li>${esc(q)}</li>`).join('')}</ul>
            </td>
          </tr>
        </table>` : ''}

        <div class="kvs-sec-bar">Post Teaching Reflection</div>
        <table class="kvs-tbl kvs-rem">
          <tr><td class="kvs-rem-lbl" style="width:38%"><b>Remedial Teaching — No. of periods required</b></td><td style="width:62%;height:42px"></td></tr>
          <tr><td class="kvs-rem-lbl"><b>Concept/s requiring remedial classes</b></td><td style="height:56px"></td></tr>
        </table>

        <table class="kvs-tbl kvs-sa">
          <thead><tr><th style="text-align:left;width:58%">Self-Assessment by the Teacher</th><th style="width:42%">Response</th></tr></thead>
          <tbody>
            <tr><td>1. Were all students engaged in all activities?</td><td>YES &#9744; &nbsp;&nbsp;&nbsp; NO &#9744;</td></tr>
            <tr class="zebra"><td>2. Were the questions posed to test students’ understanding appropriate?</td><td>YES &#9744; &nbsp;&nbsp;&nbsp; NO &#9744;</td></tr>
            <tr><td>3. Was I able to move through the various stages successfully?</td><td>YES &#9744; &nbsp;&nbsp;&nbsp; NO &#9744;</td></tr>
            <tr class="zebra"><td>4. Was I able to keep time?</td><td>YES &#9744; &nbsp;&nbsp;&nbsp; NO &#9744;</td></tr>
            <tr><td>5. How satisfactory has been the implementation of the plan?</td><td>YES &#9744; &nbsp;&nbsp;&nbsp; NO &#9744;</td></tr>
            <tr class="zebra"><td>6. Do I need any modifications in the plan?</td><td>Partially satisfied &#9744; &nbsp;&nbsp; Satisfied &#9744; &nbsp;&nbsp; Unsatisfied &#9744;</td></tr>
          </tbody>
        </table>

        <table class="kvs-sig-tbl">
          <tr>
            <td style="text-align:left"><div class="sig-line"></div><b>Signature of Teacher</b></td>
            <td style="text-align:right"><div class="sig-line right"></div><b>Signature of Principal</b></td>
          </tr>
        </table>

        <div class="kvs-wm-footer">
          <span class="kvs-wm-dot">✦</span>
          <b>AB GYANSETU</b> · Lesson Plan prepared by <b>ABHISHEK PRAJAPATI</b> &nbsp;|&nbsp; Visit: ${SITE_URL}
          <span class="kvs-wm-dot">✦</span>
        </div>
      </div>
    `;
  }

  function getDocStyles() {
    return `
      * { box-sizing: border-box; }
      body { font-family: "Segoe UI", Calibri, Arial, sans-serif; color: #0f172a; background: #fff; margin: 0; font-size: 9pt; line-height: 1.42; }
      .kvs-hdr { text-align: center; margin-bottom: 10px; }
      .kvs-org { font-size: 14pt; font-weight: 800; color: #082f59; letter-spacing: .5px; }
      .kvs-doc-title { font-size: 10.5pt; font-weight: 700; color: #1E3A4C; letter-spacing: 1px; margin-top: 2px; }
      .kvs-accent-line { width: 120px; height: 2.5px; background: #B89B67; margin: 5px auto 0; border-radius: 2px; }
      .kvs-meta-bar { display: flex; justify-content: space-between; font-size: 8.8pt; color: #334155; margin-bottom: 5px; }
      .kvs-tbl { width: 100%; border-collapse: collapse; table-layout: fixed; margin-bottom: 8px; }
      .kvs-tbl th, .kvs-tbl td { border: 1px solid #cbd5e1; padding: 5.5px 7px; vertical-align: top; text-align: left; word-wrap: break-word; font-size: 8.8pt; }
      .kvs-facts td { background: #ffffff; }
      .kvs-tbl .lbl { display: block; font-size: 7.2pt; font-weight: 700; text-transform: uppercase; letter-spacing: .35px; color: #64748b; margin-bottom: 2px; }
      .kvs-tbl .lbl.teal { color: #0f766e; }
      .kvs-tbl .val { font-size: 8.7pt; color: #0f172a; line-height: 1.38; }
      .kvs-tbl .ch-val { font-size: 9.8pt; font-weight: 700; color: #082f59; }
      .book-sub { font-size: 7.8pt; font-weight: 600; color: #0f766e; }
      .src-line { font-size: 8pt; margin-top: 2px; }
      .dev-line { font-size: 8pt; margin-top: 4px; color: #334155; }
      .kvs-ol, .kvs-ul { margin: 2px 0 0 16px; padding: 0; font-size: 8.2pt; line-height: 1.4; }
      .kvs-ol li, .kvs-ul li { margin-bottom: 3px; }
      .kvs-sec-bar { background: #082f59; color: #ffffff; font-weight: 700; font-size: 8.6pt; padding: 5px 10px; border-radius: 5px 5px 0 0; margin-top: 10px; letter-spacing: .2px; }
      .kvs-sec-bar.teal { background: #0f766e; }
      .kvs-content th { background: #e8eef6; color: #082f59; text-align: center; font-weight: 700; font-size: 8.2pt; padding: 6px 5px; border-color: #94a3b8; }
      .kvs-content td { font-size: 8.5pt; line-height: 1.32; padding: 6px 6px; border-color: #cbd5e1; }
      .zebra td { background: #f8fafc; }
      .kvs-tlm td { background: #f0fdfa; border-color: #99f6e4; }
      .kvs-two td { background: #fffdf5; border-color: #fde68a; }
      .kvs-sa th { background: #e8eef6; color: #082f59; font-size: 8.2pt; padding: 6px 9px; }
      .kvs-sa td { padding: 6px 9px; font-size: 8.3pt; }
      .kvs-tbl tr { page-break-inside: avoid; break-inside: avoid; }
      .kvs-sig-tbl { width: 100%; border: none; margin-top: 28px; }
      .kvs-sig-tbl td { border: none; padding: 0; width: 50%; font-size: 8.8pt; color: #082f59; }
      .sig-line { width: 180px; border-top: 1px solid #334155; margin-bottom: 4px; }
      .sig-line.right { margin-left: auto; }
      .kvs-tlm-inline { background: #fffbeb; border-left: 3px solid #f2b632; padding: 4px 6px; margin-top: 5px; border-radius: 3px; font-size: 7.8pt; color: #1e3a4c; font-weight: 600; }
      .kvs-wm-footer { margin-top: 14px; padding-top: 6px; border-top: 1.5px solid #B89B67; text-align: center; font-size: 7.6pt; color: #1E3A4C; letter-spacing: .25px; }
      .kvs-wm-dot { color: #B89B67; margin: 0 6px; }
      .kvs-page-break { page-break-before: always; break-before: page; margin-top: 18px; border-top: 1px dashed #cbd5e1; padding-top: 14px; }
      .kvs-page-wm { position: fixed; bottom: 0; left: 0; right: 0; text-align: center; font-size: 7.3pt; color: #1E3A4C; border-top: 1px solid #B89B67; padding-top: 3px; background: #fff; }
      @media print { .kvs-page-break { margin-top: 0; border-top: none; padding-top: 0; } }
    `;
  }

  function generatePlan() {
    const d = buildDataFromSelection();
    if (!d) return;
    lastPlanData = d;
    const prev = $('lpPreview');
    const wrap = $('lpOutputWrap');
    if (prev) prev.innerHTML = `<div class="kvs-sheet-inner" style="min-width:860px">${buildKvsHtml(d)}</div>`;
    if ($('lpEmptyState')) $('lpEmptyState').hidden = true;
    if (wrap) wrap.hidden = false;
    wrap?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function getPrintStyles() {
    return `
      * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      @page { size: A4 landscape; margin: 7mm 8.5mm 9.5mm 8.5mm; }
      body { font-family: "Segoe UI", Calibri, Arial, sans-serif; color: #111111; background: #ffffff; margin: 0; font-size: 8.6pt; line-height: 1.3; }
      .kvs-hdr { text-align: center; margin-bottom: 6px; padding-bottom: 4px; border-bottom: 1.5px solid #111111; }
      .kvs-org { font-size: 14pt; font-weight: 800; color: #111111; letter-spacing: .5px; text-transform: uppercase; }
      .kvs-accent-line { display: none; }
      .kvs-meta-bar { display: flex; justify-content: space-between; font-size: 8.5pt; color: #111111; margin: 4px 0 3px; }
      .kvs-tbl { width: 100%; border-collapse: collapse; table-layout: fixed; margin-bottom: 6px; }
      .kvs-tbl th, .kvs-tbl td { border: 0.8pt solid #555555; padding: 4.5px 6px; vertical-align: top; text-align: left; word-wrap: break-word; overflow-wrap: break-word; font-size: 8.2pt; background: #ffffff; color: #111111; }
      .kvs-facts td { padding: 4px 6px; }
      .kvs-tbl .lbl { display: block; font-size: 6.8pt; font-weight: 700; text-transform: uppercase; letter-spacing: .3px; color: #333333; margin-bottom: 1.5px; }
      .kvs-tbl .val { font-size: 8.5pt; color: #111111; line-height: 1.28; }
      .kvs-tbl .ch-val { font-size: 9.8pt; font-weight: 700; color: #111111; }
      .book-sub { font-size: 7.6pt; font-weight: 600; color: #333333; }
      .src-line { font-size: 8.5pt; margin-top: 2px; color: #111111; }
      .kvs-ol, .kvs-ul { margin: 1.5px 0 0 14px; padding: 0; font-size: 8pt; line-height: 1.28; }
      .kvs-ol li, .kvs-ul li { margin-bottom: 1.8px; }
      .kvs-sec-bar { background: transparent; color: #111111; font-weight: 800; font-size: 9pt; text-transform: uppercase; letter-spacing: .35px; padding: 3px 0 2.5px; margin-top: 7px; margin-bottom: 3px; border-bottom: 1.2pt solid #111111; }
      .kvs-content th { background: #f2f2f2; color: #111111; text-align: center; font-weight: 700; font-size: 7.8pt; padding: 5px 4px; border: 0.8pt solid #444444; vertical-align: middle; }
      .kvs-content td { font-size: 8.5pt; line-height: 1.38; padding: 9px 7px; border: 0.8pt solid #555555; }
      .zebra td { background: #ffffff; }
      .kvs-two td { background: #ffffff; padding: 6px 8px; }
      .kvs-two .kvs-ul { font-size: 8.5pt; line-height: 1.45; }
      .kvs-two .kvs-ul li { margin-bottom: 4px; }
      .kvs-rem td { padding: 7px 8px; font-size: 8.6pt; }
      .kvs-rem-lbl { background: #f7f7f7 !important; }
      .kvs-sa th { background: #f2f2f2; color: #111111; font-size: 8.5pt; padding: 6.5px 9px; border: 0.8pt solid #444444; }
      .kvs-sa td { padding: 7.5px 9px; font-size: 8.6pt; }
      .kvs-tbl tr { page-break-inside: avoid; break-inside: avoid; }
      .kvs-tlm-inline { background: transparent; border: none; border-top: 0.6pt dashed #666666; padding: 4px 0 0; margin-top: 5px; font-size: 7.9pt; line-height: 1.32; color: #111111; font-weight: 600; }
      .kvs-page-2 { display: flex; flex-direction: column; min-height: 184mm; }
      .kvs-sig-tbl { width: 100%; border: none; margin-top: auto; padding-top: 28px; }
      .kvs-sig-tbl td { border: none; padding: 0; width: 50%; font-size: 8.8pt; color: #111111; }
      .sig-line { width: 180px; border-top: 1pt solid #111111; margin-bottom: 4px; }
      .sig-line.right { margin-left: auto; }
      .kvs-wm-footer { display: none; }
      .kvs-page-break { page-break-before: always; break-before: page; margin: 0; border: none; padding: 0; }
      .kvs-page-wm { position: fixed; bottom: 0; left: 0; right: 0; text-align: center; font-size: 7pt; color: #444444; border-top: 0.6pt solid #999999; padding-top: 2.5px; background: #ffffff; }
      @media print { .no-print { display: none !important; } }
    `;
  }

  function downloadPdf() {
    const d = lastPlanData || buildDataFromSelection();
    if (!d) return;
    const win = window.open('', '_blank', 'width=1120,height=780');
    if (!win) {
      alert('Please allow pop-ups to print or save as PDF.');
      return;
    }
    win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(d.chapter)} — Lesson Plan</title>
    <style>${getPrintStyles()}</style></head><body>
      ${buildKvsHtml(d)}
      <div class="kvs-page-wm">AB GYANSETU · Lesson Plan prepared by ABHISHEK PRAJAPATI &nbsp;|&nbsp; ${SITE_URL}</div>
      <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 250); };</script>
    </body></html>`);
    win.document.close();
  }

  /* ── GENUINE OpenXML (.docx) GENERATOR using JSZip ──
   * Opens natively in Microsoft Word (Android/PC), Google Docs, LibreOffice & WPS with ZERO corruption errors!
   */
  function wP(text, opts = {}) {
    const sz = opts.sz || 18; // half-points (18 = 9pt)
    const bold = opts.bold ? '<w:b/>' : '';
    const color = opts.color ? `<w:color w:val="${opts.color}"/>` : '';
    const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
    const spAfter = opts.after != null ? opts.after : 40;
    const spBefore = opts.before != null ? opts.before : 0;
    const line = opts.line || 260;
    return `<w:p><w:pPr>${align}<w:spacing w:before="${spBefore}" w:after="${spAfter}" w:line="${line}" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>${bold}${color}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r></w:p>`;
  }

  function wCell(contentXml, widthDxa, opts = {}) {
    const fill = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : '';
    const span = opts.gridSpan ? `<w:gridSpan w:val="${opts.gridSpan}"/>` : '';
    const vMerge = opts.vMerge === 'restart' ? '<w:vMerge w:val="restart"/>' : opts.vMerge === 'continue' ? '<w:vMerge/>' : '';
    const vAlign = opts.vAlign || 'top';
    const padY = opts.padY != null ? opts.padY : (opts.pad != null ? opts.pad : 65);
    const padX = opts.padX != null ? opts.padX : (opts.pad != null ? opts.pad + 15 : 80);
    return `<w:tc><w:tcPr><w:tcW w:w="${widthDxa}" w:type="dxa"/>${span}${vMerge}${fill}<w:tcMar><w:top w:w="${padY}" w:type="dxa"/><w:left w:w="${padX}" w:type="dxa"/><w:bottom w:w="${padY}" w:type="dxa"/><w:right w:w="${padX}" w:type="dxa"/></w:tcMar><w:vAlign w:val="${vAlign}"/></w:tcPr>${contentXml}</w:tc>`;
  }

  function wTr(cellsXml, minH = 0) {
    const hTag = minH ? `<w:trHeight w:val="${minH}" w:hRule="atLeast"/>` : '';
    return `<w:tr><w:trPr><w:cantSplit/>${hTag}</w:trPr>${cellsXml}</w:tr>`;
  }

  function wTbl(rowsXml, colWidths, borderColor = 'CBD5E1') {
    const total = colWidths.reduce((a, b) => a + b, 0);
    const grid = colWidths.map(w => `<w:gridCol w:w="${w}"/>`).join('');
    return `<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders>
      <w:top w:val="single" w:sz="6" w:space="0" w:color="${borderColor}"/>
      <w:left w:val="single" w:sz="6" w:space="0" w:color="${borderColor}"/>
      <w:bottom w:val="single" w:sz="6" w:space="0" w:color="${borderColor}"/>
      <w:right w:val="single" w:sz="6" w:space="0" w:color="${borderColor}"/>
      <w:insideH w:val="single" w:sz="4" w:space="0" w:color="${borderColor}"/>
      <w:insideV w:val="single" w:sz="4" w:space="0" w:color="${borderColor}"/>
    </w:tblBorders></w:tblPr><w:tblGrid>${grid}</w:tblGrid>${rowsXml}</w:tbl>`;
  }

  function wSecBar(title) {
    return `<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="2" w:color="111111"/></w:pBdr><w:spacing w:before="110" w:after="55"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="111111"/><w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr><w:t xml:space="preserve">${xmlEsc(String(title).toUpperCase())}</w:t></w:r></w:p>`;
  }

  async function downloadWord() {
    const d = lastPlanData || buildDataFromSelection();
    if (!d) return;
    if (typeof window.JSZip !== 'function') {
      alert('DOCX library is still loading. Please wait 2 seconds and try again.');
      return;
    }

    // A4 Landscape: 16838 x 11906 dxa, margins L/R 480 (8.5mm), T 400 (7mm), B 420 (7.4mm) => printable width 15878 dxa
    const factsCols = [3500, 2100, 6878, 3400];
    const factsXml = wTbl(
      wTr(
        wCell(wP('NAME OF THE TEACHER', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + wP(d.teacher || '—', { color: '111111', sz: 16, after: 0, line: 220 }), factsCols[0], { padY: 55, padX: 80 }) +
        wCell(wP('CLASS', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + wP(d.cls, { color: '111111', sz: 16, after: 0, line: 220 }), factsCols[1], { padY: 55, padX: 80 }) +
        wCell(wP('NAME OF CHAPTER', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + wP(d.chapter, { bold: true, color: '111111', sz: 19, after: 15, line: 230 }) + (d.book ? wP(`${d.book} · New NCERT`, { color: '333333', sz: 14, after: 0, line: 210 }) : ''), factsCols[2], { vMerge: 'restart', padY: 55, padX: 80 }) +
        wCell(wP('NO. OF PERIODS REQUIRED', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + wP(d.periods, { color: '111111', sz: 16, after: 0, line: 220 }), factsCols[3], { padY: 55, padX: 80 })
      ) +
      wTr(
        wCell(wP('DESIGNATION', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + wP(d.desig, { color: '111111', sz: 16, after: 0, line: 220 }), factsCols[0], { padY: 55, padX: 80 }) +
        wCell(wP('SUBJECT', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + wP(d.subj, { color: '111111', sz: 16, after: 0, line: 220 }), factsCols[1], { padY: 55, padX: 80 }) +
        wCell(wP('', { sz: 10, after: 0, line: 180 }), factsCols[2], { vMerge: 'continue', padY: 40, padX: 80 }) +
        wCell(wP('NO. OF STUDENTS', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + wP(d.students, { color: '111111', sz: 16, after: 0, line: 220 }), factsCols[3], { padY: 55, padX: 80 })
      ) +
      wTr(
        wCell(wP('SOURCE OF THE LP', { bold: true, color: '333333', sz: 13, after: 20, line: 210 }) + wP(d.src[0], { bold: true, color: '111111', sz: 16, after: 0, line: 220 }), factsCols[0] + factsCols[1], { gridSpan: 2, padY: 55, padX: 80 }) +
        wCell(wP('KEY CONCEPTS COVERED', { bold: true, color: '333333', sz: 13, after: 15, line: 210 }) + (d.conceptsList || []).map((c, i) => wP(`${i + 1}. ${c}`, { color: '111111', sz: 15, after: 15, line: 210 })).join(''), factsCols[2] + factsCols[3], { gridSpan: 2, padY: 55, padX: 80 })
      ),
      factsCols, '555555'
    );

    // Rebalanced 8 columns (sum = 15878 dxa). Resources + TLM gets 21% width (3334 dxa)!
    const mCols = [2223, 2064, 2382, 1429, 1429, 3334, 1270, 1747];
    const mHeaders = ['Concepts', 'Learning Outcomes (NCERT)', 'Pedagogical Strategies', 'Subject Integration', 'Assessment Format', 'Resources (Phys./Dig.)', '21st C. Skills / Values', 'Extension / Real Life'];
    const matrixRows =
      wTr(mHeaders.map((h, i) => wCell(wP(h, { bold: true, color: '111111', sz: 15, align: 'center', after: 0, line: 210 }), mCols[i], { fill: 'F2F2F2', padY: 60, padX: 55, vAlign: 'center' })).join('')) +
      d.rows.map((r, ri) => {
        return wTr(
          wCell(wP(`${ri + 1}. ${r.concept}`, { color: '111111', sz: 16, after: 0, line: 245 }), mCols[0], { padY: 115, padX: 75 }) +
          wCell(wP(r.lo, { color: '111111', sz: 16, after: 0, line: 245 }), mCols[1], { padY: 115, padX: 75 }) +
          wCell(wP(r.ped, { color: '111111', sz: 16, after: 0, line: 245 }), mCols[2], { padY: 115, padX: 75 }) +
          wCell(wP(r.intg, { color: '111111', sz: 16, after: 0, line: 245 }), mCols[3], { padY: 115, padX: 75 }) +
          wCell(wP(r.ass, { color: '111111', sz: 16, after: 0, line: 245 }), mCols[4], { padY: 115, padX: 75 }) +
          wCell(
            wP(r.res, { color: '111111', sz: 16, after: r.tlmNote ? 45 : 0, line: 245 }) +
            (r.tlmNote ? `<w:p><w:pPr><w:pBdr><w:top w:val="dashed" w:sz="4" w:space="2" w:color="666666"/></w:pBdr><w:spacing w:before="25" w:after="0" w:line="210" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="111111"/><w:sz w:val="14"/><w:szCs w:val="14"/></w:rPr><w:t xml:space="preserve">${xmlEsc(r.tlmNote)}</w:t></w:r></w:p>` : ''),
            mCols[5], { padY: 115, padX: 75 }
          ) +
          wCell(wP(r.sk, { color: '111111', sz: 16, after: 0, line: 245 }), mCols[6], { padY: 115, padX: 75 }) +
          wCell(wP(r.ext, { color: '111111', sz: 16, after: 0, line: 245 }), mCols[7], { padY: 115, padX: 75 }),
          1650
        );
      }).join('');

    const pracXml = (d.homework.length || d.cbq.length) ? (
      wSecBar('Homework & Competency-Based Questions') +
      wTbl(wTr(
        wCell(wP('HOMEWORK TASKS', { bold: true, color: '111111', sz: 14, after: 45, line: 220 }) + d.homework.map((h, i) => wP(`${i + 1}. ${h}`, { color: '111111', sz: 16, after: 55, line: 245 })).join(''), 7939, { padY: 110, padX: 110 }) +
        wCell(wP('COMPETENCY-BASED ASSESSMENT QUESTIONS', { bold: true, color: '111111', sz: 14, after: 45, line: 220 }) + d.cbq.map((q, i) => wP(`${i + 1}. ${q}`, { color: '111111', sz: 16, after: 55, line: 245 })).join(''), 7939, { padY: 110, padX: 110 }),
        1550
      ), [7939, 7939], '555555') + wP('', { after: 140, line: 160 })
    ) : '';

    const saItems = [
      ['1. Were all students engaged in all activities?', 'YES [ ]     NO [ ]'],
      ['2. Were the questions posed to test students\' understanding appropriate?', 'YES [ ]     NO [ ]'],
      ['3. Was I able to move through the various stages successfully?', 'YES [ ]     NO [ ]'],
      ['4. Was I able to keep time?', 'YES [ ]     NO [ ]'],
      ['5. How satisfactory has been the implementation of the plan?', 'YES [ ]     NO [ ]'],
      ['6. Do I need any modifications in the plan?', 'Partially satisfied [ ]    Satisfied [ ]    Unsatisfied [ ]']
    ];
    const saXml =
      wSecBar('Post Teaching Reflection') +
      wTbl(
        wTr(wCell(wP('Remedial Teaching — No. of periods required', { bold: true, color: '111111', sz: 16, after: 0, line: 220 }), 6034, { fill: 'F7F7F7', padY: 100, padX: 100, vAlign: 'center' }) + wCell(wP('', { after: 0 }), 9844, { padY: 100, padX: 100 }), 700) +
        wTr(wCell(wP('Concept/s requiring remedial classes', { bold: true, color: '111111', sz: 16, after: 0, line: 220 }), 6034, { fill: 'F7F7F7', padY: 100, padX: 100, vAlign: 'center' }) + wCell(wP('', { after: 0 }), 9844, { padY: 100, padX: 100 }), 950),
        [6034, 9844], '555555'
      ) + wP('', { after: 120, line: 160 }) +
      wTbl(
        wTr(wCell(wP('Self-Assessment by the Teacher', { bold: true, color: '111111', sz: 16, after: 0, line: 220 }), 9209, { fill: 'F2F2F2', padY: 95, padX: 110, vAlign: 'center' }) + wCell(wP('Response', { bold: true, color: '111111', sz: 16, after: 0, line: 220 }), 6669, { fill: 'F2F2F2', padY: 95, padX: 110, vAlign: 'center' }), 460) +
        saItems.map(r => wTr(wCell(wP(r[0], { color: '111111', sz: 16, after: 0, line: 220 }), 9209, { padY: 95, padX: 110, vAlign: 'center' }) + wCell(wP(r[1], { color: '111111', sz: 16, after: 0, line: 220 }), 6669, { padY: 95, padX: 110, vAlign: 'center' }), 460)).join(''),
        [9209, 6669], '555555'
      );

    const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p><w:pPr><w:jc w:val="center"/><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="4" w:color="111111"/></w:pBdr><w:spacing w:before="0" w:after="70" w:line="260" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="111111"/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr><w:t xml:space="preserve">${xmlEsc(String(d.org).toUpperCase())}</w:t></w:r></w:p>
    ${wP(`Fortnight / Period: ${d.date || '___________'}`, { bold: true, color: '111111', sz: 16, align: 'right', after: 45, line: 210 })}
    ${factsXml}
    ${wSecBar('Content')}
    ${wTbl(matrixRows, mCols, '555555')}
    <w:p><w:r><w:br w:type="page"/></w:r></w:p>
    ${pracXml}
    ${saXml}
    ${wP('', { after: 680, line: 200 })}
    <w:tbl><w:tblPr><w:tblW w:w="15878" w:type="dxa"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
      ${wTr(
        wCell(wP('___________________________', { color: '111111', sz: 16, after: 25 }) + wP('Signature of Teacher', { bold: true, color: '111111', sz: 17, after: 0 }), 7939, { padY: 0, padX: 0 }) +
        wCell(wP('___________________________', { color: '111111', sz: 16, align: 'right', after: 25 }) + wP('Signature of Principal', { bold: true, color: '111111', sz: 17, align: 'right', after: 0 }), 7939, { padY: 0, padX: 0 })
      )}
    </w:tbl>
    <w:p><w:pPr><w:jc w:val="center"/><w:pBdr><w:top w:val="single" w:sz="4" w:space="4" w:color="999999"/></w:pBdr><w:spacing w:before="220" w:after="0" w:line="200" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="444444"/><w:sz w:val="14"/><w:szCs w:val="14"/></w:rPr><w:t xml:space="preserve">AB GYANSETU · Lesson Plan prepared by ABHISHEK PRAJAPATI  |  ${xmlEsc(SITE_URL)}</w:t></w:r></w:p>
    <w:sectPr>
      <w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
      <w:pgMar w:top="400" w:right="480" w:bottom="420" w:left="480" w:header="200" w:footer="200"/>
    </w:sectPr>
  </w:body>
</w:document>`;

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

    const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    try {
      const zip = new window.JSZip();
      zip.file('[Content_Types].xml', contentTypes);
      zip.folder('_rels').file('.rels', rels);
      zip.folder('word').file('document.xml', docXml);
      const blob = await zip.generateAsync({
        type: 'blob',
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = `KVS_Lesson_Plan_${d.cls}_${d.subj}_${d.chapter}`.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 70);
      a.href = url;
      a.download = `${safeName}.docx`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 600);
    } catch (e) {
      alert('Could not generate DOCX file: ' + (e && e.message ? e.message : e));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!$('lessonPlanPage')) return;
    loadSavedMeta();
    loadChapters();
    $('lpClassSel')?.addEventListener('change', populateSubjectSelect);
    $('lpSubjectSel')?.addEventListener('change', populateChapterSelect);
    $('lpChapterSel')?.addEventListener('change', autoFillPeriods);
    $('lpGenerateBtn')?.addEventListener('click', generatePlan);
    $('lpPrintBtn')?.addEventListener('click', downloadPdf);
    $('lpPdfBtn')?.addEventListener('click', downloadPdf);
    $('lpWordBtn')?.addEventListener('click', downloadWord);
    const switchTcView = (mode) => {
      const isTlm = mode === 'tlm';
      if ($('lpPanel')) $('lpPanel').hidden = isTlm;
      if ($('tlmFolderPanel')) $('tlmFolderPanel').hidden = !isTlm;
      $('tcSwLp')?.classList.toggle('active', !isTlm);
      $('tcSwTlm')?.classList.toggle('active', isTlm);
      if (isTlm && typeof window.abRefreshTlmLibrary === 'function') window.abRefreshTlmLibrary();
    };
    $('tcSwLp')?.addEventListener('click', () => switchTcView('lp'));
    $('tcSwTlm')?.addEventListener('click', () => switchTcView('tlm'));
    $('openTlmFolderBtn')?.addEventListener('click', () => switchTcView('tlm'));
    $('backToLpBtn')?.addEventListener('click', () => switchTcView('lp'));
    $('lpDateFrom')?.addEventListener('change', () => {
      const f = $('lpDateFrom').value;
      if (f && $('lpDateTo')) {
        const dt = new Date(f + 'T00:00:00');
        if (!isNaN(dt.getTime())) {
          dt.setDate(dt.getDate() + 14);
          $('lpDateTo').value = dt.toISOString().slice(0, 10);
        }
      }
    });
    document.querySelectorAll('[data-page="lessonPlanPage"],[data-goto="lessonPlanPage"]').forEach(el => {
      el.addEventListener('click', () => loadChapters());
    });
  });
})();
