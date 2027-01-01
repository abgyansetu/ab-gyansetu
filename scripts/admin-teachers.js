/* AB GyanSetu — Admin Dashboard: Registered Teachers & Logins Viewer
 * Plugs cleanly into existing #adminDashboard.
 * Strictly visible ONLY when signed in as subhiupbbk@gmail.com.
 */
(function () {
  'use strict';
  var ADMIN_EMAIL = 'subhiupbbk@gmail.com';
  var PANEL_ID = 'ab-admin-teachers-panel';
  var loadedOnce = false;
  var allRows = [];

  function getClient() {
    try {
      if (typeof window.abGrammarClient === 'function') return window.abGrammarClient();
      if (window.abGrammarClient && window.abGrammarClient.auth) return window.abGrammarClient;
    } catch (_e) {}
    return null;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtIST(iso) {
    if (!iso) return 'Never';
    try {
      var d = new Date(iso);
      return d.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (_e) {
      return String(iso);
    }
  }

  function isTodayIST(iso) {
    if (!iso) return false;
    try {
      var fmt = { timeZone: 'Asia/Kolkata', day: '2-digit', month: '2-digit', year: 'numeric' };
      return new Date(iso).toLocaleDateString('en-IN', fmt) === new Date().toLocaleDateString('en-IN', fmt);
    } catch (_e) { return false; }
  }

  function injectStyles() {
    if (document.getElementById('ab-at-css')) return;
    var st = document.createElement('style');
    st.id = 'ab-at-css';
    st.textContent = ''
      + '#' + PANEL_ID + '{margin:18px 0;background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:16px;box-shadow:0 4px 14px rgba(11,37,69,.06);font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#0f172a}'
      + '.ab-at-hdr{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}'
      + '.ab-at-hdr h3{margin:0;font-size:16px;color:#0b2545}'
      + '.ab-at-btns{display:flex;gap:8px;flex-wrap:wrap}'
      + '.ab-at-btn{border:1px solid #cbd5e1;background:#f8fafc;color:#0b2545;padding:7px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer}'
      + '.ab-at-btn-navy{background:#0b2545;border-color:#0b2545;color:#fff}'
      + '.ab-at-kpis{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}'
      + '.ab-at-kpi{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;padding:8px 12px;min-width:110px}'
      + '.ab-at-kpi b{display:block;font-size:18px;color:#0b2545;line-height:1.1}'
      + '.ab-at-kpi span{font-size:11px;font-weight:600;color:#475569}'
      + '.ab-at-search{width:100%;max-width:340px;padding:8px 11px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;margin-bottom:12px}'
      + '.ab-at-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #e2e8f0;border-radius:10px}'
      + '.ab-at-tbl{width:100%;border-collapse:collapse;font-size:12.5px;min-width:640px}'
      + '.ab-at-tbl th{background:#0b2545;color:#fff;text-align:left;padding:9px 10px;font-weight:700;font-size:11.5px;white-space:nowrap}'
      + '.ab-at-tbl td{padding:9px 10px;border-top:1px solid #e2e8f0;vertical-align:top}'
      + '.ab-at-tbl tr:nth-child(even) td{background:#f8fafc}'
      + '.ab-at-pill{display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:700}'
      + '.ab-at-ok{background:#dcfce7;color:#166534}'
      + '.ab-at-wait{background:#fef3c7;color:#92400e}'
      + '.ab-at-msg{font-size:12.5px;color:#475569;padding:10px 0}';
    document.head.appendChild(st);
  }

  function renderRows(rows) {
    var tbody = document.getElementById('ab-at-tbody');
    if (!tbody) return;
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#64748b;padding:16px">No matching teachers found.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map(function (r) {
      var badge = r.email_verified
        ? '<span class="ab-at-pill ab-at-ok">Verified</span>'
        : '<span class="ab-at-pill ab-at-wait">Pending</span>';
      return '<tr>'
        + '<td><b>' + esc(r.full_name || '-') + '</b><div style="font-size:11px;color:#475569">' + esc(r.designation || 'PRT') + '</div></td>'
        + '<td>' + esc(r.school_name || '-') + '</td>'
        + '<td>' + esc(r.mobile || '-') + '</td>'
        + '<td>' + esc(r.email || '-') + '<div style="margin-top:3px">' + badge + '</div></td>'
        + '<td style="white-space:nowrap">' + esc(fmtIST(r.last_sign_in_at)) + '</td>'
        + '<td style="white-space:nowrap;color:#475569">' + esc(fmtIST(r.created_at)) + '</td>'
        + '</tr>';
    }).join('');
  }

  function exportCsv() {
    if (!allRows.length) return;
    var hdr = ['Name', 'Designation', 'School', 'Mobile', 'Email', 'Verified', 'Last Login (IST)', 'Registered On (IST)'];
    var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
    var lines = [hdr.map(q).join(',')];
    allRows.forEach(function (r) {
      lines.push([
        r.full_name || '',
        r.designation || '',
        r.school_name || '',
        r.mobile || '',
        r.email || '',
        r.email_verified ? 'Yes' : 'No',
        fmtIST(r.last_sign_in_at),
        fmtIST(r.created_at)
      ].map(q).join(','));
    });
    var blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'AB-GyanSetu-Teachers-Logins.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 600);
  }

  async function fetchTeachers() {
    var msg = document.getElementById('ab-at-msg');
    var client = getClient();
    if (!client) {
      if (msg) msg.textContent = 'Supabase client not ready.';
      return;
    }
    if (msg) msg.textContent = 'Loading teacher logins...';
    try {
      var res = await client.rpc('get_registered_teachers');
      if (res.error) {
        if (msg) msg.textContent = 'Could not load list: ' + (res.error.message || 'Check SQL setup.');
        return;
      }
      allRows = Array.isArray(res.data) ? res.data : [];
      var verified = allRows.filter(function (x) { return !!x.email_verified; }).length;
      var activeToday = allRows.filter(function (x) { return isTodayIST(x.last_sign_in_at); }).length;
      var elT = document.getElementById('ab-at-total');
      var elV = document.getElementById('ab-at-ver');
      var elA = document.getElementById('ab-at-today');
      if (elT) elT.textContent = String(allRows.length);
      if (elV) elV.textContent = String(verified);
      if (elA) elA.textContent = String(activeToday);
      if (msg) msg.textContent = '';
      applyFilter();
    } catch (e) {
      if (msg) msg.textContent = 'Error loading teachers list.';
    }
  }

  function applyFilter() {
    var inp = document.getElementById('ab-at-search');
    var term = (inp ? inp.value : '').trim().toLowerCase();
    if (!term) return renderRows(allRows);
    var filtered = allRows.filter(function (r) {
      return (r.full_name || '').toLowerCase().indexOf(term) !== -1
        || (r.email || '').toLowerCase().indexOf(term) !== -1
        || (r.school_name || '').toLowerCase().indexOf(term) !== -1
        || (r.mobile || '').toLowerCase().indexOf(term) !== -1;
    });
    renderRows(filtered);
  }

  function ensurePanel(dash) {
    injectStyles();
    if (document.getElementById(PANEL_ID)) return;
    var box = document.createElement('section');
    box.id = PANEL_ID;
    box.innerHTML = ''
      + '<div class="ab-at-hdr">'
      +   '<h3>Registered Teachers &amp; Paper Studio Logins</h3>'
      +   '<div class="ab-at-btns">'
      +     '<button type="button" class="ab-at-btn" id="ab-at-refresh">↻ Refresh</button>'
      +     '<button type="button" class="ab-at-btn ab-at-btn-navy" id="ab-at-csv">Export CSV</button>'
      +   '</div>'
      + '</div>'
      + '<div class="ab-at-kpis">'
      +   '<div class="ab-at-kpi"><b id="ab-at-total">-</b><span>Total Teachers</span></div>'
      +   '<div class="ab-at-kpi"><b id="ab-at-ver">-</b><span>Email Verified</span></div>'
      +   '<div class="ab-at-kpi"><b id="ab-at-today">-</b><span>Logged In Today</span></div>'
      + '</div>'
      + '<input type="search" class="ab-at-search" id="ab-at-search" placeholder="Search by name, school, mobile or email...">'
      + '<div class="ab-at-msg" id="ab-at-msg"></div>'
      + '<div class="ab-at-wrap">'
      +   '<table class="ab-at-tbl">'
      +     '<thead><tr><th>Teacher</th><th>School</th><th>Mobile</th><th>Email</th><th>Last Login (IST)</th><th>Registered (IST)</th></tr></thead>'
      +     '<tbody id="ab-at-tbody"></tbody>'
      +   '</table>'
      + '</div>';
    dash.insertBefore(box, dash.firstChild ? dash.firstChild.nextSibling : null);
    document.getElementById('ab-at-refresh').onclick = fetchTeachers;
    document.getElementById('ab-at-csv').onclick = exportCsv;
    document.getElementById('ab-at-search').oninput = applyFilter;
  }

  async function checkDashboard() {
    var dash = document.getElementById('adminDashboard');
    if (!dash || dash.hidden || dash.style.display === 'none') return;
    var client = getClient();
    if (!client || !client.auth) return;
    try {
      var uRes = await client.auth.getUser();
      var u = uRes && uRes.data && uRes.data.user;
      var email = (u && u.email ? u.email : '').toLowerCase();
      if (email !== ADMIN_EMAIL) return;
      ensurePanel(dash);
      if (!loadedOnce) {
        loadedOnce = true;
        fetchTeachers();
      }
    } catch (_e) {}
  }

  function startObserver() {
    var dash = document.getElementById('adminDashboard');
    if (!dash) return;
    var obs = new MutationObserver(function () { checkDashboard(); });
    obs.observe(dash, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
    checkDashboard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver);
  } else {
    startObserver();
  }
})();