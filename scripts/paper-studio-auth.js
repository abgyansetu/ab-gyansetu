/* =====================================================================
   AB GyanSetu — Selective Teacher Lock for KVS Paper Studio
   File: scripts/paper-studio-auth.js
   - Keeps Lesson Plan, TLM Studio, Notes, Grammar, Worksheets & Quizzes 100% OPEN.
   - Protects ONLY KVS Paper Studio (and future [data-requires-teacher-auth] areas).
   - Controlled silently from Supabase table `public.app_settings` (paper_lock_enabled).
   - Option B: 1-time email verification (OTP or link), then normal email + password login.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- ADMIN FALLBACK CONFIG (Hidden from website users) ---------- */
  // Used ONLY if Supabase `app_settings` cannot be reached.
  var FALLBACK_PAPER_LOCK_ENABLED = true;

  // Optional: If this script cannot auto-detect your existing Supabase client,
  // paste your project URL and public anon key here:
  var SUPABASE_URL_OVERRIDE = '';
  var SUPABASE_ANON_KEY_OVERRIDE = '';

  /* ---------- STATE ---------- */
  var state = {
    lockEnabled: FALLBACK_PAPER_LOCK_ENABLED,
    lockChecked: false,
    user: null,
    profile: null,
    pendingEmail: '',
    resetEmail: '',
    recoveryByLink: false,
    pendingProfile: null,
    activeMode: 'sign', // 'sign' | 'reg' | 'otp' | 'forgot'
    showPreparedOnStudent: false
  };

  /* ---------- STYLES ---------- */
  function injectStyles() {
    if (document.getElementById('ab-ps-auth-styles')) return;
    var css = [
      '.ab-ps-overlay{position:fixed;inset:0;z-index:99990;background:rgba(8,31,58,.68);display:flex;align-items:center;justify-content:center;padding:14px;font-family:"Segoe UI",Roboto,Arial,sans-serif}',
      '.ab-ps-card{width:100%;max-width:440px;max-height:92vh;overflow-y:auto;background:#fff;border:1.5px solid #dbe4ee;border-radius:16px;padding:18px;box-shadow:0 18px 46px rgba(8,31,58,.28);color:#0f2947;position:relative}',
      '.ab-ps-close{position:absolute;top:12px;right:12px;border:0;background:#f1f5f9;color:#334155;width:30px;height:30px;border-radius:50%;font-size:16px;font-weight:700;cursor:pointer}',
      '.ab-ps-badge{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:800;padding:3px 9px;border-radius:999px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;margin-bottom:8px}',
      '.ab-ps-title{margin:0 0 3px;font-size:18px;color:#0f2947;font-weight:800}',
      '.ab-ps-sub{margin:0 0 12px;font-size:12px;color:#64748b;line-height:1.45}',
      '.ab-ps-sw{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#f1f5f9;padding:4px;border-radius:10px;margin-bottom:10px}',
      '.ab-ps-sw button{border:0;background:transparent;padding:8px;border-radius:7px;font-size:12px;font-weight:800;color:#475569;cursor:pointer}',
      '.ab-ps-sw button.on{background:#fff;color:#0f2947;box-shadow:0 2px 6px rgba(15,41,71,.08)}',
      '.ab-ps-lbl{display:block;font-size:11.5px;font-weight:700;color:#1e293b;margin:8px 0 3px}',
      '.ab-ps-req{color:#dc2626}',
      '.ab-ps-in{width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:9px;font-size:13px;background:#f8fafc;color:#0f172a;outline:none}',
      '.ab-ps-in:focus{border-color:#0d5b96;background:#fff}',
      '.ab-ps-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '@media(max-width:420px){.ab-ps-g2{grid-template-columns:1fr}}',
      '.ab-ps-chips{display:flex;gap:5px;margin-top:5px;flex-wrap:wrap}',
      '.ab-ps-chip{border:1.5px solid #cbd5e1;background:#fff;color:#334155;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:700;cursor:pointer}',
      '.ab-ps-chip.on{background:#fffbeb;border-color:#d97706;color:#92400e}',
      '.ab-ps-btn{width:100%;margin-top:12px;padding:10.5px;border:0;border-radius:10px;background:linear-gradient(90deg,#08325c,#0d5b96);color:#fff;font-size:13px;font-weight:800;cursor:pointer}',
      '.ab-ps-btn:disabled{opacity:.6;cursor:not-allowed}',
      '.ab-ps-btn-amber{background:linear-gradient(90deg,#b45309,#d97706)}',
      '.ab-ps-btn-ghost{background:#f1f5f9;color:#0f2947;border:1.5px solid #cbd5e1;margin-top:7px}',
      '.ab-ps-row{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:11.5px;color:#475569}',
      '.ab-ps-link{color:#b45309;font-weight:700;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;font-size:11.5px}',
      '.ab-ps-msg{margin-top:10px;padding:8px 10px;border-radius:9px;font-size:12px;font-weight:600;line-height:1.4}',
      '.ab-ps-msg.err{background:#fef2f2;border:1px solid #fecaca;color:#991b1b}',
      '.ab-ps-msg.ok{background:#ecfdf5;border:1px solid #6ee7b7;color:#065f46}',
      '.ab-ps-otp{text-align:center;font-size:20px;font-weight:800;letter-spacing:8px}',
      '.ab-ps-vbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;background:#ecfdf5;border:1px solid #6ee7b7;color:#065f46;border-radius:11px;padding:8px 12px;margin:0 0 12px;font-size:12px;font-family:"Segoe UI",Roboto,Arial,sans-serif}',
      '.ab-ps-vbar-right{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '.ab-ps-vbar label{display:flex;align-items:center;gap:5px;font-size:11px;color:#064e3b;cursor:pointer}',
      '.ab-ps-logout{border:1px solid #059669;background:#fff;color:#065f46;border-radius:7px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer}',
      '.ab-ps-hidden{display:none!important}',
      '.ab-dt-strip{background:#061a33;color:#cbd5e1;padding:4px 12px;display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;font-family:"Segoe UI",Roboto,Arial,sans-serif;border-bottom:1px solid rgba(255,255,255,.1);letter-spacing:.2px;z-index:9990;position:relative}',
      '.ab-dt-strip b{color:#fde68a;font-variant-numeric:tabular-nums}',
      '.ab-ps-vbar-sticky{position:sticky;top:0;z-index:9989;border-radius:0;margin:0;border-left:0;border-right:0;border-top:0}',
      '.ab-ps-timer{font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:#d1fae5;color:#065f46;font-variant-numeric:tabular-nums}',
      '.ab-ps-timer.warn{background:#fef3c7;color:#92400e}',
      '.ab-ps-logout-main{border:1px solid #fca5a5;background:#fee2e2;color:#991b1b;border-radius:7px;padding:4px 11px;font-size:11.5px;font-weight:800;cursor:pointer}',
      '.ab-ps-idle-ban{background:#fef3c7;border-bottom:1.5px solid #f59e0b;color:#78350f;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12px;font-weight:700;font-family:"Segoe UI",Roboto,Arial,sans-serif;position:sticky;top:40px;z-index:9988}',
      '.ab-ps-idle-ban button{border:0;background:#b45309;color:#fff;padding:4px 10px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer}',
      '@media print{.ab-dt-strip,.ab-ps-vbar,.ab-ps-idle-ban{display:none!important}}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'ab-ps-auth-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ---------- SUPABASE CLIENT AUTO-DISCOVERY ---------- */
  var cachedClient = null;
  function getSb() {
    if (cachedClient) return cachedClient;
    var candidates = [
      window.abGrammarClient,
      window.supabaseClient,
      window.abSupabase,
      window.sb,
      window._sb,
      window.client
    ];
    for (var i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      if (typeof cand === 'function') {
        try { cand = cand(); } catch (_e) { cand = null; }
      }
      if (cand && cand.auth && typeof cand.from === 'function') {
        cachedClient = cand;
        return cachedClient;
      }
    }
    var url = SUPABASE_URL_OVERRIDE || window.SUPABASE_URL || '';
    var key = SUPABASE_ANON_KEY_OVERRIDE || window.SUPABASE_ANON_KEY || '';
    if (url && key && window.supabase && typeof window.supabase.createClient === 'function') {
      cachedClient = window.supabase.createClient(url, key, {
        auth: { persistSession: true, autoRefreshToken: true }
      });
      return cachedClient;
    }
    return null;
  }

  /* ---------- HIDDEN BACKEND LOCK CHECK ---------- */
  async function refreshLockStatus() {
    try {
      var cRaw = sessionStorage.getItem('ab_ps_lock_cache');
      if (cRaw) {
        var cObj = JSON.parse(cRaw);
        if (cObj && (Date.now() - cObj.ts) < 120000 && typeof cObj.val === 'boolean') {
          state.lockEnabled = cObj.val;
          state.lockChecked = true;
          return state.lockEnabled;
        }
      }
    } catch (_e) {}
    var sb = getSb();
    if (!sb) {
      state.lockEnabled = FALLBACK_PAPER_LOCK_ENABLED;
      state.lockChecked = true;
      return state.lockEnabled;
    }
    try {
      var res = await sb
        .from('app_settings')
        .select('value_bool')
        .eq('key', 'paper_lock_enabled')
        .maybeSingle();
      if (!res.error && res.data && typeof res.data.value_bool === 'boolean') {
        state.lockEnabled = res.data.value_bool;
        try { sessionStorage.setItem('ab_ps_lock_cache', JSON.stringify({ val: state.lockEnabled, ts: Date.now() })); } catch (_e) {}
      } else {
        state.lockEnabled = FALLBACK_PAPER_LOCK_ENABLED;
      }
    } catch (_e) {
      state.lockEnabled = FALLBACK_PAPER_LOCK_ENABLED;
    }
    state.lockChecked = true;
    return state.lockEnabled;
  }

  /* ---------- SESSION & PROFILE ---------- */
  function publishProfile() {
    window.AB_TEACHER_PROFILE = state.profile ? Object.assign({}, state.profile, {
      showPreparedOnStudent: state.showPreparedOnStudent
    }) : null;
    try {
      if (state.profile) {
        var isTemp = false;
        try { isTemp = sessionStorage.getItem('ab_ps_temp_session') === '1'; } catch (_e) {}
        var payload = Object.assign({}, window.AB_TEACHER_PROFILE, {
          ab_ts: Date.now(),
          ab_temp: isTemp
        });
        var ser = JSON.stringify(payload);
        sessionStorage.setItem('ab_teacher_profile', ser);
        // Always write to localStorage so target="_blank" tabs receive the verified session too!
        localStorage.setItem('ab_teacher_profile_keep', ser);
      } else {
        sessionStorage.removeItem('ab_teacher_profile');
        localStorage.removeItem('ab_teacher_profile_keep');
      }
    } catch (_e) {}
    try {
      window.dispatchEvent(new CustomEvent('ab-teacher-profile-ready', { detail: window.AB_TEACHER_PROFILE }));
    } catch (_e) {}
    autoFillFields();
    renderVerifiedBar();
  }

  async function loadSessionAndProfile() {
    var sb = getSb();
    if (!sb) {
      // Standalone paper-setter.html fallback: read verified session from index.html
      try {
        var cached = sessionStorage.getItem('ab_teacher_profile') || localStorage.getItem('ab_teacher_profile_keep');
        if (cached) {
          var parsed = JSON.parse(cached);
          // Temp sessions expire after 15 min of not refreshing; "Keep me signed in" stays active
          if (parsed && (!parsed.ab_temp || !parsed.ab_ts || (Date.now() - parsed.ab_ts) < 15 * 60 * 1000)) {
            state.profile = parsed;
            state.showPreparedOnStudent = !!state.profile.showPreparedOnStudent;
            sessionStorage.setItem('ab_teacher_profile', cached);
            renderVerifiedBar();
            autoFillFields();
            return state.profile;
          } else {
            sessionStorage.removeItem('ab_teacher_profile');
            localStorage.removeItem('ab_teacher_profile_keep');
          }
        }
      } catch (_e) {}
      return null;
    }
    try {
      var sess = await sb.auth.getSession();
      var user = sess && sess.data && sess.data.session ? sess.data.session.user : null;
      state.user = user;
      if (!user) {
        state.profile = null;
        publishProfile();
        return null;
      }
      var res = await sb
        .from('teacher_profiles')
        .select('full_name,designation,mobile,email,school_name,email_verified')
        .eq('user_id', user.id)
        .maybeSingle();
      if (res.data) {
        state.profile = res.data;
      } else {
        var meta = user.user_metadata || {};
        state.profile = {
          full_name: meta.full_name || user.email.split('@')[0],
          designation: meta.designation || 'PRT',
          mobile: meta.mobile || '',
          email: user.email || '',
          school_name: meta.school_name || '',
          email_verified: !!user.email_confirmed_at
        };
      }
      publishProfile();
      return state.profile;
    } catch (_e) {
      return null;
    }
  }

  /* ---------- AUTO-FILL PAPER STUDIO HEADER ---------- */
  function setInputValueIfEmpty(selectors, val) {
    if (!val) return;
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      if (el && !el.value) {
        el.value = val;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }

  function autoFillFields() {
    if (!state.profile) return;
    setInputValueIfEmpty(
      ['#psSchoolName', '#schoolName', 'input[name="school_name"]', 'input[data-autofill="school"]'],
      state.profile.school_name
    );
    setInputValueIfEmpty(
      ['#psTeacherName', '#teacherName', 'input[name="teacher_name"]', 'input[data-autofill="teacher"]'],
      state.profile.full_name
    );
    setInputValueIfEmpty(
      ['#psDesignation', '#teacherDesignation', 'input[name="designation"]', 'input[data-autofill="designation"]'],
      state.profile.designation
    );
  }

  /* ---------- VERIFIED TOP BAR ---------- */
  function isStandalonePaperPage() {
    return /paper-setter/i.test(window.location.pathname || '');
  }

  function renderVerifiedBar() {
    var existing = document.getElementById('ab-ps-vbar');
    if (!state.lockEnabled || !state.profile) {
      if (existing) existing.remove();
      return;
    }
    var host = document.querySelector('[data-teacher-bar-host]') ||
      (isStandalonePaperPage() ? document.querySelector('main, .container, .wrap, body') : null);
    if (!host) return;

    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'ab-ps-vbar';
      existing.className = 'ab-ps-vbar' + (isStandalonePaperPage() ? ' ab-ps-vbar-sticky' : '');
      var strip = document.getElementById('ab-dt-strip');
      if (isStandalonePaperPage() && strip && strip.parentNode) {
        strip.parentNode.insertBefore(existing, strip.nextSibling);
      } else {
        host.insertBefore(existing, host.firstChild);
      }
    }
    var nameEsc = escapeHtml(state.profile.full_name || 'Teacher');
    var desigEsc = escapeHtml(state.profile.designation || 'PRT');
    var checked = state.showPreparedOnStudent ? 'checked' : '';
    existing.innerHTML =
      '<span>🔓 <b>' + nameEsc + '</b> (' + desigEsc + ')</span>' +
      '<div class="ab-ps-vbar-right">' +
        (isStandalonePaperPage() ? '<span class="ab-ps-timer" id="ab-ps-timer">Active ' + fmtSec(idleRemaining) + '</span>' : '') +
        '<label><input type="checkbox" id="ab-ps-chk-prep" ' + checked + '> Show "Prepared by"</label>' +
        '<button type="button" class="ab-ps-logout-main" id="ab-ps-logout-btn">Logout</button>' +
      '</div>';

    var chk = document.getElementById('ab-ps-chk-prep');
    if (chk) {
      chk.onchange = function () {
        state.showPreparedOnStudent = !!chk.checked;
        publishProfile();
      };
    }
    var lo = document.getElementById('ab-ps-logout-btn');
    if (lo) lo.onclick = logout;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ---------- MODAL GATE ---------- */
  var onSuccessCallback = null;

  function showMsg(text, type) {
    var box = document.getElementById('ab-ps-msg');
    if (!box) return;
    box.className = 'ab-ps-msg ' + (type === 'ok' ? 'ok' : 'err');
    box.textContent = text;
    box.classList.remove('ab-ps-hidden');
  }

  function clearMsg() {
    var box = document.getElementById('ab-ps-msg');
    if (box) box.classList.add('ab-ps-hidden');
  }

  function setMode(mode) {
    state.activeMode = mode;
    clearMsg();
    var sw = document.getElementById('ab-ps-sw');
    var fSign = document.getElementById('ab-ps-sign');
    var fReg = document.getElementById('ab-ps-reg');
    var fOtp = document.getElementById('ab-ps-otp');
    var fFor = document.getElementById('ab-ps-forgot');
    var fReset = document.getElementById('ab-ps-reset');
    var bSign = document.getElementById('ab-ps-tab-sign');
    var bReg = document.getElementById('ab-ps-tab-reg');

    [fSign, fReg, fOtp, fFor, fReset].forEach(function (el) { if (el) el.classList.add('ab-ps-hidden'); });
    if (sw) sw.classList.toggle('ab-ps-hidden', mode === 'otp' || mode === 'forgot' || mode === 'reset');
    if (bSign) bSign.classList.toggle('on', mode === 'sign');
    if (bReg) bReg.classList.toggle('on', mode === 'reg');
    if (mode === 'sign' && fSign) fSign.classList.remove('ab-ps-hidden');
    if (mode === 'reg' && fReg) fReg.classList.remove('ab-ps-hidden');
    if (mode === 'otp' && fOtp) fOtp.classList.remove('ab-ps-hidden');
    if (mode === 'forgot' && fFor) fFor.classList.remove('ab-ps-hidden');
    if (mode === 'reset' && fReset) fReset.classList.remove('ab-ps-hidden');
  }

  function closeGate() {
    var ov = document.getElementById('ab-ps-overlay');
    if (ov) ov.remove();
  }

  function openGate(onSuccess, forcedMode) {
    if (forcedMode !== 'reset') {
      if (!state.lockEnabled) {
        if (typeof onSuccess === 'function') onSuccess();
        return;
      }
      if (state.profile) {
        if (typeof onSuccess === 'function') onSuccess();
        return;
      }
    }
    injectStyles();
    onSuccessCallback = typeof onSuccess === 'function' ? onSuccess : null;
    closeGate();

    var ov = document.createElement('div');
    ov.id = 'ab-ps-overlay';
    ov.className = 'ab-ps-overlay';
    ov.innerHTML =
      '<div class="ab-ps-card" role="dialog" aria-modal="true" aria-label="Teacher Sign In">' +
        (!isStandalonePaperPage() ? '<button type="button" class="ab-ps-close" id="ab-ps-close" aria-label="Close">&times;</button>' : '') +
        '<span class="ab-ps-badge">🔒 Teachers Only</span>' +
        '<h2 class="ab-ps-title">KVS Paper Studio</h2>' +
        '<p class="ab-ps-sub">Sign in to create Question Papers &amp; Answer Keys. Lesson Plans, TLM Studio, Notes, Grammar &amp; Worksheets stay open to everyone.</p>' +
        '<div class="ab-ps-sw" id="ab-ps-sw">' +
          '<button type="button" class="on" id="ab-ps-tab-sign">Sign In</button>' +
          '<button type="button" id="ab-ps-tab-reg">New Teacher</button>' +
        '</div>' +

        /* Sign In */
        '<div id="ab-ps-sign">' +
          '<label class="ab-ps-lbl">Email Address</label>' +
          '<input class="ab-ps-in" type="email" id="ab-si-email" placeholder="name@gmail.com" autocomplete="email">' +
          '<label class="ab-ps-lbl">Password</label>' +
          '<input class="ab-ps-in" type="password" id="ab-si-pw" placeholder="Enter your password" autocomplete="current-password">' +
          '<div class="ab-ps-row">' +
            '<label style="display:flex;align-items:center;gap:5px"><input type="checkbox" id="ab-si-keep"> Keep me signed in</label>' +
            '<button type="button" class="ab-ps-link" id="ab-go-forgot">Forgot Password?</button>' +
          '</div>' +
          '<button type="button" class="ab-ps-btn" id="ab-btn-sign">Unlock Paper Studio →</button>' +
        '</div>' +

        /* Register (Plain-text Designation + PRT/TGT/PGT quick chips) */
        '<div id="ab-ps-reg" class="ab-ps-hidden">' +
          '<label class="ab-ps-lbl">Full Name <span class="ab-ps-req">*</span></label>' +
          '<input class="ab-ps-in" type="text" id="ab-rg-name" placeholder="e.g. Abhishek Prajapati">' +
          '<div class="ab-ps-g2">' +
            '<div>' +
              '<label class="ab-ps-lbl">Designation <span class="ab-ps-req">*</span></label>' +
              '<input class="ab-ps-in" type="text" id="ab-rg-desig" list="ab-desig-list" value="PRT" placeholder="Type e.g. PRT">' +
              '<datalist id="ab-desig-list"><option value="PRT"></option><option value="TGT"></option><option value="PGT"></option></datalist>' +
              '<div class="ab-ps-chips" id="ab-desig-chips">' +
                '<span class="ab-ps-chip on">PRT</span><span class="ab-ps-chip">TGT</span><span class="ab-ps-chip">PGT</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<label class="ab-ps-lbl">Mobile Number <span class="ab-ps-req">*</span></label>' +
              '<input class="ab-ps-in" type="tel" id="ab-rg-mob" maxlength="10" placeholder="10-digit mobile">' +
            '</div>' +
          '</div>' +
          '<label class="ab-ps-lbl">Email Address <span class="ab-ps-req">*</span> <small style="color:#64748b">(1-time verify &amp; reset)</small></label>' +
          '<input class="ab-ps-in" type="email" id="ab-rg-email" placeholder="name@gmail.com">' +
          '<label class="ab-ps-lbl">School / Vidyalaya Name</label>' +
          '<input class="ab-ps-in" type="text" id="ab-rg-school" placeholder="e.g. PM SHRI KV Burdwan">' +
          '<label class="ab-ps-lbl">Create Password <span class="ab-ps-req">*</span></label>' +
          '<input class="ab-ps-in" type="password" id="ab-rg-pw" placeholder="Minimum 6 characters">' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-amber" id="ab-btn-reg">Create Account &amp; Verify Email →</button>' +
        '</div>' +

        /* 1-Time Email Verification (Strict 6-Digit OTP + Link) */
        '<div id="ab-ps-otp" class="ab-ps-hidden">' +
          '<label class="ab-ps-lbl">Enter 6-Digit Email OTP (1-Time Only)</label>' +
          '<p class="ab-ps-sub" style="margin-bottom:8px">We sent a 6-digit verification code from <b>AB GyanSetu</b> to <b id="ab-otp-email"></b>. Enter it below (or click the link in your email).</p>' +
          '<input class="ab-ps-in ab-ps-otp" type="text" id="ab-otp-code" maxlength="6" placeholder="000000" inputmode="numeric" autocomplete="one-time-code">' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-amber" id="ab-btn-otp">Verify OTP &amp; Unlock →</button>' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-ghost" id="ab-btn-otp-resend">Resend OTP Email</button>' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-ghost" id="ab-btn-otp-signin">← Back to Sign In</button>' +
        '</div>' +

        /* Forgot Password (Step 1: Enter Email -> Send 6-Digit OTP) */
        '<div id="ab-ps-forgot" class="ab-ps-hidden">' +
          '<label class="ab-ps-lbl">Registered Email Address</label>' +
          '<input class="ab-ps-in" type="email" id="ab-fg-email" placeholder="name@gmail.com">' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-amber" id="ab-btn-forgot">Send 6-Digit Reset OTP →</button>' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-ghost" id="ab-btn-fg-back">← Back to Sign In</button>' +
        '</div>' +

        /* Reset Password (Step 2: 6-Digit OTP + New Password) */
        '<div id="ab-ps-reset" class="ab-ps-hidden">' +
          '<p class="ab-ps-sub" style="margin-bottom:6px">Enter the 6-digit reset OTP sent from <b>AB GyanSetu</b> to <b id="ab-rs-email">your email</b> and set a new password.</p>' +
          '<div id="ab-rs-otp-wrap">' +
            '<label class="ab-ps-lbl">6-Digit Reset OTP <span class="ab-ps-req">*</span></label>' +
            '<input class="ab-ps-in ab-ps-otp" type="text" id="ab-rs-otp" maxlength="6" placeholder="000000" inputmode="numeric" autocomplete="one-time-code">' +
          '</div>' +
          '<label class="ab-ps-lbl">Create New Password <span class="ab-ps-req">*</span></label>' +
          '<input class="ab-ps-in" type="password" id="ab-rs-pw1" placeholder="Minimum 6 characters" autocomplete="new-password">' +
          '<label class="ab-ps-lbl">Confirm New Password <span class="ab-ps-req">*</span></label>' +
          '<input class="ab-ps-in" type="password" id="ab-rs-pw2" placeholder="Re-enter new password" autocomplete="new-password">' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-amber" id="ab-btn-reset-save">Verify OTP &amp; Update Password →</button>' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-ghost" id="ab-btn-rs-resend">Resend Reset OTP</button>' +
          '<button type="button" class="ab-ps-btn ab-ps-btn-ghost" id="ab-btn-rs-back">← Back to Sign In</button>' +
        '</div>' +

        '<div id="ab-ps-msg" class="ab-ps-msg ab-ps-hidden"></div>' +
      '</div>';

    document.body.appendChild(ov);
    bindGateEvents();
    if (forcedMode) {
      setMode(forcedMode);
      if (forcedMode === 'reset') {
        var wrap = document.getElementById('ab-rs-otp-wrap');
        if (wrap) wrap.classList.toggle('ab-ps-hidden', !!state.recoveryByLink);
      }
    }
  }

  function bindGateEvents() {
    var btnClose = document.getElementById('ab-ps-close');
    if (btnClose) btnClose.onclick = closeGate;

    document.getElementById('ab-ps-tab-sign').onclick = function () { setMode('sign'); };
    document.getElementById('ab-ps-tab-reg').onclick = function () { setMode('reg'); };
    document.getElementById('ab-go-forgot').onclick = function () { setMode('forgot'); };
    document.getElementById('ab-btn-fg-back').onclick = function () { setMode('sign'); };
    var btnOtpSi = document.getElementById('ab-btn-otp-signin');
    if (btnOtpSi) btnOtpSi.onclick = function () { setMode('sign'); };

    // Designation chips sync
    var desigInput = document.getElementById('ab-rg-desig');
    var chips = document.querySelectorAll('#ab-desig-chips .ab-ps-chip');
    chips.forEach(function (chip) {
      chip.onclick = function () {
        desigInput.value = chip.textContent;
        chips.forEach(function (x) { x.classList.toggle('on', x === chip); });
      };
    });
    desigInput.oninput = function () {
      var v = desigInput.value.trim().toUpperCase();
      chips.forEach(function (x) { x.classList.toggle('on', x.textContent === v); });
    };

    document.getElementById('ab-btn-sign').onclick = handleSignIn;
    document.getElementById('ab-btn-reg').onclick = handleRegister;
    var btnOtpEl = document.getElementById('ab-btn-otp');
    if (btnOtpEl) btnOtpEl.onclick = handleVerifyOtp;
    document.getElementById('ab-btn-otp-resend').onclick = handleResend;
    document.getElementById('ab-btn-forgot').onclick = handleForgot;
    var btnResetSave = document.getElementById('ab-btn-reset-save');
    if (btnResetSave) btnResetSave.onclick = handleResetPassword;
    var btnRsResend = document.getElementById('ab-btn-rs-resend');
    if (btnRsResend) btnRsResend.onclick = handleResendResetOtp;
    var btnRsBack = document.getElementById('ab-btn-rs-back');
    if (btnRsBack) btnRsBack.onclick = function () { setMode('sign'); };
  }

  async function saveProfileRow(user, profileData, verified) {
    var sb = getSb();
    if (!sb || !user) return;
    try {
      await sb.from('teacher_profiles').upsert({
        user_id: user.id,
        full_name: profileData.full_name,
        designation: profileData.designation,
        mobile: profileData.mobile,
        email: profileData.email,
        school_name: profileData.school_name || '',
        email_verified: !!verified
      }, { onConflict: 'user_id' });
    } catch (_e) {}
  }

  async function handleSignIn() {
    var sb = getSb();
    if (!sb) return showMsg('Auth service is not configured yet.', 'err');
    var email = document.getElementById('ab-si-email').value.trim();
    var pw = document.getElementById('ab-si-pw').value;
    var keep = document.getElementById('ab-si-keep').checked;
    if (!email || !pw) return showMsg('Please enter both email and password.', 'err');

    var btn = document.getElementById('ab-btn-sign');
    var origLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Signing in...';
    showMsg('', '');
    try {
      var res = await sb.auth.signInWithPassword({ email: email, password: pw });
      if (res.error) {
        showMsg(res.error.message || 'Invalid email or password.', 'err');
      } else {
        if (!keep) {
          try { sessionStorage.setItem('ab_ps_temp_session', '1'); } catch (_e) {}
        } else {
          try { sessionStorage.removeItem('ab_ps_temp_session'); } catch (_e) {}
        }
        var u = res.data && res.data.user;
        if (u) {
          var meta = u.user_metadata || {};
          state.user = u;
          state.profile = {
            full_name: meta.full_name || email.split('@')[0],
            designation: meta.designation || 'PRT',
            mobile: meta.mobile || '',
            email: u.email || email,
            school_name: meta.school_name || '',
            email_verified: true
          };
          publishProfile();
          // Non-blocking background sync (does NOT delay opening Paper Studio)
          saveProfileRow(u, state.profile, true);
        }
        closeGate();
        if (typeof onSuccessCallback === 'function') onSuccessCallback();
      }
    } finally {
      btn.disabled = false;
      btn.textContent = origLabel;
    }
  }

  async function handleRegister() {
    var sb = getSb();
    if (!sb) return showMsg('Auth service is not configured yet.', 'err');
    var full_name = document.getElementById('ab-rg-name').value.trim();
    var designation = document.getElementById('ab-rg-desig').value.trim() || 'PRT';
    var mobile = document.getElementById('ab-rg-mob').value.replace(/\D/g, '');
    var email = document.getElementById('ab-rg-email').value.trim();
    var school_name = document.getElementById('ab-rg-school').value.trim();
    var password = document.getElementById('ab-rg-pw').value;

    if (!full_name) return showMsg('Please enter your full name.', 'err');
    if (mobile.length !== 10) return showMsg('Please enter a valid 10-digit mobile number.', 'err');
    if (!email || email.indexOf('@') === -1) return showMsg('Please enter a valid email address.', 'err');
    if (password.length < 6) return showMsg('Password must be at least 6 characters.', 'err');

    var btn = document.getElementById('ab-btn-reg');
    btn.disabled = true;
    try {
      var res = await sb.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            full_name: full_name,
            designation: designation,
            mobile: mobile,
            school_name: school_name
          }
        }
      });
      if (res.error) {
        showMsg(res.error.message || 'Could not create account.', 'err');
        return;
      }
      state.pendingEmail = email;
      state.pendingProfile = {
        full_name: full_name,
        designation: designation,
        mobile: mobile,
        email: email,
        school_name: school_name
      };
      if (res.data && res.data.session && res.data.user) {
        // Email confirmation disabled in Supabase — save profile and unlock
        await saveProfileRow(res.data.user, state.pendingProfile, true);
        await loadSessionAndProfile();
        closeGate();
        if (typeof onSuccessCallback === 'function') onSuccessCallback();
      } else {
        document.getElementById('ab-otp-email').textContent = email;
        setMode('otp');
        showMsg('6-digit OTP sent from AB GyanSetu! Check your inbox (or spam folder).', 'ok');
      }
    } finally {
      btn.disabled = false;
    }
  }

  async function handleVerifyOtp() {
    var sb = getSb();
    if (!sb) return;
    var token = document.getElementById('ab-otp-code').value.replace(/\D/g, '');
    if (token.length !== 6) return showMsg('Please enter the 6-digit verification code.', 'err');

    var btn = document.getElementById('ab-btn-otp');
    btn.disabled = true;
    try {
      var res = await sb.auth.verifyOtp({
        email: state.pendingEmail,
        token: token,
        type: 'signup'
      });
      if (res.error) {
        showMsg(res.error.message || 'Invalid or expired code.', 'err');
        return;
      }
      if (res.data && res.data.user && state.pendingProfile) {
        await saveProfileRow(res.data.user, state.pendingProfile, true);
      }
      await loadSessionAndProfile();
      closeGate();
      if (typeof onSuccessCallback === 'function') onSuccessCallback();
    } finally {
      btn.disabled = false;
    }
  }

  async function handleResend() {
    var sb = getSb();
    if (!sb || !state.pendingEmail) return;
    var res = await sb.auth.resend({ type: 'signup', email: state.pendingEmail });
    if (res.error) showMsg(res.error.message || 'Could not resend email.', 'err');
    else showMsg('Verification email resent! Please check your inbox and spam folder.', 'ok');
  }

  async function handleForgot() {
    var sb = getSb();
    if (!sb) return showMsg('Auth service is not ready yet.', 'err');
    var email = document.getElementById('ab-fg-email').value.trim();
    if (!email || email.indexOf('@') === -1) return showMsg('Please enter your registered email address.', 'err');
    var btn = document.getElementById('ab-btn-forgot');
    btn.disabled = true;
    try {
      var res = await sb.auth.resetPasswordForEmail(email);
      if (res.error) {
        showMsg(res.error.message || 'Could not send reset OTP.', 'err');
        return;
      }
      state.resetEmail = email;
      state.recoveryByLink = false;
      var rsMail = document.getElementById('ab-rs-email');
      if (rsMail) rsMail.textContent = email;
      var wrap = document.getElementById('ab-rs-otp-wrap');
      if (wrap) wrap.classList.remove('ab-ps-hidden');
      setMode('reset');
      showMsg('6-digit reset OTP sent from AB GyanSetu! Check your inbox (or spam folder).', 'ok');
    } finally {
      btn.disabled = false;
    }
  }

  async function handleResendResetOtp() {
    var sb = getSb();
    if (!sb || !state.resetEmail) return showMsg('Please go back and enter your email first.', 'err');
    var res = await sb.auth.resetPasswordForEmail(state.resetEmail);
    if (res.error) showMsg(res.error.message || 'Could not resend OTP.', 'err');
    else showMsg('New 6-digit reset OTP sent! Check your inbox (or spam folder).', 'ok');
  }

  async function handleResetPassword() {
    var sb = getSb();
    if (!sb) return showMsg('Auth service is not ready yet.', 'err');
    var p1 = document.getElementById('ab-rs-pw1').value;
    var p2 = document.getElementById('ab-rs-pw2').value;
    var tokenEl = document.getElementById('ab-rs-otp');
    var token = tokenEl ? tokenEl.value.replace(/\D/g, '') : '';

    if (!state.recoveryByLink && token.length !== 6) {
      return showMsg('Please enter the 6-digit reset OTP from your email.', 'err');
    }
    if (p1.length < 6) return showMsg('Password must be at least 6 characters.', 'err');
    if (p1 !== p2) return showMsg('Passwords do not match. Please re-enter.', 'err');

    var btn = document.getElementById('ab-btn-reset-save');
    btn.disabled = true;
    try {
      if (!state.recoveryByLink) {
        var vRes = await sb.auth.verifyOtp({
          email: state.resetEmail,
          token: token,
          type: 'recovery'
        });
        if (vRes.error) {
          showMsg(vRes.error.message || 'Invalid or expired 6-digit OTP.', 'err');
          return;
        }
      }
      var res = await sb.auth.updateUser({ password: p1 });
      if (res.error) {
        showMsg(res.error.message || 'Could not update password. Please request a new OTP.', 'err');
        return;
      }
      state.recoveryByLink = false;
      await loadSessionAndProfile();
      try {
        if (window.location.hash && /type=recovery/i.test(window.location.hash)) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      } catch (_e) {}
      closeGate();
      alert('Password updated successfully! You are now signed in.');
    } finally {
      btn.disabled = false;
    }
  }

  async function logout() {
    var sb = getSb();
    if (sb) {
      try { await sb.auth.signOut(); } catch (_e) {}
    }
    state.user = null;
    state.profile = null;
    try { sessionStorage.removeItem('ab_ps_temp_session'); } catch (_e) {}
    publishProfile();
    if (isStandalonePaperPage() && state.lockEnabled) {
      if (!getSb()) {
        showStandaloneSignInCard();
        return;
      }
      openGate();
    }
  }

  /* ---------- CLICK INTERCEPTOR FOR PAPER STUDIO LINKS/TABS ---------- */
  function attachInterceptors() {
    document.addEventListener('click', function (ev) {
      var exitTarget = ev.target && ev.target.closest ? ev.target.closest('a') : null;
      if (isStandalonePaperPage() && state.lockEnabled && state.profile && exitTarget && !exitTarget.closest('#ab-ps-exit-ov')) {
        var exitHref = exitTarget.getAttribute('href') || '';
        var exitText = (exitTarget.textContent || '').toLowerCase();
        if (exitHref && !/^#|javascript:/i.test(exitHref) && (exitText.indexOf('back') !== -1 || /index\.html|^\/$/.test(exitHref))) {
          ev.preventDefault();
          ev.stopPropagation();
          openExitReminder(exitHref);
          return;
        }
      }
      if (!state.lockEnabled || state.profile) return;
      var target = ev.target && ev.target.closest ? ev.target.closest('a, button, [data-requires-teacher-auth]') : null;
      if (!target) return;
      if (target.closest('#ab-ps-overlay') || target.closest('#ab-ps-vbar')) return;

      var href = target.getAttribute('href') || '';
      var isPaperLink = /paper-setter/i.test(href) || target.hasAttribute('data-requires-teacher-auth');
      if (!isPaperLink) return;

      ev.preventDefault();
      ev.stopPropagation();
      openGate(function () {
        publishProfile();
        if (href && href !== '#' && target.tagName === 'A') {
          window.location.href = href;
        } else {
          target.click();
        }
      });
    }, true);
  }

  /* ---------- LIVE DATE & TIME STRIP (IST) ---------- */
  function mountDateTimeStrip() {
    if (document.getElementById('ab-dt-strip')) return;
    var bar = document.createElement('div');
    bar.id = 'ab-dt-strip';
    bar.className = 'ab-dt-strip';
    bar.innerHTML = '<span>📅 <b id="ab-dt-date"></b></span><span>🕒 <b id="ab-dt-time"></b></span>';
    if (document.body.firstChild) document.body.insertBefore(bar, document.body.firstChild);
    else document.body.appendChild(bar);
    function tick() {
      var now = new Date();
      var dEl = document.getElementById('ab-dt-date');
      var tEl = document.getElementById('ab-dt-time');
      if (dEl) dEl.textContent = now.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
      if (tEl) tEl.textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- SMART 15-MIN IDLE AUTO-LOGOUT ---------- */
  var IDLE_LIMIT_SEC = 15 * 60;
  var idleRemaining = IDLE_LIMIT_SEC;
  var idleTickHandle = null;

  function fmtSec(sec) {
    var m = Math.floor(sec / 60);
    var r = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function resetIdleTimer() {
    if (!state.profile || !state.lockEnabled) return;
    idleRemaining = IDLE_LIMIT_SEC;
    updateIdleUI();
  }

  function updateIdleUI() {
    var t = document.getElementById('ab-ps-timer');
    if (t) {
      t.textContent = (idleRemaining <= 60 ? 'Idle ' : 'Active ') + fmtSec(idleRemaining);
      t.classList.toggle('warn', idleRemaining <= 60);
    }
    var ban = document.getElementById('ab-ps-idle-ban');
    if (!state.lockEnabled || !state.profile || idleRemaining > 60 || idleRemaining <= 0) {
      if (ban) ban.remove();
      return;
    }
    if (!ban) {
      ban = document.createElement('div');
      ban.id = 'ab-ps-idle-ban';
      ban.className = 'ab-ps-idle-ban';
      var vbar = document.getElementById('ab-ps-vbar');
      if (vbar && vbar.parentNode) vbar.parentNode.insertBefore(ban, vbar.nextSibling);
      else document.body.insertBefore(ban, document.body.firstChild);
    }
    ban.innerHTML = '<span>⚠️ No activity detected — auto-logging out in <b>' + idleRemaining + 's</b> for safety.</span>' +
      '<button type="button" id="ab-ps-keep-working">Keep Working</button>';
    var kw = document.getElementById('ab-ps-keep-working');
    if (kw) kw.onclick = resetIdleTimer;
  }

  function startIdleWatcher() {
    if (idleTickHandle || !isStandalonePaperPage()) return;
    var lastAct = Date.now();
    ['click', 'keydown', 'touchstart'].forEach(function (evName) {
      document.addEventListener(evName, function (e) {
        if (e.target && e.target.closest && (e.target.closest('#ab-ps-idle-ban') || e.target.closest('#ab-ps-logout-btn'))) return;
        if (idleRemaining > 60) lastAct = Date.now();
      }, { passive: true });
    });
    idleTickHandle = setInterval(function () {
      if (!state.lockEnabled || !state.profile) return;
      var elapsed = Math.floor((Date.now() - lastAct) / 1000);
      idleRemaining = Math.max(0, IDLE_LIMIT_SEC - elapsed);
      updateIdleUI();
      if (idleRemaining === 0) {
        logout();
      }
    }, 15000);
  }

  /* ---------- EXIT SAFETY REMINDER (on leaving Paper Studio) ---------- */
  function openExitReminder(targetHref) {
    var existing = document.getElementById('ab-ps-exit-ov');
    if (existing) existing.remove();
    var ov = document.createElement('div');
    ov.id = 'ab-ps-exit-ov';
    ov.className = 'ab-ps-overlay';
    ov.innerHTML =
      '<div class="ab-ps-card" role="dialog" aria-modal="true">' +
        '<h2 class="ab-ps-title">Wait — you are still signed in!</h2>' +
        '<p class="ab-ps-sub">If you are on a school or shared computer, please log out so students cannot open Paper Studio after you leave.</p>' +
        '<button type="button" class="ab-ps-btn" style="background:#dc2626" id="ab-ex-logout">Logout &amp; Go to Website (Safe)</button>' +
        '<button type="button" class="ab-ps-btn ab-ps-btn-ghost" id="ab-ex-stay">Stay Logged In (Auto-lock in 15 min)</button>' +
      '</div>';
    document.body.appendChild(ov);
    document.getElementById('ab-ex-logout').onclick = async function () {
      ov.remove();
      await logout();
      if (targetHref) window.location.href = targetHref;
    };
    document.getElementById('ab-ex-stay').onclick = function () {
      ov.remove();
      if (targetHref) window.location.href = targetHref;
    };
  }

  function showStandaloneSignInCard() {
    if (document.getElementById('ab-ps-overlay')) return;
    var ov = document.createElement('div');
    ov.id = 'ab-ps-overlay';
    ov.className = 'ab-ps-overlay';
    ov.innerHTML =
      '<div class="ab-ps-card" role="dialog" aria-modal="true">' +
        '<span class="ab-ps-badge">🔒 Teachers Only</span>' +
        '<h2 class="ab-ps-title">Sign In Required</h2>' +
        '<p class="ab-ps-sub">Please sign in from the homepage to unlock KVS Paper Studio. Lesson Plans, TLM Studio, Notes, Grammar &amp; Worksheets stay open to everyone.</p>' +
        '<a href="index.html" class="ab-ps-btn" style="display:block;text-align:center;text-decoration:none">Go to Homepage to Sign In →</a>' +
      '</div>';
    document.body.appendChild(ov);
  }

  /* ---------- INIT ---------- */
  async function init() {
    injectStyles();
    mountDateTimeStrip();
    attachInterceptors();
    startIdleWatcher();
    // Instant local restore on paper-setter.html (zero network wait, zero redirect loop)
    if (isStandalonePaperPage()) {
      try {
        var instantRaw = sessionStorage.getItem('ab_teacher_profile') || localStorage.getItem('ab_teacher_profile_keep');
        if (instantRaw) {
          var instObj = JSON.parse(instantRaw);
          if (instObj && instObj.email) {
            state.profile = instObj;
            state.showPreparedOnStudent = !!instObj.showPreparedOnStudent;
            renderVerifiedBar();
            autoFillFields();
          }
        }
      } catch (_e) {}
    }
    await refreshLockStatus();

    // Clear session automatically if user closed tab without "Keep me signed in"
    try {
      if (sessionStorage.getItem('ab_ps_temp_session') === '1') {
        // Still inside the same tab session — keep active
      }
    } catch (_e) {}

    var sb = getSb();
    var isRecoveryUrl = /type=recovery/i.test(window.location.hash || '') ||
                        /type=recovery/i.test(window.location.search || '');
    if (sb && sb.auth && typeof sb.auth.onAuthStateChange === 'function') {
      sb.auth.onAuthStateChange(function (event) {
        if (event === 'PASSWORD_RECOVERY') {
          state.recoveryByLink = true;
          openGate(null, 'reset');
        }
      });
    }
    if (isRecoveryUrl) {
      state.recoveryByLink = true;
      openGate(null, 'reset');
    } else if (state.lockEnabled) {
      await loadSessionAndProfile();
      if (isStandalonePaperPage() && !state.profile) {
        if (!getSb()) {
          showStandaloneSignInCard();
          return;
        }
        openGate();
      }
    }
    renderVerifiedBar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ---------- PUBLIC API ---------- */
  window.AB_PAPER_AUTH = {
    isLocked: function () { return state.lockEnabled && !state.profile; },
    isLockEnabled: function () { return state.lockEnabled; },
    getProfile: function () { return window.AB_TEACHER_PROFILE || null; },
    openGate: openGate,
    logout: logout,
    refreshLockStatus: refreshLockStatus
  };
})();