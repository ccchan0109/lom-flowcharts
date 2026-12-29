/*!
 * 活俠傳互動事件流程圖 — 全收集進度追蹤與「風格 A」刷圖雷達引擎
 * 支援：生死簿 (1~122)、汗青書 (1~66)、風雲史 (00~21)
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'lom_collection_progress_v1';

  // 內建 22 個風雲史名稱對照與現版本未開放項目，確保即使在無外部 DB 的內嵌環境也能 100% 精準運作
  const ACH_NAME_MAP = {
    '命中有數': 0, '師門砥柱': 1, '煩人修仙': 2, '懦夫救星': 3, '人間道': 4,
    '自戀': 5, '一心一意': 6, '野心勃勃': 7, '揍我': 8, '展露頭角': 9,
    '這是我家': 10, '分身': 11, '雪山派大弟子': 12, '唐門女婿': 13, '忘憂俠侶': 14,
    '最後的暗器': 15, '武林傳奇': 16, '飛俠歸來': 17, '魔王的爪牙': 18,
    '惡人自有惡人磨': 19, '折梅手': 20, '一家之主': 21
  };

  const UNACHIEVABLE_KEYS = new Set([
    'be-3', 'be-22', 'be-23', 'be-24', 'be-25', 'be-55', 'be-56', 'be-57',
    'be-64', 'be-75', 'be-89', 'be-90',
    'end-1', 'end-2', 'end-3', 'end-18', 'end-29', 'end-30', 'end-39', 'end-42'
  ]);

  // 讀取與儲存狀態（支援 seedVersion 自動同步更新）
  function loadState() {
    const seed = (window.LOM_PROGRESS_SEED && typeof window.LOM_PROGRESS_SEED === 'object')
      ? window.LOM_PROGRESS_SEED
      : {};
    let saved = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (_) {}

    const seedVer = seed.seedVersion || '';
    let mergedDone;
    if (seedVer && saved.appliedSeedVersion !== seedVer) {
      // 當 progress_seed.js 有新版更新時：若為完整匯出快照 (exactSnapshot) 則直接同步，否則合併舊版種子
      mergedDone = seed.exactSnapshot
        ? Object.assign({}, seed.done || {})
        : Object.assign({}, saved.done || {}, seed.done || {});
      const nextState = {
        radarOn: typeof seed.radarOn === 'boolean' ? seed.radarOn : (typeof saved.radarOn === 'boolean' ? saved.radarOn : true),
        hideUnachievable: typeof seed.hideUnachievable === 'boolean' ? seed.hideUnachievable : (typeof saved.hideUnachievable === 'boolean' ? saved.hideUnachievable : true),
        appliedSeedVersion: seedVer,
        done: mergedDone
      };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState)); } catch (_) {}
      return nextState;
    }

    mergedDone = Object.assign({}, seed.done || {}, saved.done || {});
    return {
      radarOn: typeof saved.radarOn === 'boolean' ? saved.radarOn : (typeof seed.radarOn === 'boolean' ? seed.radarOn : true),
      hideUnachievable: typeof saved.hideUnachievable === 'boolean' ? saved.hideUnachievable : true,
      appliedSeedVersion: saved.appliedSeedVersion || seedVer,
      done: mergedDone
    };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function isUnachievable(key) {
    if (UNACHIEVABLE_KEYS.has(key)) return true;
    const db = window.LOM_COLLECTION_DB;
    if (!db) return false;
    const all = [].concat(db.badends || [], db.ends || [], db.achievements || []);
    const hit = all.find(x => x.key === key);
    return !!(hit && hit.unachievable);
  }

  function isCountableTodo(key) {
    if (state.done[key]) return false;
    if (state.hideUnachievable && isUnachievable(key)) return false;
    return true;
  }

  function shortCode(key, includeIcon) {
    const [cat, numStr] = key.split('-');
    const n = Number(numStr);
    if (cat === 'be') return (includeIcon ? '💀' : '') + '生死簿' + n;
    if (cat === 'end') return (includeIcon ? '📜' : '') + '汗青書' + String(n).padStart(2, '0');
    return (includeIcon ? '🏆' : '') + '風雲史' + String(n).padStart(2, '0');
  }

  function getItemMeta(key) {
    const db = window.LOM_COLLECTION_DB;
    if (db) {
      const all = [].concat(db.badends || [], db.ends || [], db.achievements || []);
      const found = all.find(x => x.key === key);
      if (found) return found;
    }
    return { key, code: shortCode(key, false), name: '', cond: '', unachievable: isUnachievable(key), charts: [] };
  }

  // 從純文字擷取收集項目 keys（與 build_collection_db.py 規則完全一致）
  function extractKeysFromText(text) {
    if (!text) return [];
    const found = [];
    const add = k => { if (found.indexOf(k) === -1) found.push(k); };

    let m;
    const reBe1 = /生死簿\s*(?:No\.)?\s*0*(\d+)/g;
    while ((m = reBe1.exec(text)) !== null) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 122) add('be-' + n);
    }
    const reBe2 = /💀\s*(?:生死簿\s*(?:No\.)?\s*)?0*(\d+)/g;
    while ((m = reBe2.exec(text)) !== null) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 122) add('be-' + n);
    }

    const reEnd = /汗青書\s*0*(\d+)((?:(?:《[^》]*》|「[^」]*」)?\s*[／/、]\s*0*\d+(?:《[^》]*》|「[^」]*」)?)*)/g;
    while ((m = reEnd.exec(text)) !== null) {
      const n1 = Number(m[1]);
      if (n1 >= 1 && n1 <= 66) add('end-' + n1);
      if (m[2]) {
        const reSub = /[／/、]\s*0*(\d+)/g;
        let m2;
        while ((m2 = reSub.exec(m[2])) !== null) {
          const n2 = Number(m2[1]);
          if (n2 >= 1 && n2 <= 66) add('end-' + n2);
        }
      }
    }

    const reAchNum = /風雲史\s*(?:No\.)?\s*0*(\d+)/g;
    while ((m = reAchNum.exec(text)) !== null) {
      const n = Number(m[1]);
      if (n >= 0 && n <= 21) add('ach-' + n);
    }
    const reAchName = /風雲史[^《「\n]{0,8}[《「]([^》」]+)[》」]/g;
    while ((m = reAchName.exec(text)) !== null) {
      const name = m[1].trim();
      if (Object.prototype.hasOwnProperty.call(ACH_NAME_MAP, name)) {
        add('ach-' + ACH_NAME_MAP[name]);
      }
    }

    return found;
  }

  // 注入風格 A 專屬樣式（全數使用 lom- 前綴，絕不與 Tailwind 衝突）
  function injectStyles() {
    if (document.getElementById('lom-collection-styles')) return;
    const style = document.createElement('style');
    style.id = 'lom-collection-styles';
    style.textContent = `
      /* 風格 A：獨立節點 — 已完成淡化退居背景 */
      .lom-col-pure-done {
        opacity: 0.42 !important;
        border-style: dashed !important;
        border-color: var(--card-border) !important;
        background: var(--card) !important;
        filter: grayscale(0.45);
        transition: opacity 0.16s ease, filter 0.16s ease;
      }
      .lom-col-pure-done:hover {
        opacity: 0.86 !important;
        filter: none;
      }

      /* 風格 A：獨立節點 — 未完成琥珀金聚光燈外框 */
      .lom-col-pure-todo {
        border-width: 2px !important;
        border-color: var(--warning) !important;
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--warning) 24%, transparent), 0 3px 10px rgba(0, 0, 0, 0.16) !important;
      }

      /* 混合節點內的已完成子元素刪除線淡化 */
      .lom-col-inline-done {
        opacity: 0.52;
        text-decoration: line-through;
      }

      /* 互動打勾膠囊徽章 */
      .lom-col-badge-wrap {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        margin-left: 5px;
        vertical-align: middle;
      }
      .lom-col-badge {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 1px 7px;
        border-radius: 9999px;
        font-size: 12.2px;
        font-weight: 600;
        line-height: 1.35;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition: transform 0.12s ease, opacity 0.15s ease;
      }
      .lom-col-badge:hover {
        transform: scale(1.06);
      }
      .lom-col-badge-todo {
        background: color-mix(in srgb, var(--warning) 22%, var(--card));
        border: 1.5px solid var(--warning);
        color: var(--foreground);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--warning) 18%, transparent);
      }
      .lom-col-badge-done {
        background: color-mix(in srgb, var(--success) 15%, var(--card));
        border: 1px solid color-mix(in srgb, var(--success) 55%, var(--card-border));
        color: var(--success);
      }
      .lom-col-badge-na {
        background: var(--card);
        border: 1px dashed var(--card-border);
        color: var(--muted-foreground);
        opacity: 0.72;
      }

      /* 修正匯流節點 (.merge-item) 寬度拉長空白與跨層右括號斷線 */
      .merge-item {
        display: flex;
        align-items: center;
        position: relative;
        flex: 1 1 auto !important;
        width: auto !important;
      }
      .merge-item > .node-box {
        flex: 0 1 auto !important;
      }
      .merge-item.lom-svg-merged::before {
        background: transparent !important;
        flex: 1 0 14px !important;
        min-width: 14px !important;
      }
      .merge-item.lom-svg-merged::after {
        display: none !important;
      }

      /* 階段按鈕右上小膠囊 */
      .lom-step-stat {
        display: inline-flex;
        align-items: center;
        margin-left: 5px;
        padding: 0 5.5px;
        border-radius: 9999px;
        font-size: 11.8px;
        font-weight: 700;
        line-height: 1.45;
      }
      .lom-step-stat-todo {
        background: var(--warning);
        color: #0f172a;
      }
      .lom-step-stat-done {
        background: color-mix(in srgb, var(--success) 22%, var(--card));
        color: var(--success);
        border: 1px solid color-mix(in srgb, var(--success) 50%, transparent);
      }

      /* 全收集抽屜 Modal */
      .lom-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10050;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(2px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .lom-modal-backdrop.lom-open {
        display: flex;
      }
      .lom-modal-card {
        width: 100%;
        max-width: 880px;
        max-height: 88vh;
        background: var(--background, var(--card));
        color: var(--foreground);
        border: 1px solid var(--card-border);
        border-radius: 14px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      /* 秘笈名稱全域自動直達連結樣式 */
      .lom-bk-link {
        display: inline;
        color: var(--primary) !important;
        font-weight: 700;
        text-decoration: underline;
        text-decoration-style: dotted;
        text-underline-offset: 3px;
        text-decoration-thickness: 1.5px;
        border-radius: 4px;
        padding: 0 2px;
        cursor: pointer;
        transition: background-color 0.12s ease;
      }
      .lom-bk-link:hover {
        background: color-mix(in srgb, var(--primary) 22%, var(--card));
        text-decoration-style: solid;
      }
      .lom-sk-inline-link {
        color: var(--primary);
        font-weight: 600;
        border-bottom: 1.5px dashed color-mix(in srgb, var(--primary) 68%, var(--card-border));
        border-radius: 4px;
        padding: 0 3px;
        cursor: pointer;
        transition: background-color 0.12s ease;
      }
      .lom-sk-inline-link:hover {
        background: color-mix(in srgb, var(--primary) 20%, var(--card));
        border-bottom-style: solid;
      }
      #lom-global-rich-tip {
        position: fixed;
        z-index: 10090;
        pointer-events: none;
        width: max-content;
        max-width: min(410px, 93vw);
        padding: 11px 14px;
        border-radius: 12px;
        background: var(--card);
        border: 1.5px solid color-mix(in srgb, var(--primary) 68%, var(--card-border));
        color: var(--foreground);
        font-size: 13px;
        line-height: 1.5;
        box-shadow: 0 16px 38px rgba(0, 0, 0, 0.5);
        display: none;
      }
      .lom-rt-badge {
        display: inline-flex;
        align-items: center;
        padding: 1px 6.5px;
        border-radius: 5px;
        font-size: 11.8px;
        font-weight: 600;
        border: 1px solid var(--card-border);
        background: color-mix(in srgb, var(--foreground) 6%, var(--card));
        color: var(--muted-foreground);
        white-space: nowrap;
      }
      .lom-rt-badge-pos {
        color: var(--success);
        border-color: color-mix(in srgb, var(--success) 48%, var(--card-border));
        background: color-mix(in srgb, var(--success) 13%, var(--card));
      }
      .lom-rt-badge-neg {
        color: var(--error);
        border-color: color-mix(in srgb, var(--error) 48%, var(--card-border));
        background: color-mix(in srgb, var(--error) 12%, var(--card));
      }
      .lom-rt-badge-sk {
        color: var(--primary);
        border-color: color-mix(in srgb, var(--primary) 52%, var(--card-border));
        background: color-mix(in srgb, var(--primary) 13%, var(--card));
      }
      .lom-rt-tok {
        display: inline-block;
        padding: 0 4px;
        border-radius: 4px;
        font-size: 12.2px;
        font-weight: 600;
        color: var(--primary);
        background: color-mix(in srgb, var(--primary) 13%, var(--card));
        border: 1px solid color-mix(in srgb, var(--primary) 42%, var(--card-border));
      }
      .lom-rt-tok-warn {
        color: var(--warning);
        background: color-mix(in srgb, var(--warning) 14%, var(--card));
        border-color: color-mix(in srgb, var(--warning) 48%, var(--card-border));
      }
      /* 主題化極簡膠囊捲軸，並徹底解除 .stage-panel 的內層 ScrollableArea 以免瀏覽器攔截滾輪或彈性回彈 */
      .stage-panel,
      .stage-panel.overflow-x-auto {
        overflow: visible !important;
        padding-top: 8px;
        padding-bottom: 12px;
      }
      @supports selector(::-webkit-scrollbar) {
        *::-webkit-scrollbar {
          width: 8px;
          height: 6px;
        }
        *::-webkit-scrollbar-button {
          display: none;
          width: 0;
          height: 0;
        }
        *::-webkit-scrollbar-track {
          background: color-mix(in srgb, var(--card) 55%, transparent);
          border-radius: 9999px;
        }
        *::-webkit-scrollbar-thumb {
          background: color-mix(in srgb, var(--muted-foreground) 40%, var(--card-border));
          border-radius: 9999px;
        }
        *::-webkit-scrollbar-thumb:hover {
          background: color-mix(in srgb, var(--primary) 75%, var(--muted-foreground));
        }
        *::-webkit-scrollbar-corner {
          background: transparent;
        }
      }
      @supports not selector(::-webkit-scrollbar) {
        * {
          scrollbar-width: thin;
          scrollbar-color: color-mix(in srgb, var(--muted-foreground) 42%, var(--card-border)) transparent;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function createBadgeEl(key, showCode, isTipOnly) {
    const done = !!state.done[key];
    const na = !done && isUnachievable(key);
    const meta = getItemMeta(key);
    const span = document.createElement('span');
    span.setAttribute('data-col-toggle', key);

    const labelPrefix = isTipOnly ? 'ⓘ ' : '';
    const namePart = meta.name ? `「${meta.name}」` : '';

    if (done) {
      span.className = 'lom-col-badge lom-col-badge-done';
      span.textContent = showCode ? `✅ ${labelPrefix}${shortCode(key, true)}` : '✅ 已刷';
      span.title = `已完成：${meta.code}${namePart}\n（點擊取消勾選）`;
    } else if (na) {
      span.className = 'lom-col-badge lom-col-badge-na';
      span.textContent = showCode ? `🚧 ${shortCode(key, false)}未開放` : '🚧 現版未開放';
      span.title = `${meta.code}${namePart}：目前遊戲版本尚未開放達成（點擊仍可強制標記）`;
    } else {
      span.className = 'lom-col-badge lom-col-badge-todo';
      span.textContent = showCode ? `🎯 ${labelPrefix}${shortCode(key, true)}` : '🎯 未刷';
      span.title = `待收集：${meta.code}${namePart}\n（點擊直接標記為已刷！）`;
    }
    return span;
  }

  function isPureCollectibleNode(node, visibleKeys) {
    if (!visibleKeys.length) return false;
    if (node.tagName === 'BUTTON' || node.querySelector('button')) return false;
    const txt = node.textContent || '';
    if (/勝[\s\S]*敗|敗[\s\S]*勝|；敗|／\s*敗|\/\s*敗|\(敗[:：]/.test(txt)) return false;
    if (/→[\s\S]*🆚/.test(txt)) return false;
    if (node.classList.contains('node-badend')) return true;
    return /(生死簿|汗青書|風雲史)/.test(txt);
  }

  // 對流程圖內所有 <template class="flow-blueprint"> 執行無損裝飾並觸發重新排版
  const stageStats = {}; // stepIdx -> { total, todo }
  const dirtyStages = new Set();

  function flushActiveDirtyStage() {
    const activePanel = document.querySelector('.stage-panel:not(.hidden)');
    if (!activePanel) return;
    const activeStep = Number((activePanel.id || 'stage-0').replace('stage-', ''));
    if (dirtyStages.has(activeStep) && typeof window.layoutStage === 'function') {
      dirtyStages.delete(activeStep);
      window.layoutStage(activeStep, true);
    }
  }

  function decorateNodesRadar(rootEl, stageKeys, isLiveDom) {
    if (!rootEl || !rootEl.querySelectorAll) return;
    const nodes = rootEl.querySelectorAll('.node-box');
    nodes.forEach(node => {
      if (isLiveDom) {
        if (node.closest('template')) return;
        node.querySelectorAll('.lom-col-badge-wrap').forEach(w => w.remove());
        node.classList.remove('lom-col-pure-done', 'lom-col-pure-todo');
        node.querySelectorAll('.lom-col-inline-done').forEach(el => el.classList.remove('lom-col-inline-done'));
      }

      const visibleKeys = extractKeysFromText(node.textContent || '');
      const tipTexts = [node.getAttribute('data-tip') || ''];
      node.querySelectorAll('[data-tip]').forEach(el => tipTexts.push(el.getAttribute('data-tip') || ''));
      const tipOnlyKeys = extractKeysFromText(tipTexts.join('\n')).filter(k => visibleKeys.indexOf(k) === -1);

      if (stageKeys) {
        visibleKeys.forEach(k => stageKeys.add(k));
        tipOnlyKeys.forEach(k => stageKeys.add(k));
      }

      if (!state.radarOn) return;
      if (!visibleKeys.length && !tipOnlyKeys.length) return;

      const pure = isPureCollectibleNode(node, visibleKeys);

      if (pure && visibleKeys.length > 0) {
        const allDone = visibleKeys.every(k => !!state.done[k]);
        const anyCountableTodo = visibleKeys.some(k => isCountableTodo(k));
        if (allDone) {
          node.classList.add('lom-col-pure-done');
        } else if (anyCountableTodo) {
          node.classList.add('lom-col-pure-todo');
        }
        const wrap = document.createElement('span');
        wrap.className = 'lom-col-badge-wrap';
        const multi = visibleKeys.length > 1;
        visibleKeys.forEach(k => wrap.appendChild(createBadgeEl(k, multi, false)));
        tipOnlyKeys.forEach(k => wrap.appendChild(createBadgeEl(k, true, true)));
        node.appendChild(wrap);
      } else {
        // 混合節點：只針對已完成項目的局部 <b> / <span class="stat-tag"> 加刪除線，不淡化整格！
        visibleKeys.forEach(k => {
          if (!state.done[k]) return;
          node.querySelectorAll('b, .stat-tag').forEach(sub => {
            const subKeys = extractKeysFromText(sub.textContent || '');
            if (subKeys.length === 1 && subKeys[0] === k) {
              sub.classList.add('lom-col-inline-done');
            }
          });
        });

        const wrap = document.createElement('span');
        wrap.className = 'lom-col-badge-wrap';
        visibleKeys.forEach(k => wrap.appendChild(createBadgeEl(k, true, false)));
        tipOnlyKeys.forEach(k => wrap.appendChild(createBadgeEl(k, true, true)));
        node.appendChild(wrap);
      }
    });
  }
  window.LOM_ApplyLiveRadar = function (rootEl) {
    decorateNodesRadar(rootEl || document.body, null, true);
  };

  function applyFlowchartRadar() {
    const panels = document.querySelectorAll('.stage-panel');
    if (!panels.length) return;

    panels.forEach((panel, idx) => {
      const stageKeys = new Set();
      const bp = panel.querySelector('template.flow-blueprint');
      if (bp) {
        if (typeof bp._pristineHtml !== 'string') {
          bp._pristineHtml = bp.innerHTML;
        }
        // 永遠先還原為 100% 原始乾淨模板
        bp.innerHTML = bp._pristineHtml;
        decorateNodesRadar(bp.content, stageKeys, false);
      }

      // 針對直接渲染於 DOM、不使用 .flow-bands 複製模板的頁面（如 sys-03 養成指令、2-03-0 四門導覽）同步套用風格 A 雷達
      if (!panel.querySelector('.flow-bands')) {
        decorateNodesRadar(panel, bp ? null : stageKeys, true);
      }

      const arr = Array.from(stageKeys).filter(k => !(state.hideUnachievable && isUnachievable(k) && !state.done[k]));
      const todoCount = arr.filter(k => !state.done[k]).length;
      stageStats[idx] = { total: arr.length, todo: todoCount };
      dirtyStages.add(idx);
    });

    // 更新頂部階段按鈕 (① ② ③) 上的未刷數量提示
    document.querySelectorAll('.step-btn').forEach(btn => {
      const idx = Number(btn.dataset.step);
      let badge = btn.querySelector('.lom-step-stat');
      if (!state.radarOn || !stageStats[idx] || stageStats[idx].total === 0) {
        if (badge) badge.remove();
        return;
      }
      if (!badge) {
        badge = document.createElement('span');
        btn.appendChild(badge);
      }
      const st = stageStats[idx];
      if (st.todo === 0) {
        badge.className = 'lom-step-stat lom-step-stat-done';
        badge.textContent = '✓';
        badge.title = `本階段 ${st.total} 項收集要素已全部刷完！`;
      } else {
        badge.className = 'lom-step-stat lom-step-stat-todo';
        badge.textContent = `🎯${st.todo}`;
        badge.title = `本階段尚有 ${st.todo} 項未刷（共 ${st.total} 項）`;
      }
    });

    // 更新雷達切換鈕外觀
    const toggleBtn = document.getElementById('lom-radar-toggle-btn');
    if (toggleBtn) {
      if (state.radarOn) {
        toggleBtn.style.background = 'color-mix(in srgb, var(--warning) 18%, var(--card))';
        toggleBtn.style.borderColor = 'var(--warning)';
        toggleBtn.style.color = 'var(--foreground)';
        toggleBtn.innerHTML = '🎯 刷圖雷達：開';
      } else {
        toggleBtn.style.background = 'var(--card)';
        toggleBtn.style.borderColor = 'var(--card-border)';
        toggleBtn.style.color = 'var(--muted-foreground)';
        toggleBtn.innerHTML = '🔘 刷圖雷達：關';
      }
    }

    // 更新收集冊按鈕計數
    updateDrawerTriggerCount();

    // 強制重算當前顯示中階段的寬度與 SVG 折行導引線
    flushActiveDirtyStage();
  }

  function calcGlobalProgress() {
    const db = window.LOM_COLLECTION_DB;
    if (!db) return null;
    const countCat = list => {
      const valid = state.hideUnachievable ? list.filter(x => !x.unachievable || state.done[x.key]) : list;
      const done = valid.filter(x => !!state.done[x.key]).length;
      return { done, total: valid.length };
    };
    const be = countCat(db.badends || []);
    const end = countCat(db.ends || []);
    const ach = countCat(db.achievements || []);
    return {
      be, end, ach,
      allDone: be.done + end.done + ach.done,
      allTotal: be.total + end.total + ach.total
    };
  }

  function updateDrawerTriggerCount() {
    const prog = calcGlobalProgress();
    document.querySelectorAll('[data-lom-open-drawer]').forEach(btn => {
      if (prog) {
        btn.innerHTML = `📋 收集冊 <span class="opacity-80">(${prog.allDone}/${prog.allTotal})</span>`;
      }
    });
  }

  // 在流程圖頁面頂部導覽列自動掛載「🎯 刷圖雷達」Toggle 與「📋 收集冊」按鈕
  function mountFlowchartControls() {
    const tabsEl = document.getElementById('tabs');
    if (!tabsEl || document.getElementById('lom-radar-toggle-btn')) return;
    const headerRow = tabsEl.parentElement;
    if (!headerRow) return;

    const ctrlWrap = document.createElement('div');
    ctrlWrap.className = 'flex items-center gap-1.5 flex-wrap';

    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'lom-radar-toggle-btn';
    toggleBtn.type = 'button';
    toggleBtn.className = 'px-2.5 py-1 rounded-full text-[12.8px] font-semibold border cursor-pointer transition-colors';
    toggleBtn.addEventListener('click', () => {
      state.radarOn = !state.radarOn;
      saveState();
      refreshAllUI();
    });
    ctrlWrap.appendChild(toggleBtn);

    if (window.LOM_COLLECTION_DB) {
      const drawerBtn = document.createElement('button');
      drawerBtn.type = 'button';
      drawerBtn.setAttribute('data-lom-open-drawer', '1');
      drawerBtn.className = 'px-2.5 py-1 rounded-full text-[12.8px] font-semibold border border-[var(--card-border)] bg-[var(--card)] hover:border-[var(--primary)] cursor-pointer transition-colors';
      drawerBtn.innerHTML = '📋 收集冊';
      drawerBtn.addEventListener('click', () => openDrawerModal());
      ctrlWrap.appendChild(drawerBtn);
    }

    const rightSpan = headerRow.querySelector(':scope > span');
    if (rightSpan) {
      const rightGroup = document.createElement('div');
      rightGroup.className = 'flex items-center gap-2 flex-wrap';
      headerRow.insertBefore(rightGroup, rightSpan);
      rightGroup.appendChild(rightSpan);
      rightGroup.appendChild(ctrlWrap);
    } else {
      headerRow.appendChild(ctrlWrap);
    }
  }

  // ==================== 全收集抽屜 Modal (210 項完整勾選與跳轉) ====================
  let drawerCat = 'be';
  let drawerFilter = 'all'; // 'all' | 'todo' | 'done'
  let drawerSearch = '';

  function ensureDrawerModal() {
    if (!window.LOM_COLLECTION_DB) return null;
    let modal = document.getElementById('lom-collection-modal');
    if (modal) return modal;

    const totalCharts = (window.LOM_COLLECTION_DB && window.LOM_COLLECTION_DB.totalCharts) || 34;
    modal = document.createElement('div');
    modal.id = 'lom-collection-modal';
    modal.className = 'lom-modal-backdrop lom-ui';
    modal.innerHTML = `
      <div class="lom-modal-card" onclick="event.stopPropagation()">
        <!-- Header -->
        <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--card-border)] bg-[var(--card)]">
          <div>
            <h2 class="text-lg font-bold">📋 活俠傳全收集勾選冊（生死簿・汗青書・風雲史）</h2>
            <p class="text-[12.5px] text-[var(--muted-foreground)]">勾選進度自動儲存於瀏覽器，並即時連動全部 ${totalCharts} 張互動流程圖的「風格 A 刷圖雷達」</p>
          </div>
          <button type="button" id="lom-modal-close" class="px-3 py-1 rounded-lg border border-[var(--card-border)] hover:border-[var(--primary)] text-[13px] font-semibold cursor-pointer">✕ 關閉</button>
        </div>

        <!-- Tabs & Filters -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 px-5 py-3 border-b border-[var(--card-border)]">
          <div class="flex items-center gap-1.5 flex-wrap">
            <button type="button" data-dcat="be" class="lom-dcat-btn px-3 py-1.5 rounded-lg text-[13px] font-semibold cursor-pointer border border-[var(--card-border)]"></button>
            <button type="button" data-dcat="end" class="lom-dcat-btn px-3 py-1.5 rounded-lg text-[13px] font-semibold cursor-pointer border border-[var(--card-border)]"></button>
            <button type="button" data-dcat="ach" class="lom-dcat-btn px-3 py-1.5 rounded-lg text-[13px] font-semibold cursor-pointer border border-[var(--card-border)]"></button>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <input id="lom-drawer-search" type="text" placeholder="搜尋編號、名稱或達成條件..." class="px-3 py-1 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[13px] w-48 sm:w-56 focus:outline-none focus:border-[var(--primary)]" />
            <div class="flex rounded-lg border border-[var(--card-border)] overflow-hidden text-[12.5px]">
              <button type="button" data-dflt="all" class="lom-dflt-btn px-2.5 py-1 cursor-pointer">全部</button>
              <button type="button" data-dflt="todo" class="lom-dflt-btn px-2.5 py-1 cursor-pointer border-l border-[var(--card-border)]">未刷</button>
              <button type="button" data-dflt="done" class="lom-dflt-btn px-2.5 py-1 cursor-pointer border-l border-[var(--card-border)]">已刷</button>
            </div>
          </div>
        </div>

        <!-- Scrollable List -->
        <div id="lom-drawer-list" class="flex-1 overflow-y-auto px-5 py-3 space-y-1.5"></div>

        <!-- Footer Actions (備份匯出匯入 & 排除未開放設定) -->
        <div class="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-t border-[var(--card-border)] bg-[var(--card)] text-[12.5px]">
          <label class="flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" id="lom-hide-na-chk" class="accent-[var(--primary)] w-4 h-4 cursor-pointer" />
            <span>排除現版本未開放／無觸發途徑項目（生死簿12項＋汗青書8項，不計入未刷警告）</span>
          </label>
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" id="lom-btn-mark-cat" class="px-2.5 py-1 rounded border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer">本頁全勾</button>
            <button type="button" id="lom-btn-clear-cat" class="px-2.5 py-1 rounded border border-[var(--card-border)] hover:border-[var(--error)] text-[var(--error)] cursor-pointer">本類清空</button>
            <button type="button" id="lom-btn-export-seed" class="px-2.5 py-1 rounded border border-[var(--primary)] text-[var(--primary)] font-semibold cursor-pointer" title="下載 progress_seed.js 覆蓋至 wiki_flowcharts/ 目錄，即可跨瀏覽器與內嵌視窗永久同步">💾 匯出進度檔</button>
            <button type="button" id="lom-btn-import-json" class="px-2.5 py-1 rounded border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer">📂 匯入</button>
            <input type="file" id="lom-import-file" accept=".js,.json" class="hidden" />
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', () => modal.classList.remove('lom-open'));
    modal.querySelector('#lom-modal-close').addEventListener('click', () => modal.classList.remove('lom-open'));

    modal.querySelectorAll('.lom-dcat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        drawerCat = btn.getAttribute('data-dcat');
        renderDrawerContent();
      });
    });
    modal.querySelectorAll('.lom-dflt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        drawerFilter = btn.getAttribute('data-dflt');
        renderDrawerContent();
      });
    });
    modal.querySelector('#lom-drawer-search').addEventListener('input', e => {
      drawerSearch = e.target.value || '';
      renderDrawerContent();
    });
    modal.querySelector('#lom-hide-na-chk').addEventListener('change', e => {
      state.hideUnachievable = !!e.target.checked;
      saveState();
      refreshAllUI();
    });

    modal.querySelector('#lom-btn-mark-cat').addEventListener('click', () => {
      getFilteredDrawerList().forEach(it => { if (!it.unachievable) state.done[it.key] = true; });
      saveState();
      refreshAllUI();
    });
    modal.querySelector('#lom-btn-clear-cat').addEventListener('click', () => {
      const db = window.LOM_COLLECTION_DB;
      const list = drawerCat === 'be' ? db.badends : (drawerCat === 'end' ? db.ends : db.achievements);
      list.forEach(it => { delete state.done[it.key]; });
      saveState();
      refreshAllUI();
    });

    modal.querySelector('#lom-btn-export-seed').addEventListener('click', async () => {
      const newSeedVer = new Date().toISOString();
      state.appliedSeedVersion = newSeedVer;
      saveState();
      const exportPayload = {
        seedVersion: newSeedVer,
        exactSnapshot: true,
        radarOn: state.radarOn,
        hideUnachievable: state.hideUnachievable,
        done: state.done
      };
      const content = '// 活俠傳收集進度本地種子檔（放入 wiki_flowcharts/progress_seed.js 即可跨裝置同步生效）\nwindow.LOM_PROGRESS_SEED = ' + JSON.stringify(exportPayload, null, 2) + ';\n';
      if (typeof window.showSaveFilePicker === 'function') {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: 'progress_seed.js',
            types: [{ description: 'JavaScript Seed File', accept: { 'application/javascript': ['.js'] } }]
          });
          const writable = await handle.createWritable();
          await writable.write(content);
          await writable.close();
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'progress_seed.js';
      a.click();
      URL.revokeObjectURL(a.href);
    });

    const fileInput = modal.querySelector('#lom-import-file');
    modal.querySelector('#lom-btn-import-json').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          let txt = String(reader.result || '').trim();
          const eqIdx = txt.indexOf('=');
          if (txt.includes('LOM_PROGRESS_SEED') && eqIdx !== -1) {
            txt = txt.slice(eqIdx + 1).trim().replace(/;$/, '');
          }
          const parsed = JSON.parse(txt);
          if (parsed && typeof parsed.done === 'object') {
            state.done = parsed.done;
            if (typeof parsed.radarOn === 'boolean') state.radarOn = parsed.radarOn;
            if (typeof parsed.hideUnachievable === 'boolean') state.hideUnachievable = parsed.hideUnachievable;
            if (parsed.seedVersion) state.appliedSeedVersion = parsed.seedVersion;
            saveState();
            refreshAllUI();
          }
        } catch (err) {
          alert('匯入格式無法解析，請選擇匯出的 progress_seed.js 或 JSON 檔案。');
        }
        fileInput.value = '';
      };
      reader.readAsText(file, 'utf-8');
    });

    return modal;
  }

  function getFilteredDrawerList() {
    const db = window.LOM_COLLECTION_DB;
    if (!db) return [];
    let list = drawerCat === 'be' ? db.badends : (drawerCat === 'end' ? db.ends : db.achievements);
    if (state.hideUnachievable) {
      list = list.filter(it => !it.unachievable || state.done[it.key]);
    }
    if (drawerFilter === 'todo') {
      list = list.filter(it => !state.done[it.key]);
    } else if (drawerFilter === 'done') {
      list = list.filter(it => !!state.done[it.key]);
    }
    const kw = drawerSearch.trim().toLowerCase();
    if (kw) {
      list = list.filter(it => (it.code + ' ' + it.name + ' ' + it.cond).toLowerCase().includes(kw));
    }
    return list;
  }

  function openDrawerModal(initialCat) {
    if (initialCat) drawerCat = initialCat;
    const modal = ensureDrawerModal();
    if (!modal) return;
    modal.classList.add('lom-open');
    renderDrawerContent();
  }

  function renderDrawerContent() {
    const modal = document.getElementById('lom-collection-modal');
    if (!modal || !modal.classList.contains('lom-open')) return;
    const prog = calcGlobalProgress();
    if (!prog) return;

    modal.querySelector('#lom-hide-na-chk').checked = !!state.hideUnachievable;

    const catLabels = {
      be: `💀 生死簿 (${prog.be.done}/${prog.be.total})`,
      end: `📜 汗青書 (${prog.end.done}/${prog.end.total})`,
      ach: `🏆 風雲史 (${prog.ach.done}/${prog.ach.total})`
    };
    modal.querySelectorAll('.lom-dcat-btn').forEach(btn => {
      const c = btn.getAttribute('data-dcat');
      const active = c === drawerCat;
      btn.textContent = catLabels[c];
      btn.style.background = active ? 'var(--primary)' : 'var(--card)';
      btn.style.color = active ? 'var(--primary-foreground)' : 'var(--foreground)';
    });

    modal.querySelectorAll('.lom-dflt-btn').forEach(btn => {
      const f = btn.getAttribute('data-dflt');
      const active = f === drawerFilter;
      btn.style.background = active ? 'var(--primary)' : 'var(--card)';
      btn.style.color = active ? 'var(--primary-foreground)' : 'var(--foreground)';
    });

    const list = getFilteredDrawerList();
    const box = modal.querySelector('#lom-drawer-list');
    const isIndexPage = !!document.getElementById('grid');

    if (!list.length) {
      box.innerHTML = `<div class="py-10 text-center text-[14px] text-[var(--muted-foreground)]">沒有符合篩選條件的項目 🎉</div>`;
      return;
    }

    box.innerHTML = list.map(it => {
      const done = !!state.done[it.key];
      const icon = it.cat === 'be' ? '💀' : (it.cat === 'end' ? '📜' : '🏆');
      const naTag = it.unachievable ? `<span class="px-1.5 py-0.5 rounded text-[11.5px] border border-[var(--card-border)] text-[var(--muted-foreground)]">🚧 現版未開放</span>` : '';
      const linksHtml = (it.charts || []).map(ch => {
        const href = `${ch.slug}.html#step=${ch.step}`;
        const shortName = (ch.title || ch.slug).replace(/全集$/, '');
        return `<a href="${href}" onclick="event.stopPropagation();if(location.pathname.endsWith('${ch.slug}.html')){setStep(${ch.step});document.getElementById('lom-collection-modal').classList.remove('lom-open');event.preventDefault();}" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium border border-[var(--card-border)] bg-[var(--background,var(--card))] text-[var(--primary)] hover:border-[var(--primary)] whitespace-nowrap">→ ${shortName} (${ch.step + 1})</a>`;
      }).join('');

      return `
        <div class="p-3 rounded-lg border border-[var(--card-border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors space-y-1.5">
          <label class="flex items-start gap-2.5 cursor-pointer w-full">
            <input type="checkbox" data-col-chk="${it.key}" ${done ? 'checked' : ''} class="accent-[var(--primary)] w-4 h-4 mt-1 cursor-pointer shrink-0" />
            <div class="min-w-0 flex-1 space-y-0.5">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-semibold text-[14.5px] ${done ? 'line-through opacity-55' : ''}">${icon} ${it.code}「${it.name}」</span>
                ${naTag}
              </div>
              <div class="text-[13px] text-[var(--muted-foreground)] leading-relaxed ${done ? 'opacity-55' : ''}">${it.cond}</div>
            </div>
          </label>
          ${linksHtml ? `<div class="flex flex-wrap items-center gap-1.5 pl-6 pt-0.5"><span class="text-[12px] text-[var(--muted-foreground)]">📍 流程圖：</span>${linksHtml}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  // ==================== 總覽頁 index.html 頂部進度儀表板 ＆ 卡片連動 ====================
  function refreshIndexDashboard() {
    const dash = document.getElementById('lom-index-dashboard');
    const prog = calcGlobalProgress();
    if (!dash || !prog) return;

    const allPct = prog.allTotal > 0 ? Math.round((prog.allDone / prog.allTotal) * 100) : 0;
    const pct = (d, t) => (t > 0 ? Math.round((d / t) * 100) : 0);
    dash.innerHTML = `
      <div class="h-full p-4 rounded-xl border border-[var(--card-border)] bg-[var(--card)] flex flex-col gap-2.5">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="font-bold text-[15px] whitespace-nowrap">🎯 全收集進度</span>
            <span class="px-2 py-0.5 rounded-full text-[11.8px] font-semibold border border-[var(--card-border)] bg-[var(--background)] text-[var(--muted-foreground)] whitespace-nowrap">${prog.allDone} / ${prog.allTotal} (${allPct}%)</span>
          </div>
        </div>
        <div class="flex-1 flex flex-col gap-2">
          <button type="button" data-open-cat="be" title="點擊打開生死簿勾選清單" class="flex-1 w-full text-left px-3 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--background)] hover:border-[var(--error)] cursor-pointer flex items-center gap-3 transition-colors">
            <span class="font-semibold text-[13.5px] w-20 shrink-0">💀 生死簿</span>
            <div class="flex-1 h-2 rounded-full bg-[var(--card-border)] overflow-hidden">
              <div class="h-full bg-[var(--error)] transition-all" style="width:${pct(prog.be.done, prog.be.total)}%"></div>
            </div>
            <span class="font-semibold text-[13px] w-28 text-right shrink-0">${prog.be.done} / ${prog.be.total} <span class="text-[11.8px] text-[var(--muted-foreground)]">(${pct(prog.be.done, prog.be.total)}%)</span></span>
          </button>
          <button type="button" data-open-cat="end" title="點擊打開汗青書勾選清單" class="flex-1 w-full text-left px-3 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--background)] hover:border-[var(--primary)] cursor-pointer flex items-center gap-3 transition-colors">
            <span class="font-semibold text-[13.5px] w-20 shrink-0">📜 汗青書</span>
            <div class="flex-1 h-2 rounded-full bg-[var(--card-border)] overflow-hidden">
              <div class="h-full bg-[var(--primary)] transition-all" style="width:${pct(prog.end.done, prog.end.total)}%"></div>
            </div>
            <span class="font-semibold text-[13px] w-28 text-right shrink-0">${prog.end.done} / ${prog.end.total} <span class="text-[11.8px] text-[var(--muted-foreground)]">(${pct(prog.end.done, prog.end.total)}%)</span></span>
          </button>
          <button type="button" data-open-cat="ach" title="點擊打開風雲史勾選清單" class="flex-1 w-full text-left px-3 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--background)] hover:border-[var(--success)] cursor-pointer flex items-center gap-3 transition-colors">
            <span class="font-semibold text-[13.5px] w-20 shrink-0">🏆 風雲史</span>
            <div class="flex-1 h-2 rounded-full bg-[var(--card-border)] overflow-hidden">
              <div class="h-full bg-[var(--success)] transition-all" style="width:${pct(prog.ach.done, prog.ach.total)}%"></div>
            </div>
            <span class="font-semibold text-[13px] w-28 text-right shrink-0">${prog.ach.done} / ${prog.ach.total} <span class="text-[11.8px] text-[var(--muted-foreground)]">(${pct(prog.ach.done, prog.ach.total)}%)</span></span>
          </button>
        </div>
      </div>
    `;

    dash.querySelectorAll('[data-open-cat]').forEach(b => {
      b.addEventListener('click', () => openDrawerModal(b.getAttribute('data-open-cat')));
    });

    const todoChk = document.getElementById('lom-only-todo-charts');
    if (todoChk) {
      todoChk.checked = !!window._lomOnlyTodoCharts;
    }

    if (typeof window.renderIndexGrid === 'function') {
      window.renderIndexGrid();
    }
  }

  // 供 index.html 與互動系統頁呼叫的狀態介面
  window.LOM_Tracker = {
    getState: () => state,
    isDone: key => !!state.done[key],
    isCountableTodo: key => isCountableTodo(key),
    shortCode: (key, icon) => shortCode(key, icon),
    getItemMeta: key => getItemMeta(key),
    toggleKey: function (key) {
      if (state.done[key]) {
        delete state.done[key];
      } else {
        state.done[key] = true;
      }
      saveState();
      refreshAllUI();
    },
    openDrawer: openDrawerModal,
    getChartBadgeInfo: function (keys) {
      if (!Array.isArray(keys) || !keys.length) return null;
      const countable = keys.filter(k => !(state.hideUnachievable && isUnachievable(k) && !state.done[k]));
      if (!countable.length) return null;
      const todos = countable.filter(k => !state.done[k]);
      return {
        total: countable.length,
        doneCount: countable.length - todos.length,
        todoCount: todos.length,
        todoLabels: todos.slice(0, 4).map(k => shortCode(k, true))
      };
    }
  };

  // ==================== 全站 97 本秘笈＆86 種技能自動識別・懸浮效果卡與點擊直達 ====================
  let _bookMapCache = null;
  let _bookByIdCache = null;
  let _skillMapCache = null;
  let _skillRegexCache = null;

  function normBookName(s) {
    return String(s || '').replace(/[・·．.\s《》「」]/g, '');
  }

  function ensureBookMaps() {
    if (_bookMapCache) return;
    _bookMapCache = {};
    _bookByIdCache = {};
    _skillMapCache = {};
    const db = window.LOM_COLLECTION_DB;
    if (!db) return;
    if (Array.isArray(db.booksMini)) {
      db.booksMini.forEach(b => {
        _bookByIdCache[b.id] = b;
        _bookMapCache[normBookName(b.title)] = b;
      });
    }
    const aliases = db.bookAliases || {};
    Object.keys(aliases).forEach(alias => {
      const target = _bookByIdCache[aliases[alias]];
      if (target) _bookMapCache[normBookName(alias)] = target;
    });
    if (db.skillsMini && typeof db.skillsMini === 'object') {
      _skillMapCache = db.skillsMini;
      const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const allNames = Object.keys(_skillMapCache).sort((a, b) => b.length - a.length);
      if (allNames.length) {
        const joinedAll = allNames.map(escRe).join('|');
        // Match explicit game-mechanic skill notations without false-positives on plain story dialogue:
        // 1) 【技能名 (optional LVn / +n)】
        // 2) 技能名 followed immediately by LVn / Lv+n / +n (e.g. 讀勢LV3, 勇氣Lv+1, 戰術+1, 醫術LV1)
        _skillRegexCache = new RegExp(
          '【(' + joinedAll + ')(\\s*(?:LV|Lv)?[+\\-]?\\d+)?】|(' + joinedAll + ')(\\s*(?:LV|Lv)\\s*[+\\-]?\\d+|\\s*\\+\\d+)',
          'g'
        );
      }
    }
  }

  function isSys07Page() {
    if (document.getElementById('lom-book-modal')) return true;
    const p = decodeURIComponent(location.pathname || '');
    return p.indexOf('sys-07-') !== -1;
  }

  function createBookNode(b, displayText, insideAnchor) {
    const el = document.createElement(insideAnchor ? 'span' : 'a');
    if (!insideAnchor) {
      el.href = 'sys-07-全武學秘笈與技能互動圖鑑.html#book=' + encodeURIComponent(b.id);
    }
    el.setAttribute('data-lom-bk', b.id);
    el.className = 'lom-bk-link';
    el.textContent = displayText;
    return el;
  }

  function createSkillNode(skName, displayText, insideAnchor) {
    const el = document.createElement(insideAnchor ? 'span' : 'a');
    if (!insideAnchor) {
      el.href = 'sys-07-全武學秘笈與技能互動圖鑑.html#skill=' + encodeURIComponent(skName);
    }
    el.setAttribute('data-lom-sk', skName);
    el.setAttribute('data-lom-sk-tok', displayText.replace(/^[【\s]+|[】\s]+$/g, ''));
    el.className = 'lom-sk-inline-link';
    el.textContent = displayText;
    return el;
  }

  function linkifySkillsInTextNode(textStr, insideAnchor, outFrag) {
    if (!_skillRegexCache || !textStr) {
      outFrag.appendChild(document.createTextNode(textStr));
      return false;
    }
    _skillRegexCache.lastIndex = 0;
    let last = 0;
    let m;
    let hitAny = false;
    while ((m = _skillRegexCache.exec(textStr)) !== null) {
      const skName = m[1] || m[3];
      if (skName && _skillMapCache && _skillMapCache[skName]) {
        if (m.index > last) outFrag.appendChild(document.createTextNode(textStr.slice(last, m.index)));
        outFrag.appendChild(createSkillNode(skName, m[0], insideAnchor));
        last = m.index + m[0].length;
        hitAny = true;
      }
    }
    if (hitAny) {
      if (last < textStr.length) outFrag.appendChild(document.createTextNode(textStr.slice(last)));
    } else {
      outFrag.appendChild(document.createTextNode(textStr));
    }
    return hitAny;
  }

  function linkifyBooksInContainer(root) {
    if (!root || isSys07Page()) return;
    ensureBookMaps();
    if (!_bookMapCache || !Object.keys(_bookMapCache).length) return;

    const containers = root.querySelectorAll
      ? root.querySelectorAll('.node-box, .lom-tl-card, .lom-card, .shop-card, td, li')
      : [];
    containers.forEach(box => {
      if (box.getAttribute('data-lom-linkified') === '1') return;
      if (box.closest('template, #lom-collection-modal, #lom-quick-bk-modal, #lom-global-rich-tip')) return;
      box.setAttribute('data-lom-linkified', '1');
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let tn;
      while ((tn = walker.nextNode())) {
        const val = tn.nodeValue;
        if (!val) continue;
        const hasBk = val.indexOf('《') !== -1;
        const hasSkHint = _skillRegexCache && (val.indexOf('【') !== -1 || val.indexOf('LV') !== -1 || val.indexOf('Lv') !== -1 || val.indexOf('+') !== -1);
        if (!hasBk && !hasSkHint) continue;
        const p = tn.parentElement;
        if (!p) continue;
        if (p.closest('.lom-bk-link, .lom-sk-inline-link, .lom-col-badge-wrap, button.step-btn, h1, h2, script, style, template')) continue;
        const anc = p.closest('a');
        if (anc && !anc.classList.contains('lom-tl-card') && !anc.classList.contains('node-box')) continue;
        textNodes.push({ node: tn, insideAnchor: !!anc });
      }

      textNodes.forEach(({ node, insideAnchor }) => {
        const raw = node.nodeValue;
        const reBk = /(📖\s*)?《([^》]+)》/g;
        let lastIdx = 0;
        let m;
        let changed = false;
        const frag = document.createDocumentFragment();

        while ((m = reBk.exec(raw)) !== null) {
          const fullMatch = m[0];
          const prefixIcon = m[1] || '';
          const inner = m[2].trim();
          const hit = _bookMapCache[normBookName(inner)];

          if (hit) {
            if (m.index > lastIdx) {
              if (linkifySkillsInTextNode(raw.slice(lastIdx, m.index), insideAnchor, frag)) changed = true;
            }
            frag.appendChild(createBookNode(hit, fullMatch, insideAnchor));
            lastIdx = m.index + fullMatch.length;
            changed = true;
          } else if (inner.indexOf('／') !== -1 || inner.indexOf('/') !== -1) {
            const parts = inner.split(/([／/])/);
            const anyHit = parts.some(seg => seg !== '／' && seg !== '/' && _bookMapCache[normBookName(seg)]);
            if (anyHit) {
              if (m.index > lastIdx) {
                if (linkifySkillsInTextNode(raw.slice(lastIdx, m.index), insideAnchor, frag)) changed = true;
              }
              frag.appendChild(document.createTextNode(prefixIcon + '《'));
              parts.forEach(seg => {
                if (seg === '／' || seg === '/') {
                  frag.appendChild(document.createTextNode(seg));
                } else {
                  const subHit = _bookMapCache[normBookName(seg)];
                  if (subHit) frag.appendChild(createBookNode(subHit, seg, insideAnchor));
                  else frag.appendChild(document.createTextNode(seg));
                }
              });
              frag.appendChild(document.createTextNode('》'));
              lastIdx = m.index + fullMatch.length;
              changed = true;
            }
          }
        }

        if (changed) {
          if (lastIdx < raw.length) linkifySkillsInTextNode(raw.slice(lastIdx), insideAnchor, frag);
          if (node.parentNode) node.parentNode.replaceChild(frag, node);
        } else if (_skillRegexCache) {
          const skFrag = document.createDocumentFragment();
          if (linkifySkillsInTextNode(raw, insideAnchor, skFrag) && node.parentNode) {
            node.parentNode.replaceChild(skFrag, node);
          }
        }
      });
    });
  }
  window.LOM_LinkifyBooks = linkifyBooksInContainer;

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatRichSkillEff(effStr) {
    if (!effStr) return '<span style="color:var(--muted-foreground)">（無額外說明）</span>';
    const warnWords = { '失衡': 1, '膽怯': 1, '內傷': 1, '震撼': 1, '燃燒': 1, '目盲': 1, '憤怒': 1, '絕招封印': 1 };
    const lines = String(effStr).split('\n').map(x => x.replace(/^[•\-]\s*/, '').trim()).filter(Boolean);
    const fmt = ln => {
      let h = escHtml(ln);
      h = h.replace(/【([^】]+)】|\[([^\]]+)\]/g, (_, a, b) => {
        const w = a || b;
        return '<span class="' + (warnWords[w] ? 'lom-rt-tok lom-rt-tok-warn' : 'lom-rt-tok') + '">【' + w + '】</span>';
      });
      h = h.replace(/([+\-]?\d+(?:\.\d+)?%~?\d*%?|\d+倍|LVx\d+)/g, '<b style="color:var(--success)">$1</b>');
      return h;
    };
    if (lines.length === 1) return '<div>' + fmt(lines[0]) + '</div>';
    return '<div style="display:flex;flex-direction:column;gap:2px;">' + lines.map(l => '<div>• ' + fmt(l) + '</div>').join('') + '</div>';
  }

  function renderBookSkillsDetailHtml(b) {
    ensureBookMaps();
    const skTokens = Array.isArray(b.skills) ? b.skills : [];
    if (!skTokens.length) return '';
    const rows = skTokens.map(tok => {
      const base = String(tok).replace(/(?:LV\d+|[+\-]\d+)$/i, '').trim();
      const sk = (_skillMapCache && (_skillMapCache[tok] || _skillMapCache[base])) || null;
      if (!sk) {
        return '<div style="padding-top:3px;"><span class="lom-rt-badge lom-rt-badge-sk">✨ ' + escHtml(tok) + '</span></div>';
      }
      let unlockHint = '';
      if (Array.isArray(sk.reqByBooks) && sk.reqByBooks.length) {
        const uList = sk.reqByBooks.slice(0, 5).map(t => '《' + escHtml(t) + '》').join('、') + (sk.reqByBooks.length > 5 ? ' 等' + sk.reqByBooks.length + '本' : '');
        unlockHint = '<div style="font-size:11.8px;color:var(--warning);margin-top:2px;">🔓 解鎖秘笈：' + uList + '</div>';
      }
      return (
        '<div style="padding:5px 8px;border-radius:7px;border:1px solid color-mix(in srgb,var(--card-border) 80%,transparent);background:color-mix(in srgb,var(--foreground) 4%,var(--card));">' +
          '<div style="font-weight:700;font-size:12.6px;color:var(--primary);margin-bottom:2px;">✨ ' + escHtml(tok) + '</div>' +
          '<div style="font-size:12.4px;">' + formatRichSkillEff(sk.effect) + '</div>' +
          unlockHint +
        '</div>'
      );
    }).join('');
    return '<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;">' + rows + '</div>';
  }

  function buildBookHoverHtml(b) {
    const kindIcons = { '暗器': '🎯', '刀劍': '⚔️', '拳掌': '👊', '內功': '🔥', '特殊': '📜' };
    const kIcon = kindIcons[b.kind] || '📘';
    const statsArr = Array.isArray(b.stats) ? b.stats : [];
    const statsHtml = statsArr.map(st => {
      const cls = st.indexOf('-') !== -1 ? 'lom-rt-badge lom-rt-badge-neg' : 'lom-rt-badge lom-rt-badge-pos';
      return '<span class="' + cls + '">' + escHtml(st) + '</span>';
    }).join(' ');
    const skillsBlock = renderBookSkillsDetailHtml(b);
    const sweetHtml = b.sweet
      ? '<div style="font-size:12px;color:var(--success);font-weight:600;">🔥 蹭屬性甜蜜點：' + escHtml(b.sweet) + '</div>'
      : '';

    return (
      '<div style="display:flex;flex-direction:column;gap:6px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-bottom:5px;border-bottom:1px solid color-mix(in srgb,var(--card-border) 75%,transparent);">' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
            '<span class="lom-rt-badge">' + kIcon + ' ' + escHtml(b.kind) + '</span>' +
            '<span style="font-weight:700;font-size:14.5px;">《' + escHtml(b.title) + '》</span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:4px;">' +
            (b.price ? '<span class="lom-rt-badge" style="color:var(--warning);">💰 ' + escHtml(b.price) + '</span>' : '') +
            (b.pts ? '<span class="lom-rt-badge">⚡ 滿級 ' + b.pts + '點</span>' : '') +
          '</div>' +
        '</div>' +
        (b.req
          ? '<div style="font-size:12.2px;color:var(--warning);font-weight:600;">🔒 修練門檻：' + escHtml(b.req) + '</div>'
          : '<div style="font-size:12px;color:var(--success);">✅ 無特殊修練門檻</div>') +
        (statsHtml ? '<div style="display:flex;flex-wrap:wrap;gap:4px;">' + statsHtml + '</div>' : (b.fullEffect ? '<div style="font-size:12.5px;font-weight:600;">' + escHtml(b.fullEffect) + '</div>' : '')) +
        sweetHtml +
        skillsBlock +
        '<div style="font-size:11.3px;color:var(--muted-foreground);opacity:0.82;padding-top:2px;">💡 點擊開啟《武學秘笈圖鑑》檢視 LV1～LV10 逐級表</div>' +
      '</div>'
    );
  }

  function buildSkillHoverHtml(sk, tok) {
    const lvBadge = (sk.lv && sk.lv !== '-' && sk.lv !== '1~1')
      ? '<span class="lom-rt-badge">上限 LV' + escHtml(String(sk.lv).replace(/^1~/, '')) + '</span>'
      : '';
    const tokBadge = (tok && tok !== sk.name)
      ? '<span class="lom-rt-badge lom-rt-badge-sk">' + escHtml(tok) + '</span>'
      : '';
    let extra = '';
    if (Array.isArray(sk.reqByBooks) && sk.reqByBooks.length) {
      const uList = sk.reqByBooks.slice(0, 5).map(t => '《' + escHtml(t) + '》').join('、') + (sk.reqByBooks.length > 5 ? ' 等' + sk.reqByBooks.length + '本' : '');
      extra += '<div style="font-size:12px;color:var(--warning);padding-top:4px;border-top:1px solid color-mix(in srgb,var(--card-border) 70%,transparent);">🔓 <b>作為修練門檻解鎖</b>：' + uList + '</div>';
    }
    if (Array.isArray(sk.books) && sk.books.length) {
      const bList = sk.books.slice(0, 5).map(t => '《' + escHtml(t) + '》').join('、') + (sk.books.length > 5 ? ' 等' + sk.books.length + '本' : '');
      extra += '<div style="font-size:11.8px;color:var(--muted-foreground);padding-top:2px;">📘 <b>可習得秘笈</b>：' + bList + '</div>';
    }
    return (
      '<div style="display:flex;flex-direction:column;gap:5px;">' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-bottom:4px;border-bottom:1px solid color-mix(in srgb,var(--card-border) 75%,transparent);">' +
          '<span style="font-weight:700;font-size:14.2px;color:var(--primary);">⚡ ' + escHtml(sk.name) + '</span>' +
          tokBadge +
          lvBadge +
        '</div>' +
        '<div style="font-size:12.8px;">' + formatRichSkillEff(sk.effect) + '</div>' +
        extra +
        '<div style="font-size:11.3px;color:var(--muted-foreground);opacity:0.82;padding-top:2px;">💡 點擊開啟《技能・絕招反查》檢視完整來源</div>' +
      '</div>'
    );
  }

  function initGlobalRichHoverTip() {
    if (isSys07Page() || document.getElementById('lom-global-rich-tip')) return;
    const tipEl = document.createElement('div');
    tipEl.id = 'lom-global-rich-tip';
    tipEl.className = 'lom-ui';
    document.body.appendChild(tipEl);

    let activeEl = null;

    function posTip(cx, cy) {
      const pad = 14;
      const rect = tipEl.getBoundingClientRect();
      let x = cx + pad;
      let y = cy + pad;
      if (x + rect.width > window.innerWidth - 10) x = Math.max(10, cx - rect.width - pad);
      if (y + rect.height > window.innerHeight - 10) y = Math.max(10, cy - rect.height - pad);
      tipEl.style.left = x + 'px';
      tipEl.style.top = y + 'px';
    }

    document.addEventListener('mouseover', e => {
      const target = e.target.closest('[data-lom-bk], [data-lom-sk]');
      if (!target) {
        if (activeEl) {
          activeEl = null;
          tipEl.style.display = 'none';
        }
        return;
      }
      ensureBookMaps();
      if (target !== activeEl) {
        activeEl = target;
        const bkId = target.getAttribute('data-lom-bk');
        const skName = target.getAttribute('data-lom-sk');
        if (bkId && _bookByIdCache && _bookByIdCache[bkId]) {
          tipEl.innerHTML = buildBookHoverHtml(_bookByIdCache[bkId]);
          tipEl.style.display = 'block';
        } else if (skName && _skillMapCache && _skillMapCache[skName]) {
          tipEl.innerHTML = buildSkillHoverHtml(_skillMapCache[skName], target.getAttribute('data-lom-sk-tok') || skName);
          tipEl.style.display = 'block';
        } else {
          tipEl.style.display = 'none';
          return;
        }
      }
      // Suppress underlying node [data-tip] floating tooltip while hovering book/skill link
      const ft = document.getElementById('floating-tip');
      if (ft) ft.style.display = 'none';
      posTip(e.clientX, e.clientY);
    });

    document.addEventListener('mousemove', e => {
      if (activeEl && tipEl.style.display === 'block') {
        const ft = document.getElementById('floating-tip');
        if (ft) ft.style.display = 'none';
        posTip(e.clientX, e.clientY);
      }
    });

    document.addEventListener('scroll', () => {
      if (activeEl) {
        activeEl = null;
        tipEl.style.display = 'none';
      }
    }, true);
  }

  function openQuickBookPreview(bookId) {
    ensureBookMaps();
    const b = _bookByIdCache && _bookByIdCache[bookId];
    if (!b) return;
    let modal = document.getElementById('lom-quick-bk-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'lom-quick-bk-modal';
      modal.className = 'lom-modal-backdrop lom-ui';
      modal.addEventListener('click', () => modal.classList.remove('lom-open'));
      document.body.appendChild(modal);
    }
    const skillsBlock = renderBookSkillsDetailHtml(b);
    modal.innerHTML = `
      <div class="lom-modal-card" style="max-width:540px;" onclick="event.stopPropagation()">
        <div class="flex items-start justify-between gap-3 px-5 py-3.5 border-b border-[var(--card-border)] bg-[var(--card)]">
          <div class="space-y-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded text-[12px] font-semibold border border-[var(--card-border)]">📘 ${escHtml(b.kind)}秘笈</span>
              <h3 class="text-lg font-bold">《${escHtml(b.title)}》</h3>
              ${b.pts ? `<span class="px-2 py-0.5 rounded text-[12px] font-semibold border border-[var(--card-border)]">⚡ 滿級耗點：${b.pts}</span>` : ''}
              ${b.price ? `<span class="px-2 py-0.5 rounded text-[12px] font-semibold border border-[var(--warning)] text-[var(--warning)]">💰 商店價：${escHtml(b.price)}</span>` : ''}
            </div>
            ${b.req ? `<div class="text-[12.8px] text-[var(--warning)] font-semibold">🔒 修練條件：${escHtml(b.req)}</div>` : `<div class="text-[12.5px] text-[var(--success)]">✅ 無特殊修練條件</div>`}
          </div>
          <button type="button" onclick="document.getElementById('lom-quick-bk-modal').classList.remove('lom-open')" class="px-2.5 py-1 rounded-lg border border-[var(--card-border)] hover:border-[var(--primary)] text-[12.8px] font-semibold cursor-pointer shrink-0">✕ 關閉</button>
        </div>
        <div class="p-5 space-y-3 text-[13.5px]">
          <div class="p-3.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-2">
            <div class="text-[12.5px] font-semibold text-[var(--muted-foreground)]">📊 滿級累計獲得屬性＆所附技能效果：</div>
            <div class="font-semibold text-[14.2px] leading-relaxed">${escHtml(b.fullEffect || '（請見武學秘笈圖鑑）')}</div>
            ${b.sweet ? `<div class="text-[12.4px] font-semibold text-[var(--success)]">🔥 蹭屬性甜蜜點：${escHtml(b.sweet)}</div>` : ''}
            ${skillsBlock}
          </div>
          <div class="text-[12.4px] text-[var(--muted-foreground)] leading-relaxed">
            💡 於獨立瀏覽器開啟 <code>wiki_flowcharts/</code> 網頁版時，點擊任一秘笈名稱會<b>直接跳轉至《全武學秘笈與技能互動圖鑑》並展開該秘笈 LV1～LV10 逐級數值與 CP 值甜蜜點表</b>！
          </div>
        </div>
      </div>
    `;
    modal.classList.add('lom-open');
  }

  function refreshAllUI() {
    initGlobalRichHoverTip();
    linkifyBooksInContainer(document.body);
    applyFlowchartRadar();
    renderDrawerContent();
    refreshIndexDashboard();
    if (typeof window.onLomTrackerUpdate === 'function') {
      try { window.onLomTrackerUpdate(); } catch (_) {}
    }
    linkifyBooksInContainer(document.body);
    updateDrawerTriggerCount();
  }

  // 全域點擊代理：支援點擊秘笈／技能名稱直達武學圖鑑、點擊節點上的 🎯 / ✅ 膠囊原地切換，以及抽屜內的 checkbox
  document.addEventListener('click', e => {
    const skLink = e.target.closest('[data-lom-sk]');
    if (skLink) {
      e.stopPropagation();
      const skName = skLink.getAttribute('data-lom-sk');
      if (document.body && document.body.classList.contains('standalone-page')) {
        e.preventDefault();
        const rawFile = decodeURIComponent((location.pathname || '').split('/').pop() || '');
        const curSlug = rawFile.replace(/\.html$/i, '');
        let curStep = '';
        const visStage = document.querySelector('.stage-panel:not(.hidden)');
        if (visStage && visStage.id && visStage.id.indexOf('stage-') === 0) {
          curStep = visStage.id.replace('stage-', '');
        }
        const targetHref = 'sys-07-全武學秘笈與技能互動圖鑑.html#skill=' + encodeURIComponent(skName)
          + (curSlug && curSlug !== 'index' ? '&from=' + encodeURIComponent(curSlug) : '')
          + (curStep !== '' ? '&fromStep=' + encodeURIComponent(curStep) : '');
        location.href = targetHref;
        return;
      }
    }

    const bkLink = e.target.closest('[data-lom-bk]');
    if (bkLink) {
      e.stopPropagation();
      const bkId = bkLink.getAttribute('data-lom-bk');
      if (document.body && document.body.classList.contains('standalone-page')) {
        e.preventDefault();
        const rawFile = decodeURIComponent((location.pathname || '').split('/').pop() || '');
        const curSlug = rawFile.replace(/\.html$/i, '');
        let curStep = '';
        const visStage = document.querySelector('.stage-panel:not(.hidden)');
        if (visStage && visStage.id && visStage.id.indexOf('stage-') === 0) {
          curStep = visStage.id.replace('stage-', '');
        }
        const targetHref = 'sys-07-全武學秘笈與技能互動圖鑑.html#book=' + encodeURIComponent(bkId)
          + (curSlug && curSlug !== 'index' ? '&from=' + encodeURIComponent(curSlug) : '')
          + (curStep !== '' ? '&fromStep=' + encodeURIComponent(curStep) : '');
        location.href = targetHref;
        return;
      } else {
        e.preventDefault();
        openQuickBookPreview(bkId);
        return;
      }
    }

    const badge = e.target.closest('[data-col-toggle]');
    if (badge) {
      e.preventDefault();
      e.stopPropagation();
      const key = badge.getAttribute('data-col-toggle');
      if (state.done[key]) {
        delete state.done[key];
      } else {
        state.done[key] = true;
      }
      saveState();
      refreshAllUI();
    }
  }, true);

  document.addEventListener('change', e => {
    const chk = e.target.closest('[data-col-chk]');
    if (chk) {
      const key = chk.getAttribute('data-col-chk');
      if (chk.checked) {
        state.done[key] = true;
      } else {
        delete state.done[key];
      }
      saveState();
      refreshAllUI();
    }
  });

  // 跨分頁即時同步（例如在總覽頁勾選，旁邊開著的流程圖分頁自動秒變！）與瀏覽器上一頁 bfcache 同步
  window.addEventListener('storage', e => {
    if (e.key === STORAGE_KEY) {
      state = loadState();
      refreshAllUI();
    }
  });
  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      state = loadState();
      refreshAllUI();
    }
  });

  // 自動超寬折行防護網：當某列 .flow-band 在手動 cont-slot 折行後仍超出可用寬度時，
  // 自動在安全（不破壞 merge-item 右括號）的水平連接處 (.stem-h / .arrow-h) 切出蛇形續接列
  let autoWrapSeq = 0;
  function autoWrapOverflowBands(panel) {
    const canvas = panel && panel.querySelector('.flow-bands');
    if (!canvas) return;
    const panelW = panel.clientWidth;
    if (!panelW) return;
    const availWidth = Math.max(360, panelW - 56);

    let anySplit = false;
    let guard = 0;
    while (guard++ < 16) {
      const bands = Array.from(canvas.querySelectorAll(':scope > .flow-band'));
      let didSplit = false;

      for (const band of bands) {
        if (band.dataset.lomAutoDone === '1') continue;
        const bRect = band.getBoundingClientRect();
        if (bRect.width <= availWidth + 4) continue;

        const connectors = Array.from(band.querySelectorAll('.stem-h, .arrow-h'));
        let bestFit = null;
        let bestFallback = null;

        for (const conn of connectors) {
          if (conn.closest('.merge-item, .node-box, button')) continue;
          const inSlot = conn.parentElement && conn.parentElement.classList.contains('cont-slot');
          const prev = conn.previousElementSibling || (inSlot ? conn.parentElement.previousElementSibling : null);
          const next = conn.nextElementSibling;
          if (!prev || !next) continue;
          if (prev.classList.contains('wrap-in') || next.classList.contains('wrap-out') || next.classList.contains('cont-slot')) continue;

          // 檢查祖先 .fork-col：若內含 .merge-item 或後方還有匯流節點，不可從分岔內部切開以免破壞右括號對齊
          let cur = conn.parentElement;
          let unsafe = false;
          while (cur && cur !== band) {
            if (cur.classList.contains('fork-col')) {
              const hasDirectMerge = Array.from(cur.querySelectorAll('.merge-item')).some(m => {
                const own = findOwnerConvergingFork(m, band);
                return own && own.forkCol === cur;
              });
              if (hasDirectMerge) { unsafe = true; break; }
              let sib = cur.nextElementSibling;
              while (sib) {
                if (!sib.classList.contains('cont-slot') || sib.children.length > 0) { unsafe = true; break; }
                sib = sib.nextElementSibling;
              }
              if (unsafe) break;
            }
            cur = cur.parentElement;
          }
          if (unsafe) continue;

          const tailEls = [];
          let s = next;
          while (s) {
            tailEls.push(s);
            s = s.nextElementSibling;
          }
          if (!tailEls.length) continue;

          let maxRight = 0, minLeft = Infinity;
          for (const el of tailEls) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue;
            if (r.right > maxRight) maxRight = r.right;
            if (r.left < minLeft) minLeft = r.left;
          }
          if (maxRight - bRect.left <= availWidth + 4) continue;
          if (maxRight - minLeft < 110) continue;

          const connLeft = conn.getBoundingClientRect().left - bRect.left;
          if (connLeft < 145) continue;

          const cand = { conn, tailEls, connLeft, prev };
          if (connLeft + 58 <= availWidth) {
            if (!bestFit || connLeft > bestFit.connLeft) bestFit = cand;
          } else {
            if (!bestFallback || connLeft < bestFallback.connLeft) bestFallback = cand;
          }
        }

        const chosen = bestFit || bestFallback;
        if (!chosen) {
          band.dataset.lomAutoDone = '1';
          continue;
        }

        const wrapId = 'lom-aw-' + (++autoWrapSeq);
        let color = '';
        if (chosen.prev.classList.contains('cond-lose') || chosen.prev.classList.contains('node-badend')) color = 'lose';
        else if (chosen.prev.classList.contains('cond-win') || chosen.prev.classList.contains('node-flag')) color = 'win';

        const parent = chosen.conn.parentElement;
        const slotLbl = parent.classList.contains('cont-slot') ? (parent.getAttribute('data-label') || '') : '';
        const slotColor = parent.classList.contains('cont-slot') ? (parent.getAttribute('data-wrap-color') || '') : '';
        if (slotColor) color = slotColor;
        chosen.conn.remove();
        chosen.tailEls.forEach(el => el.remove());

        const outStem = document.createElement('div');
        outStem.className = 'stem-h';
        const outBadge = document.createElement('span');
        outBadge.className = 'wrap-out';
        outBadge.setAttribute('data-wrap-to', wrapId);
        if (color) outBadge.setAttribute('data-wrap-color', color);
        outBadge.textContent = slotLbl ? ('⤵ ' + slotLbl) : '⤵';
        parent.appendChild(outStem);
        parent.appendChild(outBadge);

        const newBand = document.createElement('div');
        newBand.className = 'flow-band';
        const inBadge = document.createElement('span');
        inBadge.className = 'wrap-in';
        inBadge.setAttribute('data-wrap-id', wrapId);
        if (color) inBadge.setAttribute('data-wrap-color', color);
        inBadge.textContent = slotLbl ? ('↳ ' + slotLbl) : '↳';
        const inStem = document.createElement('div');
        inStem.className = 'stem-h';
        const chunkWrap = document.createElement('div');
        chunkWrap.className = 'flow-chunk';
        chosen.tailEls.forEach(el => chunkWrap.appendChild(el));
        newBand.appendChild(inBadge);
        newBand.appendChild(inStem);
        newBand.appendChild(chunkWrap);

        band.insertAdjacentElement('afterend', newBand);
        didSplit = true;
        anySplit = true;
        break;
      }

      if (!didSplit) break;
    }

    const outs = Array.from(canvas.querySelectorAll('.wrap-out[data-wrap-to]'));
    if (outs.length >= 2) {
      const circled = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
      let idx = 0;
      outs.forEach(outEl => {
        const id = outEl.getAttribute('data-wrap-to');
        const inEl = canvas.querySelector(`.wrap-in[data-wrap-id="${id}"]`);
        const rawTxt = (outEl.textContent || '').trim();
        if (rawTxt === '⤵') {
          const sym = circled[idx] || ('#' + (idx + 1));
          idx++;
          outEl.textContent = '⤵ ' + sym;
          if (inEl) inEl.textContent = '↳ ' + sym;
        }
      });
    }

    if (anySplit && typeof window.drawSerpentineLines === 'function') {
      requestAnimationFrame(() => window.drawSerpentineLines(panel));
    }
  }

  function findOwnerConvergingFork(mergeEl, band) {
    let cur = mergeEl.parentElement;
    let fallbackFork = null;
    while (cur && cur !== band) {
      if (cur.classList.contains('fork-col')) {
        if (!fallbackFork) fallbackFork = cur;
        let sib = cur.nextElementSibling;
        while (sib) {
          if (sib.classList.contains('cont-slot')) {
            if (sib.children.length > 0) {
              return { forkCol: cur, exitEl: sib.firstElementChild || sib };
            }
          } else {
            return { forkCol: cur, exitEl: sib };
          }
          sib = sib.nextElementSibling;
        }
      }
      cur = cur.parentElement;
    }
    return fallbackFork ? { forkCol: fallbackFork, exitEl: null } : null;
  }

  function prepareMergeStructure(panel) {
    const canvas = panel && panel.querySelector('.flow-bands');
    if (!canvas) return;
    canvas.querySelectorAll('.flow-band').forEach(band => {
      // Auto-heal converging .fork-col blocks that have an exit sibling (.cont-slot / .conn-h)
      // but omitted .merge-item wrappers on their leaf .fork-item branches.
      band.querySelectorAll('.fork-col').forEach(fc => {
        let sib = fc.nextElementSibling;
        let hasExit = false;
        while (sib) {
          if (sib.classList.contains('cont-slot')) {
            if (sib.children.length > 0) { hasExit = true; break; }
          } else {
            hasExit = true; break;
          }
          sib = sib.nextElementSibling;
        }
        if (!hasExit) return;
        const ownedMerge = Array.from(fc.querySelectorAll('.merge-item')).some(m => {
          const ow = findOwnerConvergingFork(m, band);
          return ow && ow.forkCol === fc;
        });
        if (ownedMerge) return;
        fc.querySelectorAll('.fork-item').forEach(fi => {
          if (fi.querySelector(':scope > .fork-col, :scope > .merge-item, :scope > .cont-slot')) return;
          const lastBox = fi.lastElementChild;
          if (!lastBox || !lastBox.classList.contains('node-box') || lastBox.classList.contains('node-badend')) return;
          const wrap = document.createElement('div');
          wrap.className = 'merge-item lom-svg-merged';
          while (fi.firstChild) wrap.appendChild(fi.firstChild);
          fi.appendChild(wrap);
        });
      });

      const merges = Array.from(band.querySelectorAll('.merge-item'));
      const forkGroups = new Map();
      merges.forEach(m => {
        m.classList.add('lom-svg-merged');
        const owner = findOwnerConvergingFork(m, band);
        if (!owner) return;
        if (!forkGroups.has(owner.forkCol)) {
          forkGroups.set(owner.forkCol, owner.exitEl);
        }
      });
      forkGroups.forEach((_exitEl, forkCol) => {
        const hasNonMergedBox = Array.from(forkCol.querySelectorAll('.node-box')).some(box => {
          if (box.closest('.merge-item')) return false;
          let p = box.parentElement;
          while (p && p !== forkCol) {
            if (p.classList.contains('fork-col') && p.nextElementSibling) return false;
            p = p.parentElement;
          }
          return true;
        });
        if (hasNonMergedBox) {
          forkCol.style.paddingRight = '14px';
        }
      });
    });
  }

  function drawMergeBrackets(panel) {
    const canvas = panel && panel.querySelector('.flow-bands');
    const svg = panel && panel.querySelector('.serpentine-svg');
    if (!canvas || !svg) return;
    const cRect = canvas.getBoundingClientRect();
    if (cRect.width === 0) return;

    canvas.querySelectorAll('.flow-band').forEach(band => {
      const merges = Array.from(band.querySelectorAll('.merge-item'));
      if (!merges.length) return;
      const groups = new Map();
      merges.forEach(m => {
        m.classList.add('lom-svg-merged');
        const owner = findOwnerConvergingFork(m, band);
        if (!owner) return;
        if (!groups.has(owner.forkCol)) {
          groups.set(owner.forkCol, { exitEl: owner.exitEl, items: [] });
        }
        groups.get(owner.forkCol).items.push(m);
      });

      groups.forEach((info, forkCol) => {
        const fRect = forkCol.getBoundingClientRect();
        if (fRect.width === 0) return;
        const xSpine = Math.round((fRect.right - cRect.left - 0.75) * 2) / 2;
        const ys = [];

        info.items.forEach(m => {
          const target = m.lastElementChild || m;
          const tRect = target.getBoundingClientRect();
          if (tRect.width === 0 && tRect.height === 0) return;
          const xStart = tRect.right - cRect.left;
          const yMid = tRect.top + tRect.height / 2 - cRect.top;
          ys.push(yMid);
          if (xSpine > xStart - 0.5) {
            const hLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            hLine.setAttribute('x1', String(xStart));
            hLine.setAttribute('y1', String(yMid));
            hLine.setAttribute('x2', String(xSpine));
            hLine.setAttribute('y2', String(yMid));
            hLine.setAttribute('stroke', 'var(--card-border)');
            hLine.setAttribute('stroke-width', '1.5');
            svg.appendChild(hLine);
          }
        });

        if (info.exitEl) {
          const exRect = info.exitEl.getBoundingClientRect();
          if (exRect.width > 0 || exRect.height > 0) {
            ys.push(exRect.top + exRect.height / 2 - cRect.top);
          }
        }

        if (ys.length >= 2) {
          const yMin = Math.min.apply(null, ys);
          const yMax = Math.max.apply(null, ys);
          if (yMax - yMin > 0.5) {
            const vLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            vLine.setAttribute('x1', String(xSpine));
            vLine.setAttribute('y1', String(yMin));
            vLine.setAttribute('x2', String(xSpine));
            vLine.setAttribute('y2', String(yMax));
            vLine.setAttribute('stroke', 'var(--card-border)');
            vLine.setAttribute('stroke-width', '1.5');
            svg.appendChild(vLine);
          }
        }
      });
    });
  }

  function checkHashStep() {
    const m = (location.hash || '').match(/step=(\d+)/);
    if (m && typeof window.setStep === 'function') {
      window.setStep(Number(m[1]));
    }
  }
  window.addEventListener('hashchange', checkHashStep);

  function init() {
    if (typeof window.drawSerpentineLines === 'function' && !window.drawSerpentineLines._lomWrapped) {
      const origDrawSerpentine = window.drawSerpentineLines;
      window.drawSerpentineLines = function (panel) {
        origDrawSerpentine(panel);
        drawMergeBrackets(panel);
      };
      window.drawSerpentineLines._lomWrapped = true;
    }
    let _inStepSwitch = false;
    if (typeof window.layoutStage === 'function' && !window.layoutStage._lomWrapped) {
      const origLayoutStage = window.layoutStage;
      window.layoutStage = function (stepIdx, force) {
        const prevY = window.scrollY || 0;
        origLayoutStage(stepIdx, force);
        const panel = document.getElementById('stage-' + stepIdx);
        if (panel) {
          linkifyBooksInContainer(panel);
          prepareMergeStructure(panel);
          autoWrapOverflowBands(panel);
          if (typeof window.drawSerpentineLines === 'function') {
            requestAnimationFrame(() => window.drawSerpentineLines(panel));
          }
        }
        if (!_inStepSwitch && prevY > 0 && Math.abs((window.scrollY || 0) - prevY) > 2) {
          window.scrollTo(0, prevY);
        }
      };
      window.layoutStage._lomWrapped = true;
    }
    if (typeof window.setStep === 'function' && !window.setStep._lomWrapped) {
      const origSetStep = window.setStep;
      window.setStep = function (idx) {
        _inStepSwitch = true;
        try {
          origSetStep(idx);
          flushActiveDirtyStage();
        } finally {
          _inStepSwitch = false;
        }
      };
      window.setStep._lomWrapped = true;
    }
    document.querySelectorAll('.step-btn, #prev-btn, #next-btn').forEach(btn => {
      btn.addEventListener('click', () => setTimeout(flushActiveDirtyStage, 0));
    });
    injectStyles();
    mountFlowchartControls();
    refreshAllUI();
    checkHashStep();

    // 監聽動態切換內容（如 sys-03 切換養成指令或心相），自動將新渲染節點內的秘笈轉為可點擊連結
    // index.html 時間軸／卡片頁已於 render 時主動呼叫 LOM_LinkifyBooks，無需掛載全局 document.body MutationObserver 避免與 SVG／Tailwind CDN 互相觸發重掃
    const isIndexDashboard = !!(document.getElementById('lom-timeline-root') || document.getElementById('cards-grid'));
    if (!isSys07Page() && !isIndexDashboard && typeof MutationObserver !== 'undefined') {
      let bkRaf = 0;
      const isInternalNode = n => {
        if (!n || n.nodeType !== 1) return false;
        const tag = (n.tagName || '').toLowerCase();
        if (tag === 'svg' || tag === 'path' || tag === 'circle' || tag === 'polygon' || tag === 'style') return true;
        return !!(n.matches && n.matches('#lom-tl-svg, #lom-global-rich-tip, #floating-tip, .lom-col-badge-wrap, .lom-col-badge, .lom-bk-link, .lom-sk-inline-link, .lom-step-stat, .lom-modal-backdrop'))
          || !!(n.closest && n.closest('#lom-tl-svg, #lom-global-rich-tip, #floating-tip, .lom-col-badge-wrap, .lom-bk-link, .lom-sk-inline-link, .lom-modal-backdrop, [data-lom-open-drawer]'));
      };
      const obs = new MutationObserver(muts => {
        if (bkRaf) return;
        const onlyInternal = muts.every(m => {
          if (isInternalNode(m.target)) return true;
          const touched = [].concat(Array.from(m.addedNodes || []), Array.from(m.removedNodes || []));
          return touched.length > 0 && touched.every(isInternalNode);
        });
        if (onlyInternal) return;
        bkRaf = requestAnimationFrame(() => {
          bkRaf = 0;
          obs.disconnect();
          try {
            linkifyBooksInContainer(document.body);
            document.querySelectorAll('.stage-panel').forEach(p => {
              if (!p.querySelector('.flow-bands')) decorateNodesRadar(p, null, true);
            });
          } finally {
            obs.observe(document.body, { childList: true, subtree: true });
          }
        });
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 20));
  } else {
    setTimeout(init, 20);
  }
})();
