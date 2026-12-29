(function () {
  'use strict';

  const getClient = () => (typeof window.abGrammarClient === 'function' ? window.abGrammarClient() : null);

  function fmtNum(n) {
    try { return Number(n).toLocaleString('en-IN'); } catch { return String(n); }
  }

  async function initVisitCounter() {
    const visitEl = document.getElementById('abVisitCount');
    const noteEl = document.getElementById('abNotesCount');
    const client = getClient();
    if (!client) return;

    // Fetch live NCERT Notes count
    try {
      const { count } = await client
        .from('ncert_notes')
        .select('id', { count: 'exact', head: true })
        .eq('is_published', true);
      if (noteEl && typeof count === 'number') {
        noteEl.textContent = fmtNum(count) + '+';
      }
    } catch (_) {}

    // Safe session-guarded visit counter via Supabase RPC
    if (!visitEl) return;
    try {
      const countedKey = 'ab_gyansetu_visited_v1';
      let total = null;
      if (!sessionStorage.getItem(countedKey)) {
        const { data, error } = await client.rpc('increment_site_visits');
        if (!error && typeof data === 'number') {
          total = data;
          sessionStorage.setItem(countedKey, '1');
        }
      }
      if (total === null) {
        const { data, error } = await client
          .from('site_stats')
          .select('total_visits')
          .eq('id', 1)
          .single();
        if (!error && data && typeof data.total_visits === 'number') {
          total = data.total_visits;
        }
      }
      if (total !== null) {
        visitEl.textContent = fmtNum(total);
      } else {
        const bar = document.getElementById('abTrustStatsBar');
        if (bar && !noteEl?.textContent?.includes('+')) bar.hidden = true;
      }
    } catch (_) {
      // Gracefully keep fallback display
    }
  }

  function connectHeaderSearchToNotes() {
    const searchInput = document.querySelector('.ab-site-search input');
    const searchForm = document.querySelector('.ab-site-search');
    if (!searchInput || !searchForm) return;

    searchForm.addEventListener('submit', (e) => {
      const q = (searchInput.value || '').trim().toLowerCase();
      if (!q || typeof window.abFindAndOpenNote !== 'function') return;
      const matched = window.abFindAndOpenNote(q);
      if (matched) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initVisitCounter, 500);
    connectHeaderSearchToNotes();
  });
})();
