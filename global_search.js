// Global Full-Text Search (Ctrl+K modal, index.html inline hits, and #step=N&hl= node highlight)
(function () {
  if (window.LOM_GlobalSearch) return;

  const STYLE_ID = 'lom-global-search-style';
  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      mark.lom-gs-hl {
        background: color-mix(in srgb, var(--warning, #f59e0b) 38%, transparent);
        color: var(--foreground);
        padding: 0 3px;
        border-radius: 3px;
        font-weight: 700;
      }
      @keyframes lomGsPulse {
        0%, 100% {
          box-shadow: 0 0 0 2px var(--warning, #f59e0b), 0 0 14px color-mix(in srgb, var(--warning, #f59e0b) 45%, transparent);
        }
        50% {
          box-shadow: 0 0 0 4px var(--warning, #f59e0b), 0 0 22px color-mix(in srgb, var(--warning, #f59e0b) 70%, transparent);
        }
      }
      .lom-gs-hit-node {
        outline: 2px solid var(--warning, #f59e0b) !important;
        outline-offset: 2px;
        animation: lomGsPulse 1.8s ease-in-out 3;
        scroll-margin-top: 140px;
      }
      .lom-gs-hit-active {
        outline: 3px solid var(--primary, #3b82f6) !important;
        outline-offset: 3px;
        box-shadow: 0 0 0 5px color-mix(in srgb, var(--primary, #3b82f6) 28%, transparent) !important;
      }
      #lom-gs-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(2, 6, 23, 0.58);
        backdrop-filter: blur(4px);
        display: none;
        align-items: flex-start;
        justify-content: center;
        padding: 7vh 16px 24px;
      }
      #lom-gs-backdrop.open { display: flex; }
      #lom-gs-dialog {
        width: 100%;
        max-width: 720px;
        max-height: 80vh;
        display: flex;
        flex-direction: column;
        border-radius: 14px;
        border: 1px solid var(--primary, #3b82f6);
        background: var(--card, #ffffff);
        color: var(--foreground, #0f172a);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
        overflow: hidden;
      }
      .lom-gs-row {
        width: 100%;
        text-align: left;
        padding: 10px 14px;
        border: 0;
        border-bottom: 1px solid var(--card-border, #e2e8f0);
        background: transparent;
        color: var(--foreground);
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 4px;
        transition: background 0.12s ease;
      }
      .lom-gs-row:hover, .lom-gs-row.active {
        background: color-mix(in srgb, var(--primary, #3b82f6) 11%, var(--card));
      }
      #lom-gs-nav {
        position: fixed;
        right: 18px;
        bottom: 18px;
        z-index: 9990;
        display: none;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 999px;
        border: 1.5px solid var(--warning, #f59e0b);
        background: var(--card, #ffffff);
        color: var(--foreground);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.25);
        font-size: 13px;
      }
      #lom-gs-nav.open { display: flex; }
      #lom-gs-nav button {
        border: 1px solid var(--card-border);
        background: var(--background);
        color: var(--foreground);
        border-radius: 6px;
        padding: 2px 8px;
        font-size: 12px;
        cursor: pointer;
      }
      #lom-gs-nav button:hover { border-color: var(--primary); color: var(--primary); }
    `;
    document.head.appendChild(st);
  }

  function escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function parseTerms(q) {
    return String(q || '').trim().split(/\s+/).filter(Boolean);
  }

  function highlightTerms(text, terms) {
    let out = escHtml(text);
    terms.forEach(t => {
      if (!t) return;
      const re = new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      out = out.replace(re, '<mark class="lom-gs-hl">$1</mark>');
    });
    return out;
  }

  function makeSnippet(text, terms) {
    const raw = String(text || '');
    if (!terms.length) return raw.slice(0, 120);
    const low = raw.toLowerCase();
    let bestPos = -1;
    for (const t of terms) {
      const idx = low.indexOf(t.toLowerCase());
      if (idx !== -1 && (bestPos === -1 || idx < bestPos)) bestPos = idx;
    }
    if (bestPos === -1) return raw.slice(0, 120) + (raw.length > 120 ? '…' : '');
    const start = Math.max(0, bestPos - 36);
    const end = Math.min(raw.length, bestPos + 96);
    return (start > 0 ? '…' : '') + raw.slice(start, end) + (end < raw.length ? '…' : '');
  }

  function getIndex() {
    return Array.isArray(window.LOM_SEARCH_INDEX) ? window.LOM_SEARCH_INDEX : [];
  }

  function search(query) {
    const terms = parseTerms(query);
    if (!terms.length) return { terms: [], hits: [] };
    const lowTerms = terms.map(t => t.toLowerCase());
    const idx = getIndex();
    const hits = [];
    for (let i = 0; i < idx.length; i++) {
      const it = idx[i];
      const titleLow = (it.t || '').toLowerCase();
      const secLow = (it.sec || '').toLowerCase();
      const hay = titleLow + ' ' + (it.pl || '').toLowerCase() + ' ' + secLow + ' ' + (it.x || '').toLowerCase();
      let ok = true;
      for (let j = 0; j < lowTerms.length; j++) {
        if (!hay.includes(lowTerms[j])) { ok = false; break; }
      }
      if (!ok) continue;
      let score = 0;
      for (let j = 0; j < lowTerms.length; j++) {
        if (titleLow.includes(lowTerms[j])) score += 6;
        if (secLow.includes(lowTerms[j])) score += 4;
      }
      hits.push({ item: it, score });
    }
    hits.sort((a, b) => b.score - a.score);
    return { terms, hits: hits.map(h => h.item) };
  }

  function getMatchingSlugs(query) {
    const { hits } = search(query);
    const set = new Set();
    for (let i = 0; i < hits.length; i++) set.add(hits[i].s);
    return set;
  }

  function buildTargetUrl(item, query) {
    const q = String(query || '').trim();
    const p = new URLSearchParams();
    if (typeof item.p === 'number' && item.p >= 0) p.set('step', String(item.p));
    if (q) p.set('hl', q);
    return item.s + '.html#' + p.toString();
  }

  function isSameChart(slug) {
    try {
      const fname = decodeURIComponent(location.pathname.split('/').pop() || '');
      return fname === slug + '.html';
    } catch (_) {
      return false;
    }
  }

  function navigateToHit(item, query) {
    const url = buildTargetUrl(item, query);
    if (isSameChart(item.s)) {
      closeModal();
      const hash = '#' + url.split('#')[1];
      try { history.replaceState(null, '', hash); } catch (_) { location.hash = hash; }
      applyHashHighlight(true);
    } else {
      location.href = url;
    }
  }

  // ---------- Modal (Ctrl+K) ----------
  let modalEl = null;
  let modalInput = null;
  let modalList = null;
  let modalStat = null;
  let modalHits = [];
  let modalActiveIdx = 0;

  function ensureModal() {
    if (modalEl) return;
    modalEl = document.createElement('div');
    modalEl.id = 'lom-gs-backdrop';
    modalEl.innerHTML = `
      <div id="lom-gs-dialog" role="dialog" aria-modal="true" aria-label="全域全文搜尋">
        <div style="display:flex;align-items:center;gap:8px;padding:11px 14px;border-bottom:1px solid var(--card-border);">
          <span style="font-size:15px;">🔍</span>
          <input id="lom-gs-modal-input" type="text" placeholder="全域搜尋 69 份流程圖（支援空白多關鍵字，如：茶肆點數、無形箭、茶肆 龍湘）..."
            style="flex:1;background:transparent;border:0;outline:none;font-size:14px;color:var(--foreground);" />
          <button id="lom-gs-modal-close" type="button" style="border:1px solid var(--card-border);background:var(--background);color:var(--muted-foreground);border-radius:6px;padding:2px 8px;font-size:12px;cursor:pointer;">ESC</button>
        </div>
        <div id="lom-gs-modal-list" style="overflow-y:auto;flex:1;min-height:120px;"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-top:1px solid var(--card-border);background:var(--background);font-size:12px;color:var(--muted-foreground);">
          <span>↑↓ 選擇 ・ Enter 直達該幕並高亮節點</span>
          <span id="lom-gs-modal-stat">共索引 ${getIndex().length} 個段落</span>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);
    modalInput = document.getElementById('lom-gs-modal-input');
    modalList = document.getElementById('lom-gs-modal-list');
    modalStat = document.getElementById('lom-gs-modal-stat');

    modalEl.addEventListener('click', e => {
      if (e.target === modalEl) closeModal();
    });
    document.getElementById('lom-gs-modal-close').addEventListener('click', closeModal);
    modalInput.addEventListener('input', () => renderModalResults(modalInput.value));
    modalInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (modalHits.length) {
          modalActiveIdx = (modalActiveIdx + 1) % modalHits.length;
          syncModalActive();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (modalHits.length) {
          modalActiveIdx = (modalActiveIdx - 1 + modalHits.length) % modalHits.length;
          syncModalActive();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (modalHits[modalActiveIdx]) {
          navigateToHit(modalHits[modalActiveIdx], modalInput.value);
        }
      }
    });
  }

  function syncModalActive() {
    const rows = modalList.querySelectorAll('.lom-gs-row');
    rows.forEach((r, i) => {
      const on = i === modalActiveIdx;
      r.classList.toggle('active', on);
      if (on) r.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderModalResults(q) {
    const { terms, hits } = search(q);
    if (!terms.length) {
      modalHits = [];
      modalStat.textContent = `共索引 ${getIndex().length} 個段落（69 份流程圖）`;
      modalList.innerHTML = `
        <div style="padding:26px 18px;text-align:center;color:var(--muted-foreground);font-size:13px;line-height:1.8;">
          輸入任意關鍵字即可跨全站 69 份流程圖檢索節點、旗標、道具、武學與養成事件。<br/>
          <span style="opacity:0.85;">試搜：
            <button type="button" class="lom-gs-quick" data-q="茶肆點數" style="margin:0 3px;padding:1px 8px;border-radius:999px;border:1px solid var(--card-border);background:var(--background);color:var(--foreground);cursor:pointer;">茶肆點數</button>
            <button type="button" class="lom-gs-quick" data-q="無形箭" style="margin:0 3px;padding:1px 8px;border-radius:999px;border:1px solid var(--card-border);background:var(--background);color:var(--foreground);cursor:pointer;">無形箭</button>
            <button type="button" class="lom-gs-quick" data-q="胡荽不耐受" style="margin:0 3px;padding:1px 8px;border-radius:999px;border:1px solid var(--card-border);background:var(--background);color:var(--foreground);cursor:pointer;">胡荽不耐受</button>
            <button type="button" class="lom-gs-quick" data-q="茶肆 龍湘" style="margin:0 3px;padding:1px 8px;border-radius:999px;border:1px solid var(--card-border);background:var(--background);color:var(--foreground);cursor:pointer;">茶肆 龍湘</button>
          </span>
        </div>
      `;
      modalList.querySelectorAll('.lom-gs-quick').forEach(b => {
        b.addEventListener('click', () => {
          modalInput.value = b.dataset.q;
          renderModalResults(b.dataset.q);
          modalInput.focus();
        });
      });
      return;
    }

    const capped = hits.slice(0, 60);
    modalHits = capped;
    modalActiveIdx = 0;
    modalStat.textContent = hits.length > 60
      ? `顯示前 60 筆 / 共命中 ${hits.length} 筆`
      : `共命中 ${hits.length} 筆`;

    if (!capped.length) {
      modalList.innerHTML = `<div style="padding:28px 16px;text-align:center;color:var(--muted-foreground);font-size:13px;">找不到同時包含「${escHtml(q)}」的流程圖段落</div>`;
      return;
    }

    modalList.innerHTML = capped.map((it, i) => `
      <button type="button" class="lom-gs-row${i === 0 ? ' active' : ''}" data-idx="${i}">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:13px;">
          <span style="font-weight:700;">${highlightTerms(it.t, terms)}</span>
          <span style="font-size:11.5px;padding:1px 8px;border-radius:999px;border:1px solid var(--card-border);background:var(--background);color:var(--primary);font-weight:600;">${escHtml(it.pl)}${it.sec && it.sec !== it.pl ? ' ・ ' + escHtml(it.sec) : ''}</span>
        </div>
        <div style="font-size:12.5px;color:var(--muted-foreground);line-height:1.5;">${highlightTerms(makeSnippet(it.x, terms), terms)}</div>
      </button>
    `).join('');

    modalList.querySelectorAll('.lom-gs-row').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        if (modalHits[idx]) navigateToHit(modalHits[idx], modalInput.value);
      });
    });
  }

  function openModal(initialQuery) {
    ensureModal();
    modalEl.classList.add('open');
    if (typeof initialQuery === 'string') modalInput.value = initialQuery;
    renderModalResults(modalInput.value);
    setTimeout(() => { modalInput.focus(); modalInput.select(); }, 10);
  }

  function closeModal() {
    if (modalEl) modalEl.classList.remove('open');
  }

  // ---------- Index.html Inline Full-Text Hits Panel ----------
  function renderIndexHits(containerEl, query) {
    if (!containerEl) return;
    const { terms, hits } = search(query);
    if (!terms.length) {
      containerEl.classList.add('hidden');
      containerEl.innerHTML = '';
      return;
    }
    containerEl.classList.remove('hidden');
    const expanded = containerEl.dataset.expanded === '1';
    const limit = expanded ? 120 : 12;
    const shown = hits.slice(0, limit);

    if (!hits.length) {
      containerEl.innerHTML = `
        <div style="padding:10px 14px;font-size:13px;color:var(--muted-foreground);">
          🔎 全文檢索：在 69 份流程圖內文找不到同時包含「<b>${escHtml(query)}</b>」的段落。
        </div>
      `;
      return;
    }

    const rowsHtml = shown.map(it => {
      const href = buildTargetUrl(it, query);
      return `
        <a href="${escHtml(href)}" class="lom-gs-row" style="text-decoration:none;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:13px;">
            <span style="font-weight:700;color:var(--foreground);">${highlightTerms(it.t, terms)}</span>
            <span style="font-size:11.5px;padding:1px 8px;border-radius:999px;border:1px solid var(--card-border);background:var(--background);color:var(--primary);font-weight:600;">${escHtml(it.pl)}${it.sec && it.sec !== it.pl ? ' ・ ' + escHtml(it.sec) : ''}</span>
          </div>
          <div style="font-size:12.5px;color:var(--muted-foreground);line-height:1.5;">${highlightTerms(makeSnippet(it.x, terms), terms)}</div>
        </a>
      `;
    }).join('');

    const moreBtn = hits.length > limit
      ? `<button type="button" id="lom-gs-idx-more" style="margin-left:8px;padding:2px 10px;border-radius:999px;border:1px solid var(--primary);background:transparent;color:var(--primary);font-size:12px;font-weight:600;cursor:pointer;">展開更多（共 ${hits.length} 筆）</button>`
      : '';

    containerEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;border-bottom:1px solid var(--card-border);background:color-mix(in srgb, var(--primary) 8%, var(--card));font-size:12.8px;">
        <span style="font-weight:700;">🔎 全文命中段落（共 ${hits.length} 筆｜點擊直達該幕並高亮節點）${moreBtn}</span>
        <span style="color:var(--muted-foreground);font-size:12px;">按 Ctrl+K 隨時開啟全域彈窗</span>
      </div>
      <div style="max-height:340px;overflow-y:auto;">${rowsHtml}</div>
    `;

    const mb = document.getElementById('lom-gs-idx-more');
    if (mb) {
      mb.addEventListener('click', () => {
        containerEl.dataset.expanded = '1';
        renderIndexHits(containerEl, query);
      });
    }
  }

  // ---------- Target Page #step=N&hl= Highlight & Navigator ----------
  let navEl = null;
  let matchedNodes = [];
  let activeHitIdx = 0;

  function clearHighlights() {
    matchedNodes.forEach(el => {
      el.classList.remove('lom-gs-hit-node', 'lom-gs-hit-active');
    });
    matchedNodes = [];
    if (navEl) navEl.classList.remove('open');
  }

  function ensureNav() {
    if (navEl) return;
    navEl = document.createElement('div');
    navEl.id = 'lom-gs-nav';
    navEl.innerHTML = `
      <span id="lom-gs-nav-label" style="font-weight:600;"></span>
      <button type="button" id="lom-gs-nav-prev" title="上一個命中">▲</button>
      <button type="button" id="lom-gs-nav-next" title="下一個命中">▼</button>
      <button type="button" id="lom-gs-nav-close" title="清除高亮">✕</button>
    `;
    document.body.appendChild(navEl);
    document.getElementById('lom-gs-nav-prev').addEventListener('click', () => focusHit(activeHitIdx - 1));
    document.getElementById('lom-gs-nav-next').addEventListener('click', () => focusHit(activeHitIdx + 1));
    document.getElementById('lom-gs-nav-close').addEventListener('click', clearHighlights);
  }

  function focusHit(idx) {
    if (!matchedNodes.length) return;
    matchedNodes.forEach(el => el.classList.remove('lom-gs-hit-active'));
    activeHitIdx = (idx + matchedNodes.length) % matchedNodes.length;
    const el = matchedNodes[activeHitIdx];
    el.classList.add('lom-gs-hit-active');
    el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    const lbl = document.getElementById('lom-gs-nav-label');
    if (lbl) lbl.textContent = `🎯 「${navEl.dataset.kw || ''}」 ${activeHitIdx + 1} / ${matchedNodes.length}`;
  }

  function switchToStep(stepStr) {
    if (stepStr === null || stepStr === '') return;
    const n = parseInt(stepStr, 10);
    if (Number.isNaN(n)) return;
    if (typeof window.goStep === 'function') {
      try { window.goStep(n); return; } catch (_) {}
    }
    const btn = document.querySelector(`[data-step="${n}"], [data-tab-step="${n}"]`);
    if (btn) btn.click();
  }

  function applyHashHighlight(forceStep) {
    const rawHash = (location.hash || '').replace(/^#/, '');
    if (!rawHash) return;
    const params = new URLSearchParams(rawHash);
    const stepStr = params.get('step');
    const hl = (params.get('hl') || '').trim();
    if (forceStep && stepStr !== null) switchToStep(stepStr);
    if (!hl) return;

    const terms = parseTerms(hl);
    if (!terms.length) return;
    const lowTerms = terms.map(t => t.toLowerCase());

    // Wait briefly so any stage tab switch / JS render (sys-03, sys-07) settles
    setTimeout(() => {
      clearHighlights();

      // Special assist for sys-03 / sys-07 built-in search inputs if present
      const sys03Search = document.getElementById('sys03-search');
      if (sys03Search && !sys03Search.value) {
        sys03Search.value = hl;
        sys03Search.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const sys07Search = document.getElementById('search-input');
      if (sys07Search && !sys07Search.value && location.pathname.includes('sys-07-')) {
        sys07Search.value = hl;
        sys07Search.dispatchEvent(new Event('input', { bubbles: true }));
      }

      setTimeout(() => {
        let scope = document.body;
        if (stepStr !== null) {
          const stEl = document.getElementById('stage-' + stepStr);
          if (stEl && !stEl.classList.contains('hidden')) scope = stEl;
        }
        const candidates = scope.querySelectorAll('.node-box, .info-bar, .sec-header, .ev-card, .cmd-card, .book-card, .skill-card, tbody tr');
        const hits = [];
        candidates.forEach(el => {
          if (el.offsetParent === null) return; // skip hidden elements
          const txt = (el.textContent || '').toLowerCase();
          if (lowTerms.every(t => txt.includes(t))) hits.push(el);
        });
        // Fallback to .sec-card if terms span multiple nodes inside one card
        if (!hits.length) {
          scope.querySelectorAll('.sec-card').forEach(el => {
            if (el.offsetParent === null) return;
            const txt = (el.textContent || '').toLowerCase();
            if (lowTerms.every(t => txt.includes(t))) hits.push(el);
          });
        }
        if (!hits.length) return;

        matchedNodes = hits;
        hits.forEach(el => el.classList.add('lom-gs-hit-node'));
        ensureNav();
        navEl.dataset.kw = hl;
        navEl.classList.add('open');
        focusHit(0);
      }, 80);
    }, 120);
  }

  // ---------- Global Wiring ----------
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modalEl && modalEl.classList.contains('open')) closeModal();
      else openModal();
    }
  });

  document.addEventListener('click', e => {
    const trigger = e.target.closest && e.target.closest('[data-lom-open-search]');
    if (trigger) {
      e.preventDefault();
      openModal();
    }
  });

  window.addEventListener('hashchange', () => applyHashHighlight(false));
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyHashHighlight(true));
  } else {
    applyHashHighlight(true);
  }

  window.LOM_GlobalSearch = {
    search,
    getMatchingSlugs,
    renderIndexHits,
    openModal,
    closeModal,
    applyHashHighlight,
    clearHighlights,
  };
})();
