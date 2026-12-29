(function () {
  'use strict';

  const CUSTOM_KEY = 'ab_gyansetu_assembly_custom_v2';
  let dayOffset = 0;
  let activeSpeechBtn = null;

  function data() {
    return window.AB_ASSEMBLY_DATA || {
      englishThoughts: [],
      hindiThoughts: [],
      englishWords: [],
      hindiWords: []
    };
  }

  function getDisplayDate(offset) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d;
  }

  function dateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function dayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }

  function formatDisplayDate(d) {
    try {
      return d.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (e) {
      return d.toDateString();
    }
  }

  function getCustomMap() {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function getEntryForDate(d) {
    const bank = data();
    const idx = Math.abs(dayOfYear(d));
    const eT = bank.englishThoughts[idx % bank.englishThoughts.length] || { quote: '', author: '' };
    const hT = bank.hindiThoughts[idx % bank.hindiThoughts.length] || { quote: '', author: '' };
    const eW = bank.englishWords[idx % bank.englishWords.length] || { word: '', pron: '', meaning: '', sentence: '' };
    const hW = bank.hindiWords[idx % bank.hindiWords.length] || { word: '', pron: '', meaning: '', sentence: '' };
    const custom = getCustomMap()[dateKey(d)];

    const wordNum = (idx % Math.max(1, bank.englishWords.length)) + 1;
    const totalWords = bank.englishWords.length;

    if (!custom) {
      return { eT, hT, eW, hW, wordNum, totalWords, isCustom: false };
    }
    return {
      eT: { quote: custom.enQuote || eT.quote, author: custom.enAuthor || eT.author },
      hT: { quote: custom.hiQuote || hT.quote, author: custom.hiAuthor || hT.author },
      eW: {
        word: custom.enWord || eW.word,
        pron: custom.enPron || (custom.enWord ? '' : eW.pron),
        meaning: custom.enMeaning || (custom.enWord ? '' : eW.meaning),
        sentence: custom.enSent || eW.sentence
      },
      hW: {
        word: custom.hiWord || hW.word,
        pron: custom.hiPron || (custom.hiWord ? '' : hW.pron),
        meaning: custom.hiMeaning || (custom.hiWord ? '' : hW.meaning),
        sentence: custom.hiSent || hW.sentence
      },
      wordNum,
      totalWords,
      isCustom: true
    };
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text || '';
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (activeSpeechBtn) {
      activeSpeechBtn.classList.remove('speaking');
      activeSpeechBtn = null;
    }
  }

  function speakText(text, langPref, btn) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showToast('Voice playback is not supported in this browser.');
      return;
    }
    if (activeSpeechBtn === btn) {
      stopSpeech();
      return;
    }
    stopSpeech();

    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices() || [];
    const targetPrefix = langPref.toLowerCase();
    const matched =
      voices.find(v => (v.lang || '').toLowerCase() === targetPrefix) ||
      voices.find(v => (v.lang || '').toLowerCase().startsWith(targetPrefix.split('-')[0])) ||
      null;
    if (matched) utter.voice = matched;
    utter.lang = matched ? matched.lang : langPref;
    utter.rate = langPref.startsWith('hi') ? 0.88 : 0.9;
    utter.pitch = 1.0;

    if (btn) {
      btn.classList.add('speaking');
      activeSpeechBtn = btn;
    }
    utter.onend = () => {
      if (btn) btn.classList.remove('speaking');
      if (activeSpeechBtn === btn) activeSpeechBtn = null;
    };
    utter.onerror = () => {
      if (btn) btn.classList.remove('speaking');
      if (activeSpeechBtn === btn) activeSpeechBtn = null;
      showToast('Could not play audio. Please try again.');
    };
    window.speechSynthesis.speak(utter);
  }

  function showToast(msg) {
    const el = document.getElementById('asmToast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function setAdminStatus(msg) {
    const el = document.getElementById('asmAdminStatus');
    if (el) el.textContent = msg || '';
  }

  function buildShareText(d, entry) {
    const lines = [
      '📣 *AB GyanSetu — Morning Assembly*',
      `📅 ${formatDisplayDate(d)}`,
      '',
      '🌟 *Thought of the Day (English):*',
      `"${entry.eT.quote}" — ${entry.eT.author}`,
      '',
      '✨ *आज का सुविचार (Hindi):*',
      `"${entry.hT.quote}" — ${entry.hT.author}`,
      '',
      '📖 *Word of the Day (English):*',
      `*${entry.eW.word}*${entry.eW.pron ? ` (${entry.eW.pron})` : ''}`
    ];
    if (entry.eW.meaning) lines.push(`Meaning: ${entry.eW.meaning}`);
    lines.push(`Sentence: ${entry.eW.sentence}`);
    lines.push('', '📚 *आज का हिन्दी शब्द:*');
    lines.push(`*${entry.hW.word}*${entry.hW.pron ? ` (${entry.hW.pron})` : ''}`);
    if (entry.hW.meaning) lines.push(`अर्थ: ${entry.hW.meaning}`);
    lines.push(`वाक्य: ${entry.hW.sentence}`);
    lines.push('', '🌐 https://ab-gyansetu.pages.dev/#assemblyPage');
    return lines.join('\n');
  }

  function render() {
    if (!document.getElementById('assemblyPage')) return;
    stopSpeech();

    const d = getDisplayDate(dayOffset);
    const entry = getEntryForDate(d);
    const label = dayOffset === 0 ? 'Today' : (dayOffset === -1 ? 'Yesterday' : (dayOffset === 1 ? 'Tomorrow' : formatDisplayDate(d)));

    setText('asmDatePill', label);
    setText('asmFullDate', formatDisplayDate(d));
    setText('asmBankCount', `Word #${entry.wordNum} / ${entry.totalWords}`);
    const cb = document.getElementById('asmCustomBadge');
    if (cb) cb.hidden = !entry.isCustom;

    setText('asmEnThoughtText', `“${entry.eT.quote}”`);
    setText('asmEnThoughtAuthor', entry.eT.author ? `— ${entry.eT.author}` : '');
    setText('asmHiThoughtText', `“${entry.hT.quote}”`);
    setText('asmHiThoughtAuthor', entry.hT.author ? `— ${entry.hT.author}` : '');

    setText('asmEnWordTitle', entry.eW.word);
    setText('asmEnWordPron', entry.eW.pron ? `Pronunciation: /${entry.eW.pron}/` : '');
    setText('asmEnWordMeaning', entry.eW.meaning);
    const enMW = document.getElementById('asmEnWordMeaningWrap');
    if (enMW) enMW.hidden = !entry.eW.meaning;
    setText('asmEnWordSent', entry.eW.sentence);

    setText('asmHiWordTitle', entry.hW.word);
    setText('asmHiWordPron', entry.hW.pron ? `उच्चारण: /${entry.hW.pron}/` : '');
    setText('asmHiWordMeaning', entry.hW.meaning);
    const hiMW = document.getElementById('asmHiWordMeaningWrap');
    if (hiMW) hiMW.hidden = !entry.hW.meaning;
    setText('asmHiWordSent', entry.hW.sentence);
  }

  function loadAdminFormForDate(key) {
    const custom = getCustomMap()[key] || {};
    const fieldMap = {
      asmInEnQuote: custom.enQuote || '',
      asmInEnAuthor: custom.enAuthor || '',
      asmInHiQuote: custom.hiQuote || '',
      asmInHiAuthor: custom.hiAuthor || '',
      asmInEnWord: custom.enWord || '',
      asmInEnPron: custom.enPron || '',
      asmInEnMeaning: custom.enMeaning || '',
      asmInEnSent: custom.enSent || '',
      asmInHiWord: custom.hiWord || '',
      asmInHiPron: custom.hiPron || '',
      asmInHiMeaning: custom.hiMeaning || '',
      asmInHiSent: custom.hiSent || ''
    };
    Object.keys(fieldMap).forEach(id => {
      const inp = document.getElementById(id);
      if (inp) inp.value = fieldMap[id];
    });
  }

  function renderWordLists() {
    const bank = data();
    const enList = document.getElementById('asmEnWordList');
    const hiList = document.getElementById('asmHiWordList');
    if (enList) {
      enList.innerHTML = '';
      bank.englishWords.forEach((w, i) => {
        const li = document.createElement('div');
        li.className = 'asm-list-item';
        const info = document.createElement('div');
        info.innerHTML = `<strong>${i + 1}.</strong> <b></b> <span class="asm-list-pron"></span><div class="asm-list-meaning"></div><div class="asm-list-sent"></div>`;
        info.querySelector('b').textContent = w.word;
        info.querySelector('.asm-list-pron').textContent = w.pron ? `(${w.pron})` : '';
        info.querySelector('.asm-list-meaning').textContent = w.meaning ? `Meaning: ${w.meaning}` : '';
        info.querySelector('.asm-list-sent').textContent = w.sentence;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'asm-mini-speak';
        btn.textContent = '🔊';
        btn.title = 'Listen';
        btn.addEventListener('click', () => speakText(`${w.word}. ${w.meaning || ''}. ${w.sentence}`, 'en-IN', btn));
        li.appendChild(info);
        li.appendChild(btn);
        enList.appendChild(li);
      });
    }
    if (hiList) {
      hiList.innerHTML = '';
      bank.hindiWords.forEach((w, i) => {
        const li = document.createElement('div');
        li.className = 'asm-list-item';
        const info = document.createElement('div');
        info.innerHTML = `<strong>${i + 1}.</strong> <b></b> <span class="asm-list-pron"></span><div class="asm-list-meaning"></div><div class="asm-list-sent"></div>`;
        info.querySelector('b').textContent = w.word;
        info.querySelector('.asm-list-pron').textContent = w.pron ? `(${w.pron})` : '';
        info.querySelector('.asm-list-meaning').textContent = w.meaning ? `अर्थ: ${w.meaning}` : '';
        info.querySelector('.asm-list-sent').textContent = w.sentence;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'asm-mini-speak';
        btn.textContent = '🔊';
        btn.title = 'सुनें';
        btn.addEventListener('click', () => speakText(`${w.word}. ${w.meaning || ''}. ${w.sentence}`, 'hi-IN', btn));
        li.appendChild(info);
        li.appendChild(btn);
        hiList.appendChild(li);
      });
    }
  }

  function isAdminUnlocked() {
    const dash = document.getElementById('adminDashboard');
    return !!(dash && !dash.hidden);
  }

  function init() {
    if (!document.getElementById('assemblyPage')) return;

    if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {};
    }

    document.getElementById('asmPrevBtn')?.addEventListener('click', () => { dayOffset -= 1; render(); });
    document.getElementById('asmTodayBtn')?.addEventListener('click', () => { dayOffset = 0; render(); });
    document.getElementById('asmNextBtn')?.addEventListener('click', () => { dayOffset += 1; render(); });

    // Listen buttons
    document.getElementById('asmSpeakEnThought')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(`${entry.eT.quote} By ${entry.eT.author}`, 'en-IN', e.currentTarget);
    });
    document.getElementById('asmSpeakHiThought')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(`${entry.hT.quote} ${entry.hT.author}`, 'hi-IN', e.currentTarget);
    });
    document.getElementById('asmSpeakEnWord')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(entry.eW.word, 'en-IN', e.currentTarget);
    });
    document.getElementById('asmSpeakEnMeaning')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(entry.eW.meaning, 'en-IN', e.currentTarget);
    });
    document.getElementById('asmSpeakEnSent')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(entry.eW.sentence, 'en-IN', e.currentTarget);
    });
    document.getElementById('asmSpeakHiWord')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(entry.hW.word, 'hi-IN', e.currentTarget);
    });
    document.getElementById('asmSpeakHiMeaning')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(entry.hW.meaning, 'hi-IN', e.currentTarget);
    });
    document.getElementById('asmSpeakHiSent')?.addEventListener('click', (e) => {
      const entry = getEntryForDate(getDisplayDate(dayOffset));
      speakText(entry.hW.sentence, 'hi-IN', e.currentTarget);
    });

    // Share / Copy / Print
    document.getElementById('asmCopyBtn')?.addEventListener('click', async () => {
      const d = getDisplayDate(dayOffset);
      const txt = buildShareText(d, getEntryForDate(d));
      try {
        await navigator.clipboard.writeText(txt);
        showToast('Assembly content copied! You can paste it on WhatsApp.');
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('Assembly content copied!');
      }
    });

    document.getElementById('asmWaBtn')?.addEventListener('click', () => {
      const d = getDisplayDate(dayOffset);
      const txt = buildShareText(d, getEntryForDate(d));
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    });

    document.getElementById('asmPrintBtn')?.addEventListener('click', () => {
      window.print();
    });

    // Admin-only Assembly Manager
    const dateInput = document.getElementById('asmAdminDate');
    if (dateInput) {
      dateInput.value = dateKey(getDisplayDate(0));
      loadAdminFormForDate(dateInput.value);
      dateInput.addEventListener('change', () => {
        if (dateInput.value) loadAdminFormForDate(dateInput.value);
        setAdminStatus('');
      });
    }

    document.getElementById('asmCustomForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!isAdminUnlocked()) {
        setAdminStatus('Please sign in as authorised Admin first.');
        return;
      }
      const key = (dateInput?.value || dateKey(getDisplayDate(0))).trim();
      const map = getCustomMap();
      const entry = {
        enQuote: (document.getElementById('asmInEnQuote')?.value || '').trim(),
        enAuthor: (document.getElementById('asmInEnAuthor')?.value || '').trim(),
        hiQuote: (document.getElementById('asmInHiQuote')?.value || '').trim(),
        hiAuthor: (document.getElementById('asmInHiAuthor')?.value || '').trim(),
        enWord: (document.getElementById('asmInEnWord')?.value || '').trim(),
        enPron: (document.getElementById('asmInEnPron')?.value || '').trim(),
        enMeaning: (document.getElementById('asmInEnMeaning')?.value || '').trim(),
        enSent: (document.getElementById('asmInEnSent')?.value || '').trim(),
        hiWord: (document.getElementById('asmInHiWord')?.value || '').trim(),
        hiPron: (document.getElementById('asmInHiPron')?.value || '').trim(),
        hiMeaning: (document.getElementById('asmInHiMeaning')?.value || '').trim(),
        hiSent: (document.getElementById('asmInHiSent')?.value || '').trim()
      };
      const hasAny = Object.values(entry).some(Boolean);
      if (hasAny) {
        map[key] = entry;
        localStorage.setItem(CUSTOM_KEY, JSON.stringify(map));
        setAdminStatus(`Saved custom assembly content for ${key} (stored on this browser).`);
      } else {
        delete map[key];
        localStorage.setItem(CUSTOM_KEY, JSON.stringify(map));
        setAdminStatus(`Cleared custom entry for ${key}. Showing default daily content.`);
      }
      render();
    });

    document.getElementById('asmResetCustomBtn')?.addEventListener('click', () => {
      if (!isAdminUnlocked()) {
        setAdminStatus('Please sign in as authorised Admin first.');
        return;
      }
      const key = (dateInput?.value || dateKey(getDisplayDate(0))).trim();
      const map = getCustomMap();
      delete map[key];
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(map));
      loadAdminFormForDate(key);
      setAdminStatus(`Reset ${key} back to default daily content.`);
      render();
    });

    render();
    renderWordLists();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
