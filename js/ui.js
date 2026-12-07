window.LingoApp = window.LingoApp || {};

window.LingoApp.UI = (function () {
  const Storage = window.LingoApp.Storage;
  const Engine = window.LingoApp.Engine;
  const Audio = window.LingoApp.Audio;
  const Cloud = window.LingoApp.Cloud;
  const Exam = window.LingoApp.Exam;
  const Writing = window.LingoApp.Writing;
  const Compose = window.LingoApp.Compose;

  function svgIcon(paths) {
    return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }

  const ICONS = {
    sun: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'),
    moon: svgIcon('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
    speaker: svgIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'),
    lock: svgIcon('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
    star: svgIcon('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'),
    book: svgIcon('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),
    check: svgIcon('<polyline points="20 6 9 17 4 12"/>'),
    x: svgIcon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
    headphones: svgIcon('<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>'),
    refresh: svgIcon('<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>'),
    bolt: svgIcon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    award: svgIcon('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>'),
    cloud: svgIcon('<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>'),
    clock: svgIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    flag: svgIcon('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>'),
    clipboard: svgIcon('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>'),
    chevronLeft: svgIcon('<polyline points="15 18 9 12 15 6"/>'),
    chevronRight: svgIcon('<polyline points="9 18 15 12 9 6"/>'),
    pen: svgIcon('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    undo: svgIcon('<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>'),
    trash: svgIcon('<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
    play: svgIcon('<polygon points="5 3 19 12 5 21 5 3"/>'),
    compass: svgIcon('<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>'),
    layers: svgIcon('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'),
    google: '<svg class="ui-icon google-g-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.3-2.04 3l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.46 0-.72-.06-1.41-.19-2.08H12z"/><path fill="#34A853" d="M12 22c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.98-3.45.98-2.65 0-4.9-1.79-5.7-4.2H2.9v2.64A10 10 0 0 0 12 22z"/><path fill="#4A90E2" d="M6.3 13.76a6.03 6.03 0 0 1 0-3.52V7.6H2.9a10 10 0 0 0 0 8.8l3.4-2.64z"/><path fill="#FBBC05" d="M12 6.04c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 2.99 14.74 2 12 2A10 10 0 0 0 2.9 7.6l3.4 2.64c.8-2.41 3.05-4.2 5.7-4.2z"/></svg>'
  };

  let sectionFilter = 'all';
  let expandedUnits = {};
  let trainingSubTab = 'characters'; // characters | sound | dictation | hanja | dialogue | grammar | compose | exam
  let soundDrillFilter = 'all'; // all | long | geminate
  let dictationLevel = 'all';
  let hanjaMode = 'same'; // same | false_friend
  let hanjaCategory = 'all';
  let hanjaSearch = '';
  let dialogueLevel = 'all';
  let dialogueSelectedId = { zh: null, ja: null };
  let dialogueRoleplay = false;
  let dialogueRevealed = {};
  let dialogueQuizPicked = {};
  let dialogueAutoPlaying = false;
  let dialogueActiveIdx = -1;
  let dialoguePlayTimer = null;
  let jaGrammarSub = 'counters'; // counters | verbs
  let verbGroupFilter = 'all'; // all | 1 | 2 | 3 | exception
  let verbFormFilter = 'all'; // all | masu | te | nai | ta | potential
  let verbSearch = '';
  let darkMediaBound = false;
  let onboardingChecked = false;
  let onboardingStep = 1;
  const dialogStack = [];

  function safeGetLocal(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSetLocal(key, val) {
    try { window.localStorage.setItem(key, String(val)); } catch (e) {}
  }
  function safeGetSession(key) {
    try { return window.sessionStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSetSession(key, val) {
    try { window.sessionStorage.setItem(key, String(val)); } catch (e) {}
  }
  function safeRemoveSession(key) {
    try { window.sessionStorage.removeItem(key); } catch (e) {}
  }

  function getDarkModeSetting() {
    const raw = Storage.getState().settings.darkMode;
    if (raw === true || raw === 'dark') return 'dark';
    if (raw === false || raw === 'light') return 'light';
    return 'system';
  }

  function isDarkResolved() {
    const mode = getDarkModeSetting();
    if (mode === 'dark') return true;
    if (mode === 'light') return false;
    return Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function ensureDarkMediaListener() {
    if (darkMediaBound || typeof window === 'undefined' || !window.matchMedia) return;
    darkMediaBound = true;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = function () {
      if (getDarkModeSetting() === 'system') {
        document.body.classList.toggle('dark', mq.matches);
        const darkBtn = document.getElementById('toggle-dark-btn');
        if (darkBtn) darkBtn.innerHTML = mq.matches ? ICONS.sun : ICONS.moon;
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  function cycleDarkMode() {
    const curr = getDarkModeSetting();
    const next = curr === 'system' ? 'dark' : (curr === 'dark' ? 'light' : 'system');
    Storage.updateSettings({ darkMode: next });
    renderAll();
    const labels = { system: '시스템 테마로 전환했습니다.', dark: '다크 모드로 전환했습니다.', light: '라이트 모드로 전환했습니다.' };
    showToast(labels[next]);
  }

  function getFocusableElements(container) {
    if (!container) return [];
    const nodes = container.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])');
    return Array.prototype.slice.call(nodes).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function openAccessibleDialog(modalEl, focusTarget, onEscape) {
    if (!modalEl) return;
    const existingIdx = dialogStack.findIndex(function (d) { return d.modalEl === modalEl; });
    const openerEl = existingIdx === -1 ? document.activeElement : dialogStack[existingIdx].openerEl;
    if (existingIdx !== -1) {
      document.removeEventListener('keydown', dialogStack[existingIdx].keyHandler, true);
      dialogStack.splice(existingIdx, 1);
    }
    modalEl.classList.remove('hidden');
    const baseZ = modalEl.id === 'confirm-modal' ? 130 : 100;
    modalEl.style.zIndex = String(baseZ + dialogStack.length * 10);
    if (!modalEl.hasAttribute('tabindex')) modalEl.setAttribute('tabindex', '-1');

    const keyHandler = function (e) {
      const top = dialogStack[dialogStack.length - 1];
      if (!top || top.modalEl !== modalEl) return;
      if (e.key === 'Escape' && typeof onEscape === 'function') {
        e.preventDefault();
        e.stopPropagation();
        onEscape();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusableElements(modalEl);
        if (!focusables.length) {
          e.preventDefault();
          modalEl.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !modalEl.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !modalEl.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    dialogStack.push({ modalEl: modalEl, openerEl: openerEl, keyHandler: keyHandler });
    document.addEventListener('keydown', keyHandler, true);
    setTimeout(function () {
      const target = focusTarget || getFocusableElements(modalEl)[0] || modalEl;
      if (target && typeof target.focus === 'function') target.focus();
    }, 0);
  }

  function closeAccessibleDialog(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.style.zIndex = '';
    const idx = dialogStack.findIndex(function (d) { return d.modalEl === modalEl; });
    if (idx !== -1) {
      const entry = dialogStack[idx];
      document.removeEventListener('keydown', entry.keyHandler, true);
      dialogStack.splice(idx, 1);
      if (entry.openerEl && document.contains(entry.openerEl) && typeof entry.openerEl.focus === 'function') {
        setTimeout(function () { entry.openerEl.focus(); }, 0);
      }
    }
  }

  function openConfirmDialog(opts) {
    const modal = document.getElementById('confirm-modal');
    if (!modal) {
      if (opts && typeof opts.onConfirm === 'function') opts.onConfirm();
      return;
    }
    const titleEl = document.getElementById('confirm-title');
    const descEl = document.getElementById('confirm-desc');
    const typeWrap = document.getElementById('confirm-type-wrap');
    const typeLabel = document.getElementById('confirm-type-label');
    const typeInput = document.getElementById('confirm-type-input');
    const cancelBtn = document.getElementById('confirm-cancel-btn');
    const closeBtn = document.getElementById('confirm-close-btn');
    const okBtn = document.getElementById('confirm-ok-btn');

    const requireText = opts && opts.requireText ? String(opts.requireText) : '';
    titleEl.textContent = (opts && opts.title) || '확인';
    descEl.textContent = (opts && opts.message) || '';
    okBtn.textContent = (opts && opts.confirmLabel) || '확인';
    cancelBtn.textContent = (opts && opts.cancelLabel) || '취소';
    okBtn.className = (opts && opts.danger) ? 'btn-primary btn-danger' : 'btn-primary';

    if (requireText) {
      typeWrap.classList.remove('hidden');
      typeLabel.textContent = '진행하려면 "' + requireText + '" 를 입력하세요.';
      typeInput.value = '';
      typeInput.placeholder = requireText;
      okBtn.disabled = true;
    } else {
      typeWrap.classList.add('hidden');
      typeInput.value = '';
      okBtn.disabled = false;
    }

    const cleanupAndClose = function (runConfirm) {
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      closeBtn.onclick = null;
      modal.onclick = null;
      typeInput.oninput = null;
      typeInput.onkeydown = null;
      closeAccessibleDialog(modal);
      if (runConfirm && opts && typeof opts.onConfirm === 'function') {
        opts.onConfirm();
      }
    };

    typeInput.oninput = function () {
      if (requireText) okBtn.disabled = typeInput.value.trim() !== requireText;
    };
    typeInput.onkeydown = function (e) {
      if (e.key === 'Enter') {
        if (e.isComposing || e.keyCode === 229) return;
        e.preventDefault();
        if (!okBtn.disabled) okBtn.click();
      }
    };
    okBtn.onclick = function () {
      if (requireText && typeInput.value.trim() !== requireText) return;
      cleanupAndClose(true);
    };
    cancelBtn.onclick = function () { cleanupAndClose(false); };
    closeBtn.onclick = function () { cleanupAndClose(false); };
    modal.onclick = function (e) {
      if (e.target === modal) cleanupAndClose(false);
    };

    openAccessibleDialog(modal, requireText ? typeInput : okBtn, function () { cleanupAndClose(false); });
  }
  let examFilter = 'all';
  let examReadingOverride = null; // null (default per exam) | true | false
  let charSubTab = 'primary'; // primary | secondary | quiz | writing
  let writingFilter = { zh: 'all', ja: 'hiragana' };
  let writingSelectedChar = { zh: null, ja: null };
  let writingMode = 'stroke'; // stroke | canvas
  let writingGuide = 'normal'; // normal | faint | blank
  let selectedKana = null;
  let dictSearch = '';
  let dictLevel = 'all';
  let dictUnit = 'all';
  let dictStatus = 'all'; // all | unmastered | review | mastered
  let dictMode = 'list'; // list | flashcard
  let flashIndex = 0;
  let flashFlipped = false;
  let composeLevel = 'all';
  let composeStatus = 'all'; // all | unpassed | review | passed
  let composeMode = 'studio'; // studio | list
  let composeFilterOpen = false;
  let composeSelectedId = null;
  let composeInput = '';
  let composeResult = null;
  let composeHints = { vocab: false, grammar: false, reading: false };
  let viewportBound = false;

  // Active lesson & exam state
  let runner = null;
  let examRunner = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function langAttr(courseId) {
    const cid = courseId || (Storage.getState() && Storage.getState().activeCourse) || 'zh';
    return cid === 'ja' ? 'ja' : 'zh-CN';
  }

  function tgt(str, courseId) {
    return '<span lang="' + langAttr(courseId) + '">' + esc(str) + '</span>';
  }

  function isTargetScript(str) {
    return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(String(str || ''));
  }

  function tgtAuto(str, courseId) {
    return isTargetScript(str) ? tgt(str, courseId) : esc(str);
  }

  function formatReading(str, courseId) {
    const s = Storage.getState();
    const cid = courseId || s.activeCourse;
    const raw = String(str || '');
    if (cid === 'zh' && s.settings && s.settings.showPlainPinyin && Engine.stripToneMarks) {
      return Engine.stripToneMarks(raw);
    }
    return raw;
  }

  const TRAINING_SUBTABS = ['characters', 'sound', 'dictation', 'hanja', 'dialogue', 'grammar', 'compose', 'exam'];

  function normalizeTab(tab) {
    if (TRAINING_SUBTABS.indexOf(tab) !== -1) {
      trainingSubTab = tab;
      return 'training';
    }
    const valid = ['learn', 'training', 'practice', 'dictionary', 'profile'];
    return valid.indexOf(tab) !== -1 ? tab : 'learn';
  }

  function navigateToTab(tab, subTab) {
    const s = Storage.getState();
    const targetTab = normalizeTab(tab || 'learn');
    const prevSub = trainingSubTab;
    if (subTab && TRAINING_SUBTABS.indexOf(subTab) !== -1) {
      trainingSubTab = subTab;
    }
    const changed = normalizeTab(s.activeTab) !== targetTab || prevSub !== trainingSubTab;
    if (changed || s.activeTab !== targetTab) {
      composeFilterOpen = false;
      stopDialoguePlayback();
      Storage.setActiveTab(targetTab);
      renderAll();
    }
    window.scrollTo({ top: 0, behavior: changed ? 'auto' : 'smooth' });
  }

  function renderTrainingHubBar() {
    const cid = Storage.getState().activeCourse;
    const isZh = cid === 'zh';
    const items = [
      { id: 'characters', label: isZh ? '문자·필기' : '가나·필기', icon: ICONS.pen },
      { id: 'sound', label: isZh ? '성조 드릴' : '장음·촉음', icon: ICONS.headphones },
      { id: 'dictation', label: '받아쓰기', icon: ICONS.speaker },
      { id: 'hanja', label: '한자어 비교', icon: ICONS.layers },
      { id: 'dialogue', label: '상황 회화', icon: ICONS.play },
      { id: 'grammar', label: isZh ? '양사' : '조수사·동사', icon: ICONS.book },
      { id: 'compose', label: '작문', icon: ICONS.check },
      { id: 'exam', label: '모의시험', icon: ICONS.clipboard }
    ];
    return '<div class="training-hub-tabs" role="tablist" aria-label="연습 세부 메뉴">' +
      items.map(function (it) {
        const active = trainingSubTab === it.id;
        return '<button type="button" class="training-hub-tab ' + (active ? 'active' : '') + '" data-trtab="' + it.id + '" role="tab" aria-selected="' + (active ? 'true' : 'false') + '">' +
          it.icon + ' <span>' + it.label + '</span></button>';
      }).join('') +
    '</div>';
  }

  function stopDialoguePlayback() {
    if (dialoguePlayTimer) {
      clearTimeout(dialoguePlayTimer);
      dialoguePlayTimer = null;
    }
    dialogueAutoPlaying = false;
    dialogueActiveIdx = -1;
  }

  function wireTrainingHubTabs(root) {
    if (!root) return;
    root.querySelectorAll('[data-trtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextSub = btn.dataset.trtab;
        if (nextSub && nextSub !== trainingSubTab) {
          trainingSubTab = nextSub;
          composeFilterOpen = false;
          renderMainView();
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    });
  }

  function ensureVisualViewportDocking() {
    if (viewportBound || typeof window === 'undefined') return;
    viewportBound = true;
    const updateKbState = function () {
      const active = document.activeElement;
      const isComposeInput = Boolean(active && active.id === 'compose-input');
      let kbOffset = 0;
      if (window.visualViewport) {
        const vv = window.visualViewport;
        kbOffset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      }
      document.documentElement.style.setProperty('--kb-offset', kbOffset + 'px');
      document.body.classList.toggle('kb-open', isComposeInput && kbOffset > 80);
    };
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', updateKbState);
      window.visualViewport.addEventListener('scroll', updateKbState);
    }
    document.addEventListener('focusin', updateKbState);
    document.addEventListener('focusout', function () {
      setTimeout(updateKbState, 60);
    });
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const text = String(msg || '');
    const existing = Array.prototype.find.call(container.children, function (node) {
      return node.textContent === text;
    });
    if (existing) {
      if (existing._toastTimer) clearTimeout(existing._toastTimer);
      existing._toastTimer = setTimeout(function () {
        if (existing.parentNode) existing.parentNode.removeChild(existing);
      }, 2600);
      return;
    }
    while (container.children.length >= 3) {
      const oldest = container.firstElementChild;
      if (oldest && oldest._toastTimer) clearTimeout(oldest._toastTimer);
      if (oldest && oldest.parentNode) oldest.parentNode.removeChild(oldest);
      else break;
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    container.appendChild(el);
    el._toastTimer = setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2600);
  }

  function getSyncStatusText(status) {
    if (status === 'synced') return '동기화 완료';
    if (status === 'syncing') return '동기화 중...';
    if (status === 'offline') return '오프라인 (연결 시 자동 동기화)';
    if (status === 'error') return '동기화 오류';
    if (status === 'unconfigured') return 'Firebase 설정 대기';
    return '대기 중';
  }

  function triggerGoogleSignIn() {
    if (!Cloud) return;
    Cloud.signInWithGoogle().then(function (res) {
      if (!res || res.ok) return;
      const code = res.error && res.error.code ? res.error.code : '';
      if (res.reason === 'file_protocol' || code === 'auth/operation-not-supported-in-this-environment') {
        showToast('로컬 파일(file://)에서는 Google 로그인이 불가합니다. 웹 주소(bigsoc9-create.github.io/mangolingo/)에서 열어주세요.');
      } else if (res.reason === 'unconfigured') {
        showToast('Firebase 설정을 먼저 연결해 주세요.');
      } else if (res.reason === 'cancelled') {
        showToast('로그인이 취소되었습니다.');
      } else if (code === 'auth/unauthorized-domain') {
        showToast('Firebase 콘솔에서 현재 도메인을 승인된 도메인에 추가해 주세요.');
      } else if (code === 'auth/network-request-failed') {
        showToast('네트워크 연결을 확인해 주세요.');
      } else {
        showToast('로그인 오류 (' + (code || res.reason || 'unknown') + ')');
      }
      renderAll();
    });
  }

  function getCourse() {
    const s = Storage.getState();
    return window.LingoApp.COURSES[s.activeCourse];
  }

  function renderHeaderAndNav() {
    const s = Storage.getState();
    const course = getCourse();
    const cStats = Storage.getCourseStats(s.activeCourse);

    ensureDarkMediaListener();
    const darkResolved = isDarkResolved();
    const darkModeSetting = getDarkModeSetting();
    const darkModeLabel = darkModeSetting === 'system' ? '시스템' : (darkModeSetting === 'dark' ? '다크' : '라이트');
    document.body.classList.toggle('dark', darkResolved);
    const darkBtn = document.getElementById('toggle-dark-btn');
    if (darkBtn) {
      darkBtn.innerHTML = darkResolved ? ICONS.sun : ICONS.moon;
      darkBtn.title = '테마 전환 (현재: ' + darkModeLabel + ')';
      darkBtn.setAttribute('aria-pressed', String(darkResolved));
    }

    // Quick toggles
    const readBtn = document.getElementById('toggle-reading-btn');
    const readLbl = document.getElementById('toggle-reading-label');
    if (readBtn && readLbl) {
      readBtn.classList.toggle('active', Boolean(s.settings.showReading));
      readBtn.setAttribute('aria-pressed', String(Boolean(s.settings.showReading)));
      const labelPrefix = s.activeCourse === 'zh' ? '병음' : '후리가나';
      readLbl.textContent = labelPrefix + (s.settings.showReading ? ' ON' : ' OFF');
    }

    // Header auth button
    const authBtn = document.getElementById('header-auth-btn');
    if (authBtn && Cloud) {
      const user = Cloud.getUser();
      const status = Cloud.getSyncStatus();
      if (user) {
        const display = (user.displayName || user.email || '계정').split(' ')[0];
        const initial = (display[0] || 'U').toUpperCase();
        const avatarHtml = user.photoURL
          ? '<img class="auth-avatar" src="' + esc(user.photoURL) + '" alt="" referrerpolicy="no-referrer">'
          : '<span class="auth-avatar-fallback">' + esc(initial) + '</span>';
        authBtn.innerHTML = avatarHtml + '<span>' + esc(display) + '</span><span class="sync-dot ' + esc(status) + '"></span>';
        authBtn.title = (user.email || 'Google 계정') + ' · ' + getSyncStatusText(status);
      } else {
        authBtn.innerHTML = ICONS.google + '<span>로그인</span>';
        authBtn.title = 'Google 계정으로 로그인 및 기기 동기화';
      }
    }

    // Nav tabs
    const currentNavTab = normalizeTab(s.activeTab);
    document.querySelectorAll('#desktop-nav .nav-item, #mobile-nav .bottom-nav-item').forEach(function (btn) {
      const isCurrent = btn.dataset.tab === currentNavTab;
      btn.classList.toggle('active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function renderRightPanel() {
    const panel = document.getElementById('right-panel');
    if (!panel) return;
    const s = Storage.getState();
    const course = getCourse();
    const cStats = Storage.getCourseStats(s.activeCourse);
    const lessonPct = cStats.totalLessons ? Math.round((cStats.doneLessons / cStats.totalLessons) * 100) : 0;
    const mistakes = Storage.getMistakeItems(s.activeCourse).length;

    panel.innerHTML =
      '<div class="side-card">' +
        '<div class="side-card-title"><span>' + esc(course.name) + ' 진행도</span><span>' + cStats.doneLessons + ' / ' + cStats.totalLessons + ' (' + lessonPct + '%)</span></div>' +
        '<div class="xp-bar-track"><div class="xp-bar-fill" style="width:' + lessonPct + '%"></div></div>' +
        '<p class="side-subtext">익힌 어휘: <strong>' + cStats.masteredVocab + ' / ' + cStats.totalVocab + '</strong>개</p>' +
        (mistakes > 0 ? '<div style="margin-top:12px;"><button class="btn-secondary" id="side-mistake-btn" style="width:100%">오답 ' + mistakes + '개 집중 복습</button></div>' : '') +
      '</div>' +

      '<div class="side-card">' +
        '<div class="side-card-title"><span>표시 및 학습 설정</span></div>' +
        '<div class="option-row"><span>' + (s.activeCourse === 'zh' ? '병음 표시 (성조 포함)' : '후리가나 표시') + '</span>' +
          '<button class="switch ' + (s.settings.showReading ? 'on' : '') + '" data-setting="showReading" aria-label="읽기 표시 전환" aria-pressed="' + String(Boolean(s.settings.showReading)) + '"></button></div>' +
        (s.activeCourse === 'zh'
          ? '<div class="option-row"><span>병음 성조 기호 빼기 (알파벳만)</span><button class="switch ' + (s.settings.showPlainPinyin ? 'on' : '') + '" data-setting="showPlainPinyin" aria-label="병음 성조 기호 빼기" aria-pressed="' + String(Boolean(s.settings.showPlainPinyin)) + '"></button></div>'
          : '') +
        (s.activeCourse === 'ja'
          ? '<div class="option-row"><span>로마자 발음 함께 표시</span><button class="switch ' + (s.settings.showRomaji ? 'on' : '') + '" data-setting="showRomaji" aria-label="로마자 발음 표시 전환" aria-pressed="' + String(Boolean(s.settings.showRomaji)) + '"></button></div>'
          : '') +
        '<div class="option-row"><span>효과음</span><button class="switch ' + (s.settings.soundOn ? 'on' : '') + '" data-setting="soundOn" aria-label="효과음 전환" aria-pressed="' + String(Boolean(s.settings.soundOn)) + '"></button></div>' +
      '</div>' +

      renderSideCloudCard();

    const sideSignBtn = document.getElementById('side-cloud-signin-btn');
    if (sideSignBtn) {
      sideSignBtn.addEventListener('click', triggerGoogleSignIn);
    }
    const sideSyncBtn = document.getElementById('side-cloud-sync-btn');
    if (sideSyncBtn && Cloud) {
      sideSyncBtn.addEventListener('click', function () {
        Cloud.syncNow().then(function () { renderAll(); });
      });
    }

    const qrBtn = document.getElementById('side-quick-review-btn');
    if (qrBtn) {
      qrBtn.addEventListener('click', function () {
        startLesson(Engine.generateQuickReviewLesson(s.activeCourse));
      });
    }
    const mBtn = document.getElementById('side-mistake-btn');
    if (mBtn) {
      mBtn.addEventListener('click', function () {
        startLesson(Engine.generateMistakeLesson(s.activeCourse));
      });
    }
    panel.querySelectorAll('.switch[data-setting]').forEach(function (sw) {
      sw.addEventListener('click', function () {
        const key = sw.dataset.setting;
        const curr = Storage.getState().settings[key];
        const patch = {};
        patch[key] = !curr;
        Storage.updateSettings(patch);
        if (key === 'soundOn') Audio.setSoundEnabled(!curr);
        renderAll();
      });
    });
  }

  function renderSideCloudCard() {
    if (!Cloud) return '';
    const user = Cloud.getUser();
    const status = Cloud.getSyncStatus();
    if (user) {
      return '<div class="side-card">' +
        '<div class="side-card-title"><span>기기 동기화</span><span class="sync-badge ' + esc(status) + '">' + esc(getSyncStatusText(status)) + '</span></div>' +
        '<p class="side-subtext" style="margin-top:0">' + esc(user.email || user.displayName) + '</p>' +
        '<button class="btn-secondary" id="side-cloud-sync-btn" style="width:100%;margin-top:10px">' + ICONS.refresh + ' 지금 동기화</button>' +
      '</div>';
    }
    return '<div class="side-card">' +
      '<div class="side-card-title"><span>기기 간 이어하기</span></div>' +
      '<p class="side-subtext" style="margin-top:0">Google 로그인으로 PC와 모바일 학습 기록을 자동으로 이어갑니다.</p>' +
      '<button class="btn-google" id="side-cloud-signin-btn" style="width:100%;margin-top:10px">' + ICONS.google + ' Google로 로그인</button>' +
    '</div>';
  }

  function findNextRecommendedStep(courseId) {
    const course = window.LingoApp.COURSES[courseId];
    if (!course) return null;
    for (let uIdx = 0; uIdx < course.units.length; uIdx++) {
      const u = course.units[uIdx];
      for (let lIdx = 0; lIdx < 5; lIdx++) {
        if (Storage.isLessonUnlocked(courseId, uIdx, lIdx) && !Storage.isLessonCompleted(courseId, u.id, lIdx)) {
          return { unit: u, unitIndex: uIdx, lessonIndex: lIdx, meta: Engine.getUnitLessonMeta(u, lIdx) };
        }
      }
    }
    return { unit: course.units[0], unitIndex: 0, lessonIndex: 0, meta: Engine.getUnitLessonMeta(course.units[0], 0) };
  }

  function startNextRecommendedLesson() {
    const cid = Storage.getState().activeCourse;
    const next = findNextRecommendedStep(cid);
    if (!next) return;
    startLesson(Engine.generateLesson(cid, next.unit.id, next.lessonIndex));
  }

  // ==================== LEARN TAB ====================
  const LESSON_SESSION_KEY = 'mangolingo_active_lesson_v1';

  function saveLessonSession() {
    if (!runner || runner.finished) {
      safeRemoveSession(LESSON_SESSION_KEY);
      return;
    }
    safeSetSession(LESSON_SESSION_KEY, JSON.stringify({
      lesson: runner.lesson,
      queue: runner.queue,
      retryQueue: runner.retryQueue,
      inRetryPhase: runner.inRetryPhase,
      inRetryTransition: runner.inRetryTransition,
      retryTotal: runner.retryTotal,
      index: runner.index,
      totalInitial: runner.totalInitial,
      gradedTotal: runner.gradedTotal,
      answeredCount: runner.answeredCount,
      firstTryCorrect: runner.firstTryCorrect,
      combo: runner.combo,
      maxCombo: runner.maxCombo,
      checked: Boolean(runner.checked),
      lastCorrect: Boolean(runner.lastCorrect),
      feedbackNote: runner.feedbackNote || '',
      selectedIdx: typeof runner.selectedIdx === 'number' ? runner.selectedIdx : null,
      typingValue: runner.typingValue || '',
      selectedTiles: Array.isArray(runner.selectedTiles) ? runner.selectedTiles.slice() : [],
      matchedPairIds: runner.matchedPairIds ? Object.assign({}, runner.matchedPairIds) : {},
      savedAt: Date.now()
    }));
  }

  function loadLessonSession() {
    const raw = safeGetSession(LESSON_SESSION_KEY);
    if (!raw) return null;
    try {
      const snap = JSON.parse(raw);
      if (!snap || !snap.lesson || !Array.isArray(snap.queue) || !snap.savedAt) return null;
      if (Date.now() - snap.savedAt > 6 * 3600 * 1000) {
        safeRemoveSession(LESSON_SESSION_KEY);
        return null;
      }
      if (snap.index >= snap.queue.length && !(snap.retryQueue && snap.retryQueue.length)) {
        safeRemoveSession(LESSON_SESSION_KEY);
        return null;
      }
      return snap;
    } catch (e) {
      return null;
    }
  }

  function resumeSavedLesson(snap) {
    if (!snap || !snap.lesson) return;
    runner = {
      lesson: snap.lesson,
      course: window.LingoApp.COURSES[snap.lesson.courseId],
      queue: snap.queue.slice(),
      retryQueue: (snap.retryQueue || []).slice(),
      inRetryPhase: Boolean(snap.inRetryPhase),
      inRetryTransition: Boolean(snap.inRetryTransition),
      retryTotal: Number(snap.retryTotal || 0),
      index: Number(snap.index || 0),
      totalInitial: Number(snap.totalInitial || snap.lesson.questions.length),
      gradedTotal: Number(snap.gradedTotal || 1),
      answeredCount: Number(snap.answeredCount || 0),
      firstTryCorrect: Number(snap.firstTryCorrect || 0),
      combo: Number(snap.combo || 0),
      maxCombo: Number(snap.maxCombo || 0),
      checked: Boolean(snap.checked),
      lastCorrect: Boolean(snap.lastCorrect),
      feedbackNote: snap.feedbackNote || '',
      finished: false,
      selectedIdx: typeof snap.selectedIdx === 'number' ? snap.selectedIdx : null,
      selectedTiles: Array.isArray(snap.selectedTiles) ? snap.selectedTiles.slice() : [],
      matchSelectedLeft: null,
      matchSelectedRight: null,
      matchedPairIds: (snap.matchedPairIds && typeof snap.matchedPairIds === 'object') ? Object.assign({}, snap.matchedPairIds) : {},
      matchErrors: 0,
      typingValue: snap.typingValue || '',
      showListenText: false
    };
    document.getElementById('confetti-layer').innerHTML = '';
    openAccessibleDialog(document.getElementById('lesson-modal'), document.getElementById('lesson-close-btn'), requestCloseLesson);
    renderLessonStep();
  }

  function renderLearnTab() {
    const s = Storage.getState();
    const course = getCourse();
    const nextStep = findNextRecommendedStep(s.activeCourse);
    const savedSession = !runner ? loadLessonSession() : null;
    const nudgeUntil = Number(safeGetLocal('mangolingo_sync_nudge_until') || 0);
    const showSyncNudge = Boolean(Cloud && !Cloud.getUser() && s.stats.lessonsCompleted >= 3 && Date.now() > nudgeUntil);

    let html = '';
    if (savedSession) {
      html +=
        '<div class="resume-lesson-banner">' +
          '<div>' +
            '<strong>진행 중이던 레슨이 있습니다</strong>' +
            '<p class="side-subtext" style="margin:2px 0 0">' + esc(savedSession.lesson.title) + ' (' + (savedSession.index + 1) + ' / ' + savedSession.queue.length + ')</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn-primary" id="resume-lesson-btn">이어서 풀기</button>' +
            '<button type="button" class="btn-secondary" id="discard-lesson-btn">버리기</button>' +
          '</div>' +
        '</div>';
    }
    if (showSyncNudge) {
      html +=
        '<div class="sync-nudge-banner">' +
          '<div>' +
            '<strong>' + s.stats.lessonsCompleted + '개 레슨을 완료했어요! 학습 진도를 클라우드에 백업해 두세요.</strong>' +
            '<p class="side-subtext" style="margin:2px 0 0">Google 계정으로 로그인하면 다른 기기에서도 그대로 이어서 학습할 수 있습니다.</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn-google" id="nudge-signin-btn">' + ICONS.google + ' Google 동기화</button>' +
            '<button type="button" class="btn-secondary" id="nudge-dismiss-btn">7일간 숨기기</button>' +
          '</div>' +
        '</div>';
    }

    html +=
      '<section class="editorial-hero">' +
        '<div class="hero-left">' +
          '<div class="hero-eyebrow">' + esc(course.name) + ' · ' + esc(course.levelBadge) + '</div>' +
          '<h1 class="hero-title">오늘 어떤 <em>언어</em>를<br>차근차근 배워볼까요?</h1>' +
          '<p class="hero-subtitle">단어 익히기부터 예문 읽기, 문법 빈칸, 문장 조립까지 5단계 계단식으로 자연스럽게 익힙니다.</p>' +
          '<div class="hero-course-pills">' +
            '<button class="hero-course-pill ' + (s.activeCourse === 'zh' ? 'active' : '') + '" data-hero-course="zh">' +
              '<span class="hero-flag">中</span>' +
              '<div><strong>중국어</strong><small>HSK 1–3급</small></div>' +
            '</button>' +
            '<button class="hero-course-pill ' + (s.activeCourse === 'ja' ? 'active' : '') + '" data-hero-course="ja">' +
              '<span class="hero-flag">日</span>' +
              '<div><strong>일본어</strong><small>JLPT N5–N4</small></div>' +
            '</button>' +
          '</div>' +
          '<div class="section-filter-bar">' +
            '<button class="filter-pill ' + (sectionFilter === 'all' ? 'active' : '') + '" data-sec="all">전체 레벨</button>';

    course.sections.forEach(function (sec) {
      html += '<button class="filter-pill ' + (sectionFilter === sec.id ? 'active' : '') + '" data-sec="' + sec.id + '">' + esc(sec.level) + '</button>';
    });
    if (nextStep && nextStep.unit) {
      html += '<button class="jump-current-btn" id="jump-current-unit-btn" type="button">' + ICONS.compass + ' <span>현재 단원 이동 (' + esc(nextStep.unit.shortLabel || (nextStep.unit.number + '단원')) + ')</span></button>';
    }

    html +=
          '</div>' +
        '</div>' +
        '<div class="hero-bento">' +
          '<button class="bento-tile bento-marigold" id="bento-next-btn">' +
            '<span class="bento-watermark" aria-hidden="true" lang="' + langAttr(s.activeCourse) + '">' + (s.activeCourse === 'zh' ? '新' : '語') + '</span>' +
            '<div>' +
              '<span class="bento-tag">추천 다음 단계 · ' + nextStep.unit.number + '단원</span>' +
              '<div class="bento-title">' + esc(nextStep.meta.title) + '</div>' +
            '</div>' +
            '<span class="bento-action">지금 시작하기 →</span>' +
          '</button>' +
          '<button class="bento-tile bento-mint" id="bento-review-btn">' +
            '<div>' +
              '<span class="bento-tag">Daily Life</span>' +
              '<div class="bento-title">5분 빠른<br>혼합 복습</div>' +
            '</div>' +
            '<span class="bento-action">복습 열기 →</span>' +
          '</button>' +
          '<button class="bento-tile bento-burgundy" id="bento-dict-btn">' +
            '<div>' +
              '<span class="bento-tag">Vocabulary</span>' +
              '<div class="bento-title">단어장 &amp;<br>플래시카드</div>' +
            '</div>' +
            '<span class="bento-action">훑어보기 →</span>' +
          '</button>' +
        '</div>' +
      '</section>';

    const activeUnitId = nextStep && nextStep.unit ? nextStep.unit.id : (course.units[0] && course.units[0].id);
    const visibleUnits = course.units.filter(function (u) {
      return sectionFilter === 'all' || u.sectionId === sectionFilter;
    });
    const defaultOpenUnitId = visibleUnits.some(function (u) { return u.id === activeUnitId; })
      ? activeUnitId
      : (visibleUnits[0] && visibleUnits[0].id);

    let foundFirstCurrent = false;

    course.sections.forEach(function (sec) {
      if (sectionFilter !== 'all' && sectionFilter !== sec.id) return;

      html +=
        '<div class="section-header-box" style="--sec-color:' + sec.color + '">' +
          '<div>' +
            '<span class="section-level-tag" style="background:' + sec.color + '">' + esc(sec.level) + '</span>' +
            '<h2>' + esc(sec.title) + '</h2>' +
            '<p>' + esc(sec.description) + '</p>' +
          '</div>' +
        '</div>';

      course.units.forEach(function (unit, uIdx) {
        if (unit.sectionId !== sec.id) return;

        let unitDone = 0;
        for (let i = 0; i < 5; i++) {
          if (Storage.isLessonCompleted(course.id, unit.id, i)) unitDone += 1;
        }
        const unitPct = Math.round((unitDone / 5) * 100);
        const isExpanded = Object.prototype.hasOwnProperty.call(expandedUnits, unit.id)
          ? Boolean(expandedUnits[unit.id])
          : (unit.id === defaultOpenUnitId);

        html +=
          '<div class="unit-card' + (unit.isVocabUnit ? ' vocab-unit-card' : '') + (isExpanded ? '' : ' collapsed') + '" data-unit-card="' + esc(unit.id) + '" style="--unit-color:' + unit.color + '">' +
            '<div class="unit-card-head">' +
              '<button type="button" class="unit-toggle-btn" data-unit-toggle="' + esc(unit.id) + '" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' +
                '<div class="unit-head-left">' +
                  '<div class="unit-icon-box">' + (unit.isVocabUnit ? ('V' + unit.number) : String(unit.number).padStart(2, '0')) + '</div>' +
                  '<div>' +
                    '<div class="unit-eyebrow">' +
                      (unit.isVocabUnit ? esc(unit.badgeLabel || ('VOCAB ' + String(unit.number).padStart(2, '0'))) : ('UNIT ' + String(unit.number).padStart(2, '0'))) +
                      (unit.isVocabUnit ? ' <span class="vocab-unit-badge">공식 어휘 확장 · ' + unit.vocab.length + '단어</span>' : '') +
                    '</div>' +
                    '<h3>' + tgtAuto(unit.title, course.id) + '</h3>' +
                    '<p>' + esc(unit.subtitle) + '</p>' +
                  '</div>' +
                '</div>' +
                '<span class="unit-chevron" aria-hidden="true">' + ICONS.chevronRight + '</span>' +
              '</button>' +
              '<div class="unit-head-actions">' +
                '<span class="unit-progress-pill">' + unitDone + ' / 5 완료</span>' +
                '<button class="guidebook-btn" type="button" data-guidebook="' + unit.id + '">' + ICONS.book + ' 가이드북</button>' +
              '</div>' +
            '</div>' +
            '<div class="unit-mini-bar"><div class="unit-mini-fill" style="width:' + unitPct + '%;background:' + unit.color + '"></div></div>' +
            '<div class="staircase-list">';

        for (let lIdx = 0; lIdx < 5; lIdx++) {
          const meta = Engine.getUnitLessonMeta(unit, lIdx);
          const unlocked = Storage.isLessonUnlocked(course.id, uIdx, lIdx);
          const key = Storage.makeLessonKey(unit.id, lIdx);
          const comp = s.progress[course.id].completedLessons[key];
          const isCompleted = Boolean(comp);
          const isLegendary = Boolean(comp && comp.legendary);
          const isCurrent = unlocked && !isCompleted && !foundFirstCurrent;
          if (isCurrent) foundFirstCurrent = true;

          const cls = [
            'stair-step',
            !unlocked ? 'locked' : '',
            isCompleted ? 'completed' : '',
            isLegendary ? 'legendary' : '',
            isCurrent ? 'current' : ''
          ].filter(Boolean).join(' ');

          const dotIcon = !unlocked ? ICONS.lock : (isLegendary ? ICONS.star : (isCompleted ? ICONS.check : String(lIdx + 1)));
          const statusChip = !unlocked
            ? '잠김'
            : (isLegendary ? '마스터 완료' : (isCompleted ? '완료 · 복습' : (isCurrent ? '지금 시작 →' : '학습 가능')));

          html +=
            '<button class="' + cls + '" data-unit="' + unit.id + '" data-uidx="' + uIdx + '" data-lidx="' + lIdx + '">' +
              '<div class="stair-rail"><span class="stair-dot">' + dotIcon + '</span></div>' +
              '<div class="stair-content">' +
                '<div class="stair-meta-row">' +
                  '<span class="stair-stage-pill">' + esc(meta.stage || ('STEP 0' + (lIdx + 1))) + '</span>' +
                '</div>' +
                '<div class="stair-title">' + esc(meta.title) + '</div>' +
                '<div class="stair-sub">' + esc(meta.subtitle) + '</div>' +
              '</div>' +
              '<div class="stair-action-chip">' + statusChip + '</div>' +
            '</button>';
        }

        html += '</div></div>';
      });
    });

    const view = document.getElementById('main-view');
    view.innerHTML = html;

    const resumeBtn = document.getElementById('resume-lesson-btn');
    if (resumeBtn && savedSession) {
      resumeBtn.addEventListener('click', function () {
        resumeSavedLesson(savedSession);
      });
    }
    const discardBtn = document.getElementById('discard-lesson-btn');
    if (discardBtn) {
      discardBtn.addEventListener('click', function () {
        safeRemoveSession(LESSON_SESSION_KEY);
        renderLearnTab();
      });
    }
    const nudgeSignBtn = document.getElementById('nudge-signin-btn');
    if (nudgeSignBtn) {
      nudgeSignBtn.addEventListener('click', triggerGoogleSignIn);
    }
    const nudgeDismissBtn = document.getElementById('nudge-dismiss-btn');
    if (nudgeDismissBtn) {
      nudgeDismissBtn.addEventListener('click', function () {
        safeSetLocal('mangolingo_sync_nudge_until', Date.now() + 7 * 86400 * 1000);
        renderLearnTab();
      });
    }
    wireTrainingHubTabs(view);

    view.querySelectorAll('.hero-course-pill[data-hero-course]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cid = btn.dataset.heroCourse;
        if (cid !== Storage.getState().activeCourse) {
          Storage.setActiveCourse(cid);
          charSubTab = 'primary';
          sectionFilter = 'all';
          dictLevel = 'all';
          dictUnit = 'all';
          dictStatus = 'all';
          flashIndex = 0;
          flashFlipped = false;
          composeLevel = 'all';
          composeStatus = 'all';
          composeSelectedId = null;
          composeInput = '';
          composeResult = null;
          composeHints = { vocab: false, grammar: false, reading: false };
          renderAll();
          const c = window.LingoApp.COURSES[cid];
          showToast(c.name + ' (' + c.levelBadge + ') 코스로 전환했습니다.');
        }
      });
    });

    const bentoNext = document.getElementById('bento-next-btn');
    if (bentoNext) bentoNext.addEventListener('click', startNextRecommendedLesson);

    const bentoReview = document.getElementById('bento-review-btn');
    if (bentoReview) {
      bentoReview.addEventListener('click', function () {
        startLesson(Engine.generateQuickReviewLesson(s.activeCourse));
      });
    }

    const bentoDict = document.getElementById('bento-dict-btn');
    if (bentoDict) {
      bentoDict.addEventListener('click', function () {
        navigateToTab('dictionary');
      });
    }

    view.querySelectorAll('.filter-pill[data-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sectionFilter = btn.dataset.sec;
        renderLearnTab();
      });
    });

    const jumpBtn = document.getElementById('jump-current-unit-btn');
    if (jumpBtn && nextStep && nextStep.unit) {
      jumpBtn.addEventListener('click', function () {
        sectionFilter = 'all';
        expandedUnits[nextStep.unit.id] = true;
        renderLearnTab();
        const cardEl = document.querySelector('[data-unit-card="' + nextStep.unit.id + '"]');
        if (cardEl) cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    view.querySelectorAll('[data-unit-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const uid = btn.dataset.unitToggle;
        const cardEl = view.querySelector('[data-unit-card="' + uid + '"]');
        const nextOpen = cardEl ? cardEl.classList.contains('collapsed') : !Boolean(expandedUnits[uid]);
        expandedUnits[uid] = nextOpen;
        if (cardEl) {
          cardEl.classList.toggle('collapsed', !nextOpen);
          btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        }
      });
    });

    view.querySelectorAll('.guidebook-btn[data-guidebook]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openGuidebook(btn.dataset.guidebook);
      });
    });

    view.querySelectorAll('.stair-step').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const unitId = btn.dataset.unit;
        const uIdx = Number(btn.dataset.uidx);
        const lIdx = Number(btn.dataset.lidx);
        if (!Storage.isLessonUnlocked(course.id, uIdx, lIdx)) {
          showToast('이전 단계를 완료하거나 프로필 설정의 "모든 레슨 열기"를 켜면 바로 학습할 수 있어요.');
          return;
        }
        startLesson(Engine.generateLesson(course.id, unitId, lIdx));
      });
    });
  }

  function openGuidebook(unitId) {
    const course = getCourse();
    const unit = course.units.find(function (u) { return u.id === unitId; });
    if (!unit) return;

    document.getElementById('guidebook-badge').textContent = course.name + ' · ' + (unit.isVocabUnit ? ('어휘 ' + unit.number) : (unit.number + '단원')) + ' 가이드북';
    document.getElementById('guidebook-title').innerHTML = esc(unit.isVocabUnit ? (unit.badgeLabel || ('VOCAB ' + String(unit.number).padStart(2, '0'))) : ('UNIT ' + String(unit.number).padStart(2, '0'))) + ' · ' + tgtAuto(unit.title, course.id);

    let html = '<p style="font-size:15px;line-height:1.6;margin-top:0">' + esc(unit.guidebook.summary) + '</p>';
    const grammarPoints = (unit.guidebook && unit.guidebook.grammarPoints) || [];
    if (grammarPoints.length > 0) {
      html += '<h3 style="margin:18px 0 10px">핵심 문법 포인트</h3>';
      grammarPoints.forEach(function (gp) {
        html +=
          '<div class="grammar-card">' +
            '<div class="grammar-pattern">' + esc(gp.pattern) + '</div>' +
            '<div style="font-size:13px;font-weight:700;margin:4px 0">' + esc(gp.meaning) + '</div>' +
            '<p style="font-size:13px;color:var(--text-muted);margin:6px 0 0;line-height:1.5">' + esc(gp.explanation) + '</p>';

        gp.examples.forEach(function (ex) {
          html +=
            '<div class="grammar-example">' +
              '<div>' +
                '<div style="font-weight:700;font-size:16px" lang="' + langAttr(course.id) + '">' + esc(ex.target) + '</div>' +
                '<div style="font-size:12px;color:var(--reading);font-weight:700">' + tgtAuto(formatReading(ex.reading, course.id), course.id) + '</div>' +
                '<div style="font-size:13px;color:var(--text-muted)">' + esc(ex.ko) + '</div>' +
              '</div>' +
              '<button class="audio-btn" style="width:40px;height:40px;font-size:16px" data-speak="' + esc(ex.target) + '" aria-label="예문 듣기">' + ICONS.speaker + '</button>' +
            '</div>';
        });
        html += '</div>';
      });
    }

    const cNote = unit.guidebook && unit.guidebook.cultureNote;
    if (cNote && cNote.title && cNote.body) {
      html +=
        '<div class="guidebook-culture-card">' +
          '<div class="guidebook-culture-eyebrow">현지 문화 · 언어 팁</div>' +
          '<h4 class="guidebook-culture-title">' + esc(cNote.title) + '</h4>' +
          '<p class="guidebook-culture-body">' + esc(cNote.body) + '</p>' +
        '</div>';
    }

    html += '<h3 style="margin:20px 0 10px">이 단원의 핵심 단어 (' + unit.vocab.length + '개)</h3><div class="dict-list">';
    unit.vocab.forEach(function (v) {
      html +=
        '<div class="dict-item">' +
          '<div>' +
            '<span class="dict-word" lang="' + langAttr(course.id) + '">' + esc(v.text) + '</span>' +
            '<span class="dict-reading">' + tgtAuto(formatReading(v.reading, course.id), course.id) + '</span>' +
            '<div class="dict-ko">' + esc(v.ko) + '</div>' +
          '</div>' +
          '<button class="audio-btn" style="width:40px;height:40px;font-size:16px" data-speak="' + esc(v.text) + '" aria-label="단어 듣기">' + ICONS.speaker + '</button>' +
        '</div>';
    });
    html += '</div>';

    const body = document.getElementById('guidebook-body');
    body.innerHTML = html;
    body.querySelectorAll('[data-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.speak, course.ttsLang, false);
      });
    });

    openAccessibleDialog(document.getElementById('guidebook-modal'), document.getElementById('guidebook-close-btn'), closeGuidebook);
  }

  function closeGuidebook() {
    closeAccessibleDialog(document.getElementById('guidebook-modal'));
  }

  // ==================== CHARACTERS TAB ====================
  function renderCharactersTab() {
    const s = Storage.getState();
    const course = getCourse();
    const charData = window.LingoApp.CHARACTERS[s.activeCourse];
    const view = document.getElementById('main-view');

    if (s.activeCourse === 'zh') {
      let html =
        renderTrainingHubBar() +
        '<div class="subtabs">' +
          '<button class="subtab-btn ' + (charSubTab === 'primary' ? 'active' : '') + '" data-ctab="primary">성조 연습 (4성+경성)</button>' +
          '<button class="subtab-btn ' + (charSubTab === 'secondary' ? 'active' : '') + '" data-ctab="secondary">성모·운모표</button>' +
          '<button class="subtab-btn ' + (charSubTab === 'writing' ? 'active' : '') + '" data-ctab="writing">한자 필기 연습</button>' +
          '<button class="subtab-btn ' + (charSubTab === 'quiz' ? 'active' : '') + '" data-ctab="quiz">성조 구별 퀴즈</button>' +
        '</div>';

      if (charSubTab === 'writing') {
        renderWritingStudio(view, course, html);
        return;
      }

      if (charSubTab === 'primary') {
        html += '<p class="side-subtext" style="margin-bottom:16px">중국어는 같은 발음이라도 <strong>성조(음의 높낮이)</strong>에 따라 뜻이 완전히 달라집니다. 아래 예시 버튼을 눌러 소리를 들어보세요!</p>';
        html += '<div class="tone-cards-grid">';
        charData.tones.forEach(function (t) {
          html +=
            '<div class="tone-card">' +
              '<div class="tone-card-head">' +
                '<div><strong>' + esc(t.name) + '</strong><div style="font-size:12px;color:var(--text-muted)">' + esc(t.pitch) + '</div></div>' +
                '<svg width="96" height="60" viewBox="0 0 120 84" aria-hidden="true">' +
                  '<line x1="10" y1="20" x2="110" y2="20" stroke="var(--border)" stroke-dasharray="3"/>' +
                  '<line x1="10" y1="45" x2="110" y2="45" stroke="var(--border)" stroke-dasharray="3"/>' +
                  '<line x1="10" y1="70" x2="110" y2="70" stroke="var(--border)" stroke-dasharray="3"/>' +
                  '<path d="' + t.svgPath + '" fill="none" stroke="' + t.color + '" stroke-width="6" stroke-linecap="round"/>' +
                '</svg>' +
              '</div>' +
              '<p style="font-size:13px;color:var(--text-muted);margin:0;line-height:1.5">' + esc(t.description) + '</p>' +
              '<div class="tone-examples">';
          t.examples.forEach(function (ex) {
            html += '<button class="tone-ex-btn" data-speak="' + esc(ex.text) + '">' + ICONS.speaker + ' ' + tgt(ex.text, 'zh') + ' (' + esc(formatReading(ex.reading, 'zh')) + ') · ' + esc(ex.ko) + '</button>';
          });
          html += '</div></div>';
        });
        html += '</div>';
      } else if (charSubTab === 'secondary') {
        html += '<h3>성모 (자음 21개)</h3><div class="pinyin-grid">';
        charData.initials.forEach(function (it) {
          html +=
            '<button class="pinyin-card" data-speak="' + esc(it.hanzi) + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center">' +
                '<strong style="font-size:20px;color:var(--indigo)">' + esc(it.symbol) + '</strong>' +
                '<span style="font-size:13px;font-weight:700">' + tgt(it.hanzi, 'zh') + ' [' + esc(formatReading(it.example, 'zh')) + ']</span>' +
              '</div>' +
              '<div style="font-size:12px;font-weight:700;margin-top:4px">' + esc(it.ko) + '</div>' +
              '<div style="font-size:12px;color:var(--text-muted);margin-top:3px">' + esc(it.hint) + '</div>' +
            '</button>';
        });
        html += '</div><h3>운모 (주요 모음 18개)</h3><div class="pinyin-grid">';
        charData.finals.forEach(function (fn) {
          html +=
            '<button class="pinyin-card" data-speak="' + esc(fn.hanzi) + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center">' +
                '<strong style="font-size:20px;color:var(--reading)">' + esc(fn.symbol) + '</strong>' +
                '<span style="font-size:13px;font-weight:700">' + tgt(fn.hanzi, 'zh') + ' [' + esc(formatReading(fn.example, 'zh')) + ']</span>' +
              '</div>' +
              '<div style="font-size:12px;font-weight:700;margin-top:4px">' + esc(fn.ko) + '</div>' +
              '<div style="font-size:12px;color:var(--text-muted);margin-top:3px">' + esc(fn.hint) + '</div>' +
            '</button>';
        });
        html += '</div>';
      } else {
        html +=
          '<div class="side-card" style="text-align:center;padding:34px 20px">' +
            '<div class="summary-trophy" style="width:56px;height:56px">' + ICONS.headphones + '</div>' +
            '<h2>중국어 성조 구별 퀴즈</h2>' +
            '<p class="side-subtext" style="max-width:420px;margin:8px auto 20px">원어민 발음을 듣고 1성·2성·3성·4성을 정확하게 구별해 보세요! (8문제)</p>' +
            '<button class="btn-primary" id="start-char-quiz-btn">성조 퀴즈 시작하기</button>' +
          '</div>';
      }

      view.innerHTML = html;
      wireCharacterListeners(view, course.ttsLang, 'zh');
      return;
    }

    // Japanese Hiragana / Katakana
    const mode = charSubTab === 'secondary' ? 'katakana' : 'hiragana';
    let html =
      renderTrainingHubBar() +
      '<div class="subtabs">' +
        '<button class="subtab-btn ' + (charSubTab === 'primary' ? 'active' : '') + '" data-ctab="primary">あ 히라가나 (46자+탁음)</button>' +
        '<button class="subtab-btn ' + (charSubTab === 'secondary' ? 'active' : '') + '" data-ctab="secondary">ア 가타카나 (46자+탁음)</button>' +
        '<button class="subtab-btn ' + (charSubTab === 'writing' ? 'active' : '') + '" data-ctab="writing">필기 연습</button>' +
        '<button class="subtab-btn ' + (charSubTab === 'quiz' ? 'active' : '') + '" data-ctab="quiz">가나 퀴즈</button>' +
      '</div>';

    if (charSubTab === 'writing') {
      renderWritingStudio(view, course, html);
      return;
    }

    if (charSubTab === 'quiz') {
      html +=
        '<div class="practice-grid">' +
          '<div class="practice-card">' +
            '<div class="practice-icon">あ</div>' +
            '<h3>히라가나 집중 퀴즈</h3>' +
            '<p>기본 46자 히라가나의 모양과 발음을 듣고 맞히는 8문제 퀴즈입니다.</p>' +
            '<button class="btn-primary" data-kana-quiz="hiragana">히라가나 퀴즈 시작</button>' +
          '</div>' +
          '<div class="practice-card">' +
            '<div class="practice-icon">ア</div>' +
            '<h3>가타카나 집중 퀴즈</h3>' +
            '<p>외래어 표기에 쓰이는 가타카나를 빠르게 익히는 8문제 퀴즈입니다.</p>' +
            '<button class="btn-blue" data-kana-quiz="katakana">가타카나 퀴즈 시작</button>' +
          '</div>' +
        '</div>';
      view.innerHTML = html;
      wireCharacterListeners(view, course.ttsLang, 'ja');
      return;
    }

    const table = charData[mode];
    const activeChar = selectedKana || table.basic[0];
    html +=
      '<div class="kana-detail-bar">' +
        '<div class="kana-detail-char" lang="ja">' + esc(activeChar.char) + '</div>' +
        '<div style="flex:1">' +
          '<div style="font-size:18px;font-weight:700">' + esc(activeChar.romaji) + ' · [' + esc(activeChar.ko) + ']</div>' +
          '<div style="font-size:13px;color:var(--text-muted);margin-top:4px">암기 팁: ' + esc(activeChar.mnemonic) + '</div>' +
        '</div>' +
        '<button class="btn-secondary kana-write-jump-btn" id="kana-try-write-btn" type="button">' + ICONS.pen + ' 써보기</button>' +
        '<button class="audio-btn" data-speak="' + esc(activeChar.char) + '" aria-label="발음 듣기">' + ICONS.speaker + '</button>' +
      '</div>';

    html += '<h3>청음 (기본 오십음도)</h3><div class="kana-grid">';
    table.basic.forEach(function (item) {
      if (!item) {
        html += '<div class="kana-cell empty"></div>';
        return;
      }
      html +=
        '<button class="kana-cell" data-kana="' + esc(item.char) + '">' +
          '<span class="kana-char" lang="ja">' + esc(item.char) + '</span>' +
          '<span class="kana-romaji">' + esc(item.romaji) + ' · ' + esc(item.ko) + '</span>' +
        '</button>';
    });
    html += '</div><h3>탁음 · 반탁음</h3><div class="kana-grid">';
    table.dakuten.forEach(function (item) {
      html +=
        '<button class="kana-cell" data-kana="' + esc(item.char) + '">' +
          '<span class="kana-char" lang="ja">' + esc(item.char) + '</span>' +
          '<span class="kana-romaji">' + esc(item.romaji) + ' · ' + esc(item.ko) + '</span>' +
        '</button>';
    });
    html += '</div>';

    view.innerHTML = html;
    wireCharacterListeners(view, course.ttsLang, 'ja', table);

    const tryWriteBtn = document.getElementById('kana-try-write-btn');
    if (tryWriteBtn) {
      tryWriteBtn.addEventListener('click', function () {
        writingFilter.ja = mode;
        writingSelectedChar.ja = activeChar.char;
        charSubTab = 'writing';
        renderCharactersTab();
      });
    }
  }

  function renderWritingStudio(view, course, subtabsHtml) {
    if (!Writing) return;
    const s = Storage.getState();
    const cid = s.activeCourse;
    const filterVal = writingFilter[cid] || (cid === 'zh' ? 'all' : 'hiragana');
    const bank = Writing.getCharacterBank(cid, filterVal);
    const writtenMap = Storage.getWrittenChars(cid);

    let activeItem = bank.find(function (x) { return x.char === writingSelectedChar[cid]; }) || bank[0] || null;
    if (activeItem) writingSelectedChar[cid] = activeItem.char;

    const activeIdx = activeItem ? bank.findIndex(function (x) { return x.char === activeItem.char; }) : 0;
    const isStrokeCapable = Boolean(activeItem && (activeItem.kind === 'hanzi' || activeItem.kind === 'kanji') && Writing.hasStrokeEngine());
    const effectiveMode = isStrokeCapable ? writingMode : 'canvas';

    let doneCount = 0;
    bank.forEach(function (it) {
      if (writtenMap[it.char]) doneCount += 1;
    });

    const filterOptions = cid === 'zh'
      ? [
          { id: 'all', label: '전체 (' + Writing.getCharacterBank('zh', 'all').length + '자)' },
          { id: 's1', label: 'HSK 1' },
          { id: 's2', label: 'HSK 2' },
          { id: 's3', label: 'HSK 3' }
        ]
      : [
          { id: 'hiragana', label: '히라가나 (46자)' },
          { id: 'katakana', label: '가타카나 (46자)' },
          { id: 'kanji', label: '기초 한자 (' + Writing.getCharacterBank('ja', 'kanji').length + '자)' }
        ];

    let html = subtabsHtml +
      '<div class="writing-toolbar">' +
        '<div class="section-filter-bar" style="margin:0">' +
          filterOptions.map(function (f) {
            return '<button class="filter-pill ' + (filterVal === f.id ? 'active' : '') + '" data-wfilter="' + f.id + '" type="button">' + esc(f.label) + '</button>';
          }).join('') +
        '</div>' +
        '<span class="writing-progress-pill">연습 완료 ' + doneCount + ' / ' + bank.length + '</span>' +
      '</div>';

    if (!activeItem) {
      view.innerHTML = html + '<div class="side-card">표시할 문자가 없습니다.</div>';
      wireCharacterListeners(view, course.ttsLang, cid);
      return;
    }

    const detailReadingHtml = activeItem.kind === 'kana'
      ? (esc(activeItem.romaji) + ' · [' + esc(activeItem.ko) + ']')
      : ((activeItem.word ? tgtAuto(activeItem.word, cid) + ' ' : '') + '(' + tgtAuto(formatReading(activeItem.reading || '', cid), cid) + ') · ' + esc(activeItem.ko || ''));
    const detailSub = activeItem.kind === 'kana'
      ? (activeItem.mnemonic ? '암기 팁: ' + activeItem.mnemonic : '')
      : (activeItem.level || '');

    const prevRecord = writtenMap[activeItem.char];

    html +=
      '<div class="writing-studio-layout">' +
        '<div class="writing-pad-card">' +
          '<div class="writing-char-header">' +
            '<div class="writing-char-badge" lang="' + langAttr(cid) + '">' + esc(activeItem.char) + '</div>' +
            '<div class="writing-char-meta">' +
              '<div class="writing-char-reading">' + detailReadingHtml + '</div>' +
              '<div class="writing-char-sub">' + esc(detailSub) + (prevRecord ? (' · 최고 ' + prevRecord.bestScore + '점 (' + prevRecord.count + '회)') : '') + '</div>' +
            '</div>' +
            '<button class="audio-btn" id="writing-speak-btn" type="button" aria-label="발음 듣기">' + ICONS.speaker + '</button>' +
          '</div>' +

          '<div class="writing-controls-row">' +
            (isStrokeCapable
              ? '<div class="writing-seg">' +
                  '<button class="writing-seg-btn ' + (effectiveMode === 'stroke' ? 'active' : '') + '" data-wmode="stroke" type="button">획순 퀴즈</button>' +
                  '<button class="writing-seg-btn ' + (effectiveMode === 'canvas' ? 'active' : '') + '" data-wmode="canvas" type="button">자유 필기</button>' +
                '</div>'
              : '<span class="writing-mode-chip">자유 필기 · 모양 채점</span>') +
            '<div class="writing-seg">' +
              '<button class="writing-seg-btn ' + (writingGuide === 'normal' ? 'active' : '') + '" data-wguide="normal" type="button">따라 쓰기</button>' +
              '<button class="writing-seg-btn ' + (writingGuide === 'faint' ? 'active' : '') + '" data-wguide="faint" type="button">흐리게</button>' +
              '<button class="writing-seg-btn ' + (writingGuide === 'blank' ? 'active' : '') + '" data-wguide="blank" type="button">' + (activeItem.kind === 'kana' ? '백지 테스트' : '백지') + '</button>' +
            '</div>' +
          '</div>' +

          '<div id="writing-stage" class="writing-stage-wrap"></div>' +
          '<div id="writing-feedback" class="writing-feedback-bar">가이드 선 위에 손가락이나 마우스로 직접 써보세요.</div>' +

          '<div class="writing-actions-row">' +
            (effectiveMode === 'stroke'
              ? '<button class="btn-secondary" id="writing-animate-btn" type="button">' + ICONS.play + ' 획순 보기</button>' +
                '<button class="btn-secondary" id="writing-reset-btn" type="button">' + ICONS.refresh + ' 다시 쓰기</button>'
              : '<button class="btn-secondary" id="writing-undo-btn" type="button">' + ICONS.undo + ' 되돌리기</button>' +
                '<button class="btn-secondary" id="writing-clear-btn" type="button">' + ICONS.trash + ' 지우기</button>' +
                '<button class="btn-primary" id="writing-eval-btn" type="button">채점하기</button>') +
            '<button class="btn-secondary" id="writing-next-btn" type="button">다음 글자 ' + ICONS.chevronRight + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="writing-picker-card">' +
          '<div class="writing-picker-head">' +
            '<strong>글자 선택</strong>' +
            '<span>' + doneCount + ' / ' + bank.length + ' 완료</span>' +
          '</div>' +
          '<div class="writing-picker-grid">' +
            bank.map(function (it) {
              const isAct = it.char === activeItem.char;
              const isDone = Boolean(writtenMap[it.char]);
              return '<button class="writing-char-chip ' + (isAct ? 'active' : '') + ' ' + (isDone ? 'done' : '') + '" data-wchar="' + esc(it.char) + '" lang="' + langAttr(cid) + '" type="button" title="' + esc(it.reading || it.romaji || '') + '">' +
                esc(it.char) +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';

    view.innerHTML = html;
    wireCharacterListeners(view, course.ttsLang, cid);

    const feedbackEl = document.getElementById('writing-feedback');
    const stageEl = document.getElementById('writing-stage');
    const speakTarget = activeItem.kind === 'kana' ? activeItem.char : (activeItem.word || activeItem.char);

    const ctrl = Writing.mount(stageEl, {
      char: activeItem.char,
      kind: activeItem.kind,
      mode: effectiveMode,
      guideLevel: writingGuide,
      darkMode: isDarkResolved(),
      onStatus: function (msg) {
        if (feedbackEl) {
          feedbackEl.className = 'writing-feedback-bar';
          feedbackEl.textContent = msg;
        }
      },
      onComplete: function (res) {
        const entry = Storage.recordWritingPractice(cid, activeItem.char, res.score);
        if (res.score >= 65) Audio.playCorrect();
        else Audio.playWrong();

        if (feedbackEl) {
          feedbackEl.className = 'writing-feedback-bar ' + (res.score >= 65 ? 'pass' : 'retry');
          if (res.mode === 'stroke') {
            feedbackEl.textContent = '획순 완주! ' + res.score + '점 (실수 ' + res.mistakes + '회) · 기록 저장됨';
          } else if (res.score >= 65) {
            feedbackEl.textContent = '잘 썼습니다! ' + res.score + '점 (최고 ' + (entry ? entry.bestScore : res.score) + '점) · 기록 저장됨';
          } else {
            feedbackEl.textContent = res.score + '점 · 가이드 모양과 비교해서 조금 더 닮게 다시 써보세요.';
          }
        }
        renderHeaderAndNav();
        const chip = view.querySelector('.writing-char-chip[data-wchar="' + activeItem.char.replace(/"/g, '\\"') + '"]');
        if (chip && res.score >= 65) chip.classList.add('done');
      },
      onFallbackCanvas: function () {
        writingMode = 'canvas';
        renderWritingStudio(view, course, subtabsHtml);
        showToast('획순 데이터를 불러오지 못해 자유 필기 모드로 전환했습니다.');
      }
    });

    const spBtn = document.getElementById('writing-speak-btn');
    if (spBtn) {
      spBtn.addEventListener('click', function () {
        Audio.speak(speakTarget, course.ttsLang, false);
      });
    }

    const animBtn = document.getElementById('writing-animate-btn');
    if (animBtn && ctrl && ctrl.animate) {
      animBtn.addEventListener('click', function () { ctrl.animate(); });
    }
    const resetBtn = document.getElementById('writing-reset-btn');
    if (resetBtn && ctrl && ctrl.reset) {
      resetBtn.addEventListener('click', function () { ctrl.reset(); });
    }
    const undoBtn = document.getElementById('writing-undo-btn');
    if (undoBtn && ctrl && ctrl.undo) {
      undoBtn.addEventListener('click', function () { ctrl.undo(); });
    }
    const clearBtn = document.getElementById('writing-clear-btn');
    if (clearBtn && ctrl && ctrl.clear) {
      clearBtn.addEventListener('click', function () { ctrl.clear(); });
    }
    const evalBtn = document.getElementById('writing-eval-btn');
    if (evalBtn && ctrl && ctrl.evaluate) {
      evalBtn.addEventListener('click', function () {
        const res = ctrl.evaluate();
        if (res && res.empty && feedbackEl) {
          feedbackEl.className = 'writing-feedback-bar retry';
          feedbackEl.textContent = '먼저 글자를 쓴 다음 채점하기를 눌러주세요.';
        }
      });
    }

    const nextBtn = document.getElementById('writing-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        const nextItem = bank[(activeIdx + 1) % bank.length];
        if (nextItem) {
          writingSelectedChar[cid] = nextItem.char;
          renderCharactersTab();
        }
      });
    }

    view.querySelectorAll('[data-wfilter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        writingFilter[cid] = btn.dataset.wfilter;
        writingSelectedChar[cid] = null;
        renderCharactersTab();
      });
    });

    view.querySelectorAll('[data-wmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        writingMode = btn.dataset.wmode;
        renderCharactersTab();
      });
    });

    view.querySelectorAll('[data-wguide]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        writingGuide = btn.dataset.wguide;
        if (ctrl && ctrl.setGuideLevel) {
          ctrl.setGuideLevel(writingGuide);
          view.querySelectorAll('[data-wguide]').forEach(function (b) {
            b.classList.toggle('active', b.dataset.wguide === writingGuide);
          });
          if (ctrl.kind === 'stroke') {
            renderCharactersTab();
          }
        }
      });
    });

    view.querySelectorAll('.writing-char-chip[data-wchar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        writingSelectedChar[cid] = btn.dataset.wchar;
        renderCharactersTab();
      });
    });
  }

  function wireCharacterListeners(view, ttsLang, courseId, kanaTable) {
    wireTrainingHubTabs(view);
    view.querySelectorAll('.subtab-btn[data-ctab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        charSubTab = btn.dataset.ctab;
        selectedKana = null;
        renderCharactersTab();
      });
    });

    view.querySelectorAll('[data-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.speak, ttsLang, false);
      });
    });

    view.querySelectorAll('.kana-cell[data-kana]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const ch = btn.dataset.kana;
        const all = kanaTable.basic.concat(kanaTable.dakuten).filter(Boolean);
        selectedKana = all.find(function (x) { return x.char === ch; }) || null;
        Audio.speak(ch, ttsLang, false);
        renderCharactersTab();
      });
    });

    const zhQuizBtn = document.getElementById('start-char-quiz-btn');
    if (zhQuizBtn) {
      zhQuizBtn.addEventListener('click', function () {
        startLesson(Engine.generateCharacterQuiz('zh'));
      });
    }

    view.querySelectorAll('[data-kana-quiz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startLesson(Engine.generateCharacterQuiz('ja', btn.dataset.kanaQuiz));
      });
    });
  }

  // ==================== COMPOSE TAB ====================
  function renderComposeTab() {
    ensureVisualViewportDocking();
    const s = Storage.getState();
    const course = getCourse();
    const view = document.getElementById('main-view');
    if (!Compose) {
      view.innerHTML = renderTrainingHubBar() + '<div class="empty-state">작문 모듈을 불러올 수 없습니다.</div>';
      wireTrainingHubTabs(view);
      return;
    }

    const allItems = Compose.getItems(s.activeCourse);
    const composedMap = Storage.getComposedSentences(s.activeCourse);
    const sectionMap = {};
    course.sections.forEach(function (sec) {
      sectionMap[sec.id] = sec;
    });
    if (composeLevel !== 'all' && !sectionMap[composeLevel]) {
      composeLevel = 'all';
    }

    const secStats = {};
    course.sections.forEach(function (sec) {
      secStats[sec.id] = { count: 0, passed: 0 };
    });
    allItems.forEach(function (it) {
      const rec = composedMap[it.id];
      if (secStats[it.sectionId]) {
        secStats[it.sectionId].count += 1;
        if (rec && rec.passed) secStats[it.sectionId].passed += 1;
      }
    });

    const scopeItems = composeLevel === 'all'
      ? allItems
      : allItems.filter(function (it) { return it.sectionId === composeLevel; });

    let scopePassed = 0;
    scopeItems.forEach(function (it) {
      if (composedMap[it.id] && composedMap[it.id].passed) scopePassed += 1;
    });
    const scopePct = scopeItems.length ? Math.round((scopePassed / scopeItems.length) * 100) : 0;
    const activeSec = composeLevel !== 'all' ? sectionMap[composeLevel] : null;

    const filtered = scopeItems.filter(function (it) {
      const rec = composedMap[it.id];
      const isPassed = Boolean(rec && rec.passed);
      const isReview = !isPassed && Boolean(rec && rec.count > 0);
      if (composeStatus === 'passed' && !isPassed) return false;
      if (composeStatus === 'review' && !isReview) return false;
      if (composeStatus === 'unpassed' && isPassed) return false;
      return true;
    });

    const statusLabels = { all: '전체 문항', unpassed: '미완료만', review: '재도전 필요', passed: '완료만' };
    const statusOptionsHtml =
      '<option value="all" ' + (composeStatus === 'all' ? 'selected' : '') + '>전체 문항</option>' +
      '<option value="unpassed" ' + (composeStatus === 'unpassed' ? 'selected' : '') + '>미완료만</option>' +
      '<option value="review" ' + (composeStatus === 'review' ? 'selected' : '') + '>재도전 필요</option>' +
      '<option value="passed" ' + (composeStatus === 'passed' ? 'selected' : '') + '>완료만</option>';

    let levelTabsInner =
      '<button type="button" class="dict-level-tab ' + (composeLevel === 'all' ? 'active' : '') + '" data-clevel="all">' +
        '<span>전체</span><span class="dict-level-count">' + allItems.length + '</span>' +
      '</button>';
    course.sections.forEach(function (sec) {
      const cnt = secStats[sec.id] ? secStats[sec.id].count : 0;
      levelTabsInner +=
        '<button type="button" class="dict-level-tab ' + (composeLevel === sec.id ? 'active' : '') + '" data-clevel="' + esc(sec.id) + '">' +
          '<span class="dict-level-dot" style="background:' + esc(sec.color) + '"></span>' +
          '<span>' + esc(sec.level) + '</span>' +
          '<span class="dict-level-count">' + cnt + '</span>' +
        '</button>';
    });

    let html =
      renderTrainingHubBar() +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">' +
        '<div>' +
          '<h2 style="margin:0">' + esc(course.name) + ' 직접 작문 스튜디오</h2>' +
          '<p class="side-subtext" style="margin:4px 0 0">한국어 제시문을 보고 목표 언어로 직접 문장을 써 보세요. (한자·병음 / 한자·가나·로마자 모두 인식)</p>' +
        '</div>' +
        '<div class="subtabs" style="margin:0">' +
          '<button class="subtab-btn ' + (composeMode === 'studio' ? 'active' : '') + '" data-cmode="studio">직접 작문</button>' +
          '<button class="subtab-btn ' + (composeMode === 'list' ? 'active' : '') + '" data-cmode="list">문항 목록 (' + filtered.length + ')</button>' +
        '</div>' +
      '</div>' +
      '<div class="compose-filters-desktop">' +
        '<div class="dict-level-tabs" role="tablist" aria-label="급수별 작문">' + levelTabsInner + '</div>' +
      '</div>' +
      '<div class="compose-mobile-filter-bar">' +
        '<span class="compose-mobile-filter-summary">' + (activeSec ? esc(activeSec.level) : '전체 급수') + ' · ' + esc(statusLabels[composeStatus] || '전체 문항') + ' (' + filtered.length + ')</span>' +
        '<button type="button" class="btn-secondary compose-filter-open-btn" id="compose-open-filter-btn">필터 변경</button>' +
      '</div>';

    if (composeFilterOpen) {
      html +=
        '<div class="compose-filter-sheet-backdrop" id="compose-filter-sheet-backdrop" role="dialog" aria-modal="true" aria-label="작문 필터">' +
          '<div class="compose-filter-sheet">' +
            '<div class="compose-filter-sheet-head">' +
              '<strong>급수 · 상태 필터</strong>' +
              '<button type="button" class="btn-secondary" id="compose-close-filter-btn">완료</button>' +
            '</div>' +
            '<div class="dict-level-tabs" style="flex-wrap:wrap">' + levelTabsInner + '</div>' +
            '<div style="margin-top:12px">' +
              '<select id="compose-status-select-mobile" class="compose-status-select" style="width:100%" aria-label="작문 상태 필터">' +
                statusOptionsHtml +
              '</select>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    html +=
      '<div class="dict-level-summary">' +
        '<div class="dict-level-summary-top">' +
          '<strong>' + (activeSec ? esc(activeSec.level + ' · ' + activeSec.title) : '전체 급수 작문') + '</strong>' +
          '<div class="dict-level-summary-meta">' +
            '<span>완료 ' + scopePassed + ' / ' + scopeItems.length + ' (' + scopePct + '%)</span>' +
            '<select id="compose-status-select" class="compose-status-select compose-desktop-status" aria-label="작문 상태 필터">' +
              statusOptionsHtml +
            '</select>' +
          '</div>' +
        '</div>' +
        '<div class="xp-bar-track"><div class="xp-bar-fill" style="width:' + scopePct + '%;background:' + (activeSec ? esc(activeSec.color) : 'var(--accent)') + '"></div></div>' +
      '</div>';

    if (!filtered.length) {
      html += '<div class="empty-state">선택한 조건에 해당하는 작문 문항이 없습니다. 상태 필터를 "전체 문항"으로 바꿔 보세요.</div>';
      view.innerHTML = html;
      wireComposeStaticEvents([]);
      return;
    }

    let currentIdx = filtered.findIndex(function (it) { return it.id === composeSelectedId; });
    if (currentIdx === -1) {
      const firstUnpassed = filtered.findIndex(function (it) {
        return !(composedMap[it.id] && composedMap[it.id].passed);
      });
      currentIdx = firstUnpassed !== -1 ? firstUnpassed : 0;
      composeSelectedId = filtered[currentIdx].id;
    }
    const item = filtered[currentIdx];
    const rec = composedMap[item.id];
    const showReading = Boolean(s.settings.showReading);

    if (composeMode === 'list') {
      html += '<div class="compose-list">';
      filtered.forEach(function (it) {
        const r = composedMap[it.id];
        const statusCls = (r && r.passed) ? 'is-passed' : ((r && r.count > 0) ? 'is-review' : 'is-new');
        const statusTxt = (r && r.passed) ? '완료' : ((r && r.count > 0) ? '복습' : '미완료');
        html +=
          '<button type="button" class="compose-list-item ' + (it.id === composeSelectedId ? 'active' : '') + '" data-cpick="' + esc(it.id) + '">' +
            '<div class="compose-list-top">' +
              '<div class="compose-list-badges">' +
                '<span class="compose-sec-pill" style="background:' + esc(it.sectionColor) + '">' + esc(it.sectionLevel) + '</span>' +
                '<span class="compose-tag-pill">' + esc(it.unitTitle) + '</span>' +
                (it.grammarTag ? '<span class="compose-tag-pill">' + tgtAuto(it.grammarTag, s.activeCourse) + '</span>' : '') +
              '</div>' +
              '<span class="compose-status-badge ' + statusCls + '">' + statusTxt + '</span>' +
            '</div>' +
            '<div class="compose-list-ko">' + esc(it.ko) + '</div>' +
            (r && r.lastInput ? '<div class="compose-list-last">내 작문: ' + tgtAuto(r.lastInput, s.activeCourse) + '</div>' : '') +
          '</button>';
      });
      html += '</div>';
      view.innerHTML = html;
      wireComposeStaticEvents(filtered);
      view.querySelectorAll('[data-cpick]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          composeSelectedId = btn.dataset.cpick;
          composeMode = 'studio';
          composeInput = '';
          composeResult = null;
          composeHints = { vocab: false, grammar: false, reading: false };
          renderComposeTab();
        });
      });
      return;
    }

    // Studio Mode
    const isZh = s.activeCourse === 'zh';
    const placeholder = isZh
      ? '중국어(한자) 또는 병음(예: wo xiang he cha)을 직접 입력해 보세요...'
      : '일본어(한자·가나) 또는 로마자(예: watashi wa gakusei desu)를 직접 입력해 보세요...';

    html +=
      '<div class="compose-studio-card">' +
        '<div class="compose-studio-head">' +
          '<div class="compose-list-badges">' +
            '<span class="compose-sec-pill" style="background:' + esc(item.sectionColor) + '">' + esc(item.sectionLevel) + '</span>' +
            '<span class="compose-tag-pill">' + esc(item.unitTitle) + '</span>' +
            (item.grammarTag ? '<span class="compose-tag-pill">' + tgtAuto(item.grammarTag, s.activeCourse) + '</span>' : '') +
            (rec && rec.passed ? '<span class="compose-status-badge is-passed">완료됨</span>' : '') +
          '</div>' +
          '<div class="compose-nav-controls">' +
            '<span class="compose-counter">' + (currentIdx + 1) + ' / ' + filtered.length + '</span>' +
            '<button type="button" class="btn-secondary compose-nav-btn" id="compose-prev-btn">이전</button>' +
            '<button type="button" class="btn-secondary compose-nav-btn" id="compose-rand-btn">랜덤</button>' +
            '<button type="button" class="btn-secondary compose-nav-btn" id="compose-next-btn">다음</button>' +
          '</div>' +
        '</div>' +

        '<div class="compose-prompt-box">' +
          '<div class="compose-prompt-eyebrow">' + (isZh ? '한국어를 보고 중국어로 직접 작문해 보세요' : '한국어를 보고 일본어로 직접 작문해 보세요') + '</div>' +
          '<div class="compose-prompt-ko">' + esc(item.ko) + '</div>' +
        '</div>' +

        '<div class="compose-hint-bar">' +
          '<button type="button" class="compose-hint-toggle ' + (composeHints.vocab ? 'active' : '') + '" data-chint="vocab" aria-pressed="' + String(Boolean(composeHints.vocab)) + '">어휘 힌트 (' + item.tokens.length + ')</button>' +
          '<button type="button" class="compose-hint-toggle ' + (composeHints.grammar ? 'active' : '') + '" data-chint="grammar" aria-pressed="' + String(Boolean(composeHints.grammar)) + '">문법 포인트</button>' +
          '<button type="button" class="compose-hint-toggle ' + (composeHints.reading ? 'active' : '') + '" data-chint="reading" aria-pressed="' + String(Boolean(composeHints.reading)) + '">발음 힌트</button>' +
        '</div>';

    if (composeHints.vocab && item.tokens.length) {
      html += '<div class="compose-hint-box"><div class="compose-hint-label">눌러서 입력창에 바로 넣기</div><div class="compose-hint-chips">';
      item.tokens.forEach(function (tk) {
        const rd = Compose.getTokenReading(s.activeCourse, tk);
        html += '<button type="button" class="compose-hint-chip" data-insert-token="' + esc(tk) + '">' +
          tgt(tk, s.activeCourse) +
          (showReading && rd ? '<small>' + tgtAuto(formatReading(rd, s.activeCourse), s.activeCourse) + '</small>' : '') +
        '</button>';
      });
      html += '</div></div>';
    }

    if (composeHints.grammar) {
      html += '<div class="compose-hint-box">' +
        '<div class="compose-hint-label">핵심 문법 · ' + esc(item.grammarTag || '기본 문형') + '</div>' +
        '<p class="compose-hint-text">' + esc(item.grammarExplain || '한국어 뜻의 핵심 어순과 조사·보어를 먼저 떠올려 문장을 연결해 보세요.') + '</p>' +
      '</div>';
    }

    if (composeHints.reading) {
      html += '<div class="compose-hint-box">' +
        '<div class="compose-hint-label">전체 문장 발음 가이드</div>' +
        '<div class="compose-hint-reading">' + tgtAuto(formatReading(item.reading, s.activeCourse), s.activeCourse) + '</div>' +
      '</div>';
    }

    html +=
        '<div class="compose-input-wrap">' +
          '<textarea id="compose-input" class="compose-textarea" lang="' + langAttr(s.activeCourse) + '" rows="2" placeholder="' + esc(placeholder) + '">' + esc(composeInput) + '</textarea>' +
          '<div class="compose-input-foot">' +
            '<span>' + (isZh ? '성조 기호·띄어쓰기 없이 병음만 입력해도 채점됩니다.' : '한자, 히라가나 또는 로마자 입력 모두 채점됩니다.') + '<span class="compose-kb-hint"> · Enter 채점/다음 (줄바꿈 Shift+Enter)</span></span>' +
          '</div>' +
        '</div>' +

        '<div class="compose-actions">' +
          '<button type="button" class="btn-primary" id="compose-grade-btn" ' + (composeInput.trim() ? '' : 'disabled') + '>채점하기</button>' +
          '<button type="button" class="btn-secondary" id="compose-reveal-btn">모범 답안 보기</button>' +
          '<button type="button" class="btn-secondary" id="compose-clear-btn" ' + (composeInput ? '' : 'disabled') + '>지우기</button>' +
        '</div>';

    if (composeResult) {
      const fbCls = composeResult.passed ? 'is-pass' : (composeResult.status === 'close' ? 'is-close' : 'is-wrong');
      html +=
        '<div class="compose-feedback ' + fbCls + '" role="status" aria-live="polite">' +
          '<div class="compose-feedback-head">' +
            '<span>' + (composeResult.passed ? ICONS.check : ICONS.x) + '</span>' +
            '<strong>' + esc(composeResult.heading) + '</strong>' +
          '</div>' +
          '<p class="compose-feedback-detail">' + esc(composeResult.detail) + '</p>';

      if (composeResult.tokenDiff && composeResult.tokenDiff.length) {
        html += '<div class="compose-diff-row">';
        composeResult.tokenDiff.forEach(function (d) {
          html += '<span class="compose-diff-pill ' + (d.matched ? 'matched' : 'missing') + '" lang="' + langAttr(s.activeCourse) + '">' +
            esc(d.text) +
          '</span>';
        });
        html += '</div>';
      }

      html +=
          '<div class="compose-model-card">' +
            '<div class="compose-model-top">' +
              '<div>' +
                '<div class="compose-model-label">모범 문장</div>' +
                '<div class="compose-model-target" lang="' + langAttr(s.activeCourse) + '">' + esc(item.target) + '</div>' +
                '<div class="compose-model-reading">' + tgtAuto(formatReading(item.reading, s.activeCourse), s.activeCourse) + '</div>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:6px">' +
                '<button type="button" class="audio-btn" id="compose-speak-btn" aria-label="모범 문장 듣기">' + ICONS.speaker + '</button>' +
                '<button type="button" class="audio-btn-slow" id="compose-speak-slow-btn" title="천천히 듣기">0.7×</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="compose-feedback-actions">' +
            (!composeResult.passed
              ? '<button type="button" class="btn-secondary" id="compose-retry-btn">다시 고쳐 쓰기</button>' +
                (canSelfPassCompose(composeResult, composeInput)
                  ? '<button type="button" class="btn-secondary" id="compose-self-pass-btn">내 표현 정답 인정</button>'
                  : '')
              : '<button type="button" class="btn-secondary" id="compose-retry-btn">다시 써보기</button>') +
            '<button type="button" class="btn-primary" id="compose-next-after-btn">다음 문항 →</button>' +
          '</div>' +
        '</div>';
    }

    html += '</div>';
    view.innerHTML = html;

    wireComposeStaticEvents(filtered);
    wireComposeStudioEvents(filtered, currentIdx, item);
  }

  function wireComposeStaticEvents(filtered) {
    const view = document.getElementById('main-view');
    wireTrainingHubTabs(view);
    view.querySelectorAll('.subtab-btn[data-cmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        composeMode = btn.dataset.cmode;
        renderComposeTab();
      });
    });
    view.querySelectorAll('.dict-level-tab[data-clevel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        composeLevel = btn.dataset.clevel;
        composeSelectedId = null;
        composeInput = '';
        composeResult = null;
        composeHints = { vocab: false, grammar: false, reading: false };
        composeFilterOpen = false;
        renderComposeTab();
      });
    });
    ['compose-status-select', 'compose-status-select-mobile'].forEach(function (selId) {
      const statusSelect = document.getElementById(selId);
      if (statusSelect) {
        statusSelect.addEventListener('change', function () {
          composeStatus = statusSelect.value;
          composeSelectedId = null;
          composeResult = null;
          composeFilterOpen = false;
          renderComposeTab();
        });
      }
    });
    const openFilterBtn = document.getElementById('compose-open-filter-btn');
    if (openFilterBtn) {
      openFilterBtn.addEventListener('click', function () {
        composeFilterOpen = true;
        renderComposeTab();
      });
    }
    const closeFilterBtn = document.getElementById('compose-close-filter-btn');
    if (closeFilterBtn) {
      closeFilterBtn.addEventListener('click', function () {
        composeFilterOpen = false;
        renderComposeTab();
      });
    }
    const sheetBackdrop = document.getElementById('compose-filter-sheet-backdrop');
    if (sheetBackdrop) {
      sheetBackdrop.addEventListener('click', function (e) {
        if (e.target === sheetBackdrop) {
          composeFilterOpen = false;
          renderComposeTab();
        }
      });
    }
  }

  function stepComposeItem(filtered, nextIdx) {
    if (!filtered.length) return;
    const safeIdx = (nextIdx + filtered.length) % filtered.length;
    composeSelectedId = filtered[safeIdx].id;
    composeInput = '';
    composeResult = null;
    composeHints = { vocab: false, grammar: false, reading: false };
    renderComposeTab();
  }

  function gradeAndSaveComposition(item) {
    const cid = Storage.getState().activeCourse;
    const res = Compose.gradeComposition(composeInput, item, cid);
    composeResult = res;
    Storage.recordComposition(cid, item.id, res);
    if (res.passed) {
      Audio.playCorrect();
      const course = getCourse();
      Audio.speak(item.target, course.ttsLang, false);
    } else {
      Audio.playWrong();
    }
    renderComposeTab();
    renderHeaderAndNav();
    renderRightPanel();
    const fbEl = document.querySelector('.compose-feedback');
    if (fbEl) fbEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (res.passed) {
      const nextAfterBtn = document.getElementById('compose-next-after-btn');
      if (nextAfterBtn) nextAfterBtn.focus();
    } else {
      const nextInput = document.getElementById('compose-input');
      if (nextInput) {
        nextInput.focus();
        const len = nextInput.value.length;
        nextInput.setSelectionRange(len, len);
      }
    }
  }

  function wireComposeStudioEvents(filtered, currentIdx, item) {
    const view = document.getElementById('main-view');
    const course = getCourse();
    const inputEl = document.getElementById('compose-input');
    const gradeBtn = document.getElementById('compose-grade-btn');
    const clearBtn = document.getElementById('compose-clear-btn');

    if (inputEl) {
      inputEl.addEventListener('input', function () {
        composeInput = inputEl.value;
        if (gradeBtn) gradeBtn.disabled = !composeInput.trim();
        if (clearBtn) clearBtn.disabled = !composeInput;
      });
      inputEl.addEventListener('keydown', function (e) {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          if (composeResult && composeResult.passed) {
            stepComposeItem(filtered, currentIdx + 1);
          } else if (composeInput.trim()) {
            gradeAndSaveComposition(item);
          }
        }
      });
    }

    view.querySelectorAll('[data-chint]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.dataset.chint;
        composeHints[key] = !composeHints[key];
        renderComposeTab();
      });
    });

    view.querySelectorAll('[data-insert-token]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const token = btn.dataset.insertToken;
        if (!token) return;
        Audio.playTap();
        const cid = Storage.getState().activeCourse;
        const sep = (cid === 'zh' || cid === 'ja') ? '' : ' ';
        if (inputEl) {
          const start = inputEl.selectionStart != null ? inputEl.selectionStart : inputEl.value.length;
          const end = inputEl.selectionEnd != null ? inputEl.selectionEnd : inputEl.value.length;
          const val = inputEl.value;
          const next = val.slice(0, start) + token + sep + val.slice(end);
          composeInput = next;
          inputEl.value = next;
          const caret = start + token.length + sep.length;
          inputEl.focus();
          inputEl.setSelectionRange(caret, caret);
          if (gradeBtn) gradeBtn.disabled = !composeInput.trim();
          if (clearBtn) clearBtn.disabled = !composeInput;
        }
      });
    });

    if (gradeBtn) {
      gradeBtn.addEventListener('click', function () {
        if (!composeInput.trim()) return;
        gradeAndSaveComposition(item);
      });
    }

    const revealBtn = document.getElementById('compose-reveal-btn');
    if (revealBtn) {
      revealBtn.addEventListener('click', function () {
        composeResult = {
          passed: false,
          status: 'wrong',
          score: 0,
          input: composeInput,
          heading: '모범 문장을 확인해 보세요',
          detail: '모범 문장을 소리 내어 읽고, 직접 가린 뒤 다시 써 보면 기억에 오래 남습니다.',
          tokenDiff: (item.tokens || []).map(function (tk) { return { text: tk, matched: false }; })
        };
        Audio.speak(item.target, course.ttsLang, false);
        renderComposeTab();
        const fbEl = document.querySelector('.compose-feedback');
        if (fbEl) fbEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        composeInput = '';
        composeResult = null;
        renderComposeTab();
        const nextInput = document.getElementById('compose-input');
        if (nextInput) nextInput.focus();
      });
    }

    const prevBtn = document.getElementById('compose-prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { stepComposeItem(filtered, currentIdx - 1); });

    const nextBtn = document.getElementById('compose-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', function () { stepComposeItem(filtered, currentIdx + 1); });

    const randBtn = document.getElementById('compose-rand-btn');
    if (randBtn) {
      randBtn.addEventListener('click', function () {
        if (filtered.length <= 1) return;
        let rIdx = Math.floor(Math.random() * filtered.length);
        if (rIdx === currentIdx) rIdx = (currentIdx + 1) % filtered.length;
        stepComposeItem(filtered, rIdx);
      });
    }

    const speakBtn = document.getElementById('compose-speak-btn');
    if (speakBtn) speakBtn.addEventListener('click', function () { Audio.speak(item.target, course.ttsLang, false); });

    const slowBtn = document.getElementById('compose-speak-slow-btn');
    if (slowBtn) slowBtn.addEventListener('click', function () { Audio.speak(item.target, course.ttsLang, true); });

    const retryBtn = document.getElementById('compose-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        composeResult = null;
        renderComposeTab();
        const nextInput = document.getElementById('compose-input');
        if (nextInput) nextInput.focus();
      });
    }

    const selfPassBtn = document.getElementById('compose-self-pass-btn');
    if (selfPassBtn) {
      selfPassBtn.addEventListener('click', function () {
        if (!canSelfPassCompose(composeResult, composeInput)) return;
        const cid = Storage.getState().activeCourse;
        const passRes = Object.assign({}, composeResult || {}, {
          passed: true,
          status: 'self_passed',
          input: composeInput,
          heading: '정답으로 기록했습니다',
          detail: '작성한 문장을 완료 처리했습니다. 모범 표현과 비교해 뉘앙스를 익혀 두세요.'
        });
        composeResult = passRes;
        Storage.recordComposition(cid, item.id, passRes);
        Audio.playCorrect();
        renderComposeTab();
        renderHeaderAndNav();
        renderRightPanel();
      });
    }

    const nextAfterBtn = document.getElementById('compose-next-after-btn');
    if (nextAfterBtn) nextAfterBtn.addEventListener('click', function () { stepComposeItem(filtered, currentIdx + 1); });
  }

  function canSelfPassCompose(res, rawInput) {
    if (!res || res.passed || res.status !== 'close' || res.toneMismatch || res.revealed) return false;
    if (!String(rawInput || '').trim()) return false;
    const diff = Array.isArray(res.tokenDiff) ? res.tokenDiff : [];
    if (!diff.length || !diff[0].matched) return false;
    const matchedCount = diff.filter(function (d) { return d.matched; }).length;
    return (matchedCount / diff.length) >= 0.75;
  }

  // ==================== PRACTICE TAB ====================
  function renderPracticeTab() {
    const s = Storage.getState();
    const course = getCourse();
    const mistakes = Storage.getMistakeItems(s.activeCourse).length;
    const view = document.getElementById('main-view');

    view.innerHTML =
      '<h2 style="margin-top:0">' + esc(course.name) + ' 맞춤 복습</h2>' +
      '<p class="side-subtext" style="margin-bottom:20px">약점을 집중 보완하고, 듣기 감각과 필수 어휘를 빠르게 다져 보세요.</p>' +
      '<div class="practice-grid">' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.refresh + '</div>' +
          '<h3>오답 집중 복습 (' + mistakes + '개)</h3>' +
          '<p>' + (mistakes > 0 ? '지금까지 틀렸던 단어와 문장만 모아 다시 정복합니다.' : '아직 누적된 오답이 없어요! 학습을 진행하면 자동으로 기록됩니다.') + '</p>' +
          '<button class="btn-primary" id="prac-mistake-btn" ' + (mistakes === 0 ? 'disabled' : '') + '>오답 복습 시작</button>' +
        '</div>' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.bolt + '</div>' +
          '<h3>5분 빠른 복습</h3>' +
          '<p>이미 학습한 단원(또는 입문 단원)에서 8문제를 골고루 출제합니다.</p>' +
          '<button class="btn-blue" id="prac-quick-btn">빠른 복습 시작</button>' +
        '</div>' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.headphones + '</div>' +
          '<h3>듣기 집중 훈련</h3>' +
          '<p>텍스트를 보지 않고 원어민 발음만으로 단어와 문장을 구분합니다.</p>' +
          '<button class="btn-primary" id="prac-listen-btn">듣기 훈련 시작</button>' +
        '</div>' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.book + '</div>' +
          '<h3>급수 어휘 집중 퀴즈</h3>' +
          '<p>' + (s.activeCourse === 'zh' ? 'HSK 1~3급 공식 어휘 중 미숙달·오답 어휘를 우선 출제합니다.' : 'JLPT N5~N4 필수 어휘 전체 중 미숙달·오답 어휘를 우선 출제합니다.') + '</p>' +
          '<button class="btn-secondary" id="prac-vocab-btn">어휘 퀴즈 시작</button>' +
        '</div>' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.pen + '</div>' +
          '<h3>한국어 제시문 작문 연습</h3>' +
          '<p>한국어 문장을 보고 직접 중국어·일본어로 작문하며 어순과 어휘를 실전처럼 점검합니다.</p>' +
          '<button class="btn-primary" id="prac-compose-btn">작문 스튜디오 열기</button>' +
        '</div>' +
      '</div>';

    const mBtn = document.getElementById('prac-mistake-btn');
    if (mBtn && mistakes > 0) {
      mBtn.addEventListener('click', function () { startLesson(Engine.generateMistakeLesson(s.activeCourse)); });
    }
    document.getElementById('prac-quick-btn').addEventListener('click', function () {
      startLesson(Engine.generateQuickReviewLesson(s.activeCourse));
    });
    document.getElementById('prac-listen-btn').addEventListener('click', function () {
      startLesson(Engine.generateListeningDrill(s.activeCourse));
    });
    document.getElementById('prac-vocab-btn').addEventListener('click', function () {
      startLesson(Engine.generateVocabDrill(s.activeCourse, 'all'));
    });
    document.getElementById('prac-compose-btn').addEventListener('click', function () {
      navigateToTab('training', 'compose');
    });
  }

  // ==================== DICTIONARY & FLASHCARDS TAB ====================
  function renderDictionaryTab() {
    const s = Storage.getState();
    const course = getCourse();
    const masteryMap = (s.progress[s.activeCourse] && s.progress[s.activeCourse].mastery) || {};

    const sectionMap = {};
    course.sections.forEach(function (sec) {
      sectionMap[sec.id] = sec;
    });
    if (dictLevel !== 'all' && !sectionMap[dictLevel]) {
      dictLevel = 'all';
    }

    const unitsInLevel = course.units.filter(function (u) {
      return dictLevel === 'all' || u.sectionId === dictLevel;
    });
    if (dictUnit !== 'all' && !unitsInLevel.some(function (u) { return u.id === dictUnit; })) {
      dictUnit = 'all';
    }

    const allItems = Storage.getCourseDictionary(s.activeCourse);
    const secStats = {};
    course.sections.forEach(function (sec) {
      secStats[sec.id] = { count: 0, mastered: 0, review: 0 };
    });

    allItems.forEach(function (v) {
      const m = masteryMap[v.id];
      const isMastered = Boolean(m && m.box >= 2);
      const isReview = !isMastered && Boolean(m && m.wrong > 0);
      if (secStats[v.sectionId]) {
        secStats[v.sectionId].count += 1;
        if (isMastered) secStats[v.sectionId].mastered += 1;
        if (isReview) secStats[v.sectionId].review += 1;
      }
    });

    const scopeItems = dictLevel === 'all'
      ? allItems
      : allItems.filter(function (v) { return v.sectionId === dictLevel; });

    let scopeMastered = 0;
    let scopeReview = 0;
    scopeItems.forEach(function (v) {
      const m = masteryMap[v.id];
      if (m && m.box >= 2) scopeMastered += 1;
      else if (m && m.wrong > 0) scopeReview += 1;
    });
    const scopePct = scopeItems.length ? Math.round((scopeMastered / scopeItems.length) * 100) : 0;
    const activeSec = dictLevel !== 'all' ? sectionMap[dictLevel] : null;

    let basePool = scopeItems;
    if (dictUnit !== 'all') {
      const targetUnit = course.units.find(function (u) { return u.id === dictUnit; });
      if (targetUnit) {
        const uSec = sectionMap[targetUnit.sectionId] || { level: '', color: 'var(--accent)', title: '' };
        basePool = targetUnit.vocab.map(function (v) {
          return Object.assign({
            unitId: targetUnit.id,
            unitNum: targetUnit.number,
            unitTitle: targetUnit.title,
            sectionId: targetUnit.sectionId,
            sectionLevel: uSec.level,
            sectionColor: uSec.color
          }, v);
        });
      }
    }

    const filtered = basePool.filter(function (v) {
      const m = masteryMap[v.id];
      const isMastered = Boolean(m && m.box >= 2);
      const isReview = !isMastered && Boolean(m && m.wrong > 0);
      if (dictStatus === 'mastered' && !isMastered) return false;
      if (dictStatus === 'review' && !isReview) return false;
      if (dictStatus === 'unmastered' && isMastered) return false;

      if (dictSearch.trim()) {
        const q = dictSearch.trim().toLowerCase();
        return (
          v.text.toLowerCase().indexOf(q) !== -1 ||
          v.reading.toLowerCase().indexOf(q) !== -1 ||
          (v.romaji || '').toLowerCase().indexOf(q) !== -1 ||
          v.ko.toLowerCase().indexOf(q) !== -1
        );
      }
      return true;
    });

    let html =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">' +
        '<h2 style="margin:0">' + esc(course.name) + ' 단어장 (' + filtered.length + '개)</h2>' +
        '<div class="subtabs" style="margin:0">' +
          '<button class="subtab-btn ' + (dictMode === 'list' ? 'active' : '') + '" data-dmode="list">목록 보기</button>' +
          '<button class="subtab-btn ' + (dictMode === 'flashcard' ? 'active' : '') + '" data-dmode="flashcard">플래시카드</button>' +
        '</div>' +
      '</div>' +
      '<div class="dict-level-tabs" role="tablist" aria-label="급수별 단어장">' +
        '<button type="button" class="dict-level-tab ' + (dictLevel === 'all' ? 'active' : '') + '" data-dlevel="all">' +
          '<span>전체</span><span class="dict-level-count">' + allItems.length + '</span>' +
        '</button>';

    course.sections.forEach(function (sec) {
      const cnt = secStats[sec.id] ? secStats[sec.id].count : 0;
      html +=
        '<button type="button" class="dict-level-tab ' + (dictLevel === sec.id ? 'active' : '') + '" data-dlevel="' + esc(sec.id) + '">' +
          '<span class="dict-level-dot" style="background:' + esc(sec.color) + '"></span>' +
          '<span>' + esc(sec.level) + '</span>' +
          '<span class="dict-level-count">' + cnt + '</span>' +
        '</button>';
    });
    html += '</div>';

    const drillLabel = (activeSec ? esc(activeSec.level) : '전 급수') + ' 어휘 10문제 퀴즈';
    html +=
      '<div class="dict-level-summary">' +
        '<div class="dict-level-summary-top">' +
          '<strong>' + (activeSec ? esc(activeSec.level + ' · ' + activeSec.title) : '전체 급수') + '</strong>' +
          '<div class="dict-level-summary-meta">' +
            '<span>숙달 ' + scopeMastered + ' / ' + scopeItems.length + ' (' + scopePct + '%)</span>' +
            (scopeReview > 0 ? '<span class="dict-review-pill">복습 필요 ' + scopeReview + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="xp-bar-track"><div class="xp-bar-fill" style="width:' + scopePct + '%;background:' + (activeSec ? esc(activeSec.color) : 'var(--accent)') + '"></div></div>' +
        '<div class="dict-level-summary-foot">' +
          '<span class="dict-summary-hint">' + (s.activeCourse === 'zh' ? ('HSK 1~3급 총 ' + allItems.length + '단어 수록') : ('JLPT N5~N4 총 ' + allItems.length + '단어 수록')) + '</span>' +
          '<button type="button" class="btn-primary dict-drill-btn" id="dict-drill-btn">' + ICONS.bolt + ' <span>' + drillLabel + '</span></button>' +
        '</div>' +
      '</div>';

    html +=
      '<div class="dict-toolbar">' +
        '<input id="dict-search-input" class="search-input" type="search" placeholder="한자, 발음, 한국어 뜻 검색..." value="' + esc(dictSearch) + '">' +
        '<select id="dict-unit-select" class="search-input" style="flex:0 0 auto;min-width:170px">' +
          '<option value="all">' + (activeSec ? esc(activeSec.level) + ' 전체 단원' : '모든 단원') + '</option>';

    if (dictLevel === 'all') {
      course.sections.forEach(function (sec) {
        html += '<optgroup label="' + esc(sec.level) + '">';
        course.units.filter(function (u) { return u.sectionId === sec.id; }).forEach(function (u) {
          const uLbl = u.isVocabUnit ? (u.shortLabel || ('어휘 ' + u.number)) : (u.number + '단원');
          html += '<option value="' + esc(u.id) + '" ' + (dictUnit === u.id ? 'selected' : '') + '>' + uLbl + ': ' + esc(u.title) + '</option>';
        });
        html += '</optgroup>';
      });
    } else {
      unitsInLevel.forEach(function (u) {
        const uLbl = u.isVocabUnit ? (u.shortLabel || ('어휘 ' + u.number)) : (u.number + '단원');
        html += '<option value="' + esc(u.id) + '" ' + (dictUnit === u.id ? 'selected' : '') + '>' + uLbl + ': ' + esc(u.title) + '</option>';
      });
    }
    html +=
        '</select>' +
        '<select id="dict-status-select" class="search-input" style="flex:0 0 auto;min-width:136px" aria-label="숙달 상태 필터">' +
          '<option value="all" ' + (dictStatus === 'all' ? 'selected' : '') + '>전체 상태</option>' +
          '<option value="unmastered" ' + (dictStatus === 'unmastered' ? 'selected' : '') + '>미숙달만</option>' +
          '<option value="review" ' + (dictStatus === 'review' ? 'selected' : '') + '>복습 필요만</option>' +
          '<option value="mastered" ' + (dictStatus === 'mastered' ? 'selected' : '') + '>숙달 완료만</option>' +
        '</select>' +
      '</div>';

    if (!filtered.length) {
      html += '<div class="side-card"><p style="margin:0;text-align:center">검색 조건에 맞는 단어가 없습니다.</p></div>';
    } else if (dictMode === 'list') {
      course.sections.forEach(function (sec) {
        const secItems = filtered.filter(function (v) { return v.sectionId === sec.id; });
        if (!secItems.length) return;
        let groupMastered = 0;
        secItems.forEach(function (v) {
          const m = masteryMap[v.id];
          if (m && m.box >= 2) groupMastered += 1;
        });

        html +=
          '<section class="dict-level-group">' +
            '<div class="dict-group-header">' +
              '<div class="dict-group-title-wrap">' +
                '<span class="dict-level-badge" style="background:' + esc(sec.color) + '">' + esc(sec.level) + '</span>' +
                '<span class="dict-group-title">' + esc(sec.title) + '</span>' +
              '</div>' +
              '<span class="dict-group-meta">' + secItems.length + '개 · 숙달 ' + groupMastered + '개</span>' +
            '</div>' +
            '<div class="dict-list">';

        secItems.forEach(function (v) {
          const m = masteryMap[v.id];
          let statusCls = 'new';
          let statusLabel = '학습 전';
          if (m && m.box >= 2) {
            statusCls = 'mastered';
            statusLabel = '숙달';
          } else if (m && m.wrong > 0) {
            statusCls = 'review';
            statusLabel = '복습 필요';
          }
          const originLabel = v.unitNum
            ? (v.isVocabUnit ? ('어휘 ' + v.unitNum) : (v.unitNum + '단원'))
            : '공식 필수';
          html +=
            '<div class="dict-item">' +
              '<div>' +
                '<div><span class="dict-word" lang="' + langAttr(s.activeCourse) + '">' + esc(v.text) + '</span>' +
                (s.settings.showReading ? '<span class="dict-reading">' + tgtAuto(formatReading(v.reading, s.activeCourse), s.activeCourse) + '</span>' : '') +
                (s.settings.showRomaji && v.romaji ? '<span class="dict-reading" style="color:var(--text-muted)">[' + esc(v.romaji) + ']</span>' : '') +
                '</div>' +
                '<div class="dict-ko">' + esc(v.ko) + ' · <small>' + esc(originLabel) + '</small> <span class="dict-status ' + statusCls + '">' + statusLabel + '</span></div>' +
              '</div>' +
              '<button class="audio-btn" style="width:42px;height:42px;font-size:18px" data-speak="' + esc(v.text) + '" aria-label="발음 듣기">' + ICONS.speaker + '</button>' +
            '</div>';
        });

        html += '</div></section>';
      });
    } else {
      if (flashIndex >= filtered.length) flashIndex = 0;
      const card = filtered[flashIndex];
      const cardOrigin = card.unitNum ? (card.unitNum + '단원') : '공식 필수';
      html +=
        '<div style="text-align:center;font-size:13px;color:var(--text-muted);font-weight:700">카드를 클릭하거나 Space 키를 눌러 뒤집기 (' + (flashIndex + 1) + ' / ' + filtered.length + ')</div>' +
        '<div class="flashcard-stage">' +
          '<div id="flashcard-inner" class="flashcard-inner ' + (flashFlipped ? 'flipped' : '') + '">' +
            '<div class="flashcard-face">' +
              '<span class="q-badge">' + esc(card.sectionLevel) + ' · ' + esc(cardOrigin) + ' · ' + esc(card.pos) + '</span>' +
              '<div style="font-size:48px;font-weight:700;margin:8px 0" lang="' + langAttr(s.activeCourse) + '">' + esc(card.text) + '</div>' +
              (s.settings.showReading ? '<div style="font-size:18px;color:var(--reading);font-weight:700">' + tgtAuto(formatReading(card.reading, s.activeCourse), s.activeCourse) + '</div>' : '') +
              '<button class="audio-btn" id="flash-speak-btn" style="margin-top:16px" aria-label="단어 듣기">' + ICONS.speaker + '</button>' +
            '</div>' +
            '<div class="flashcard-face flashcard-back">' +
              '<div style="font-size:26px;font-weight:700;margin-bottom:8px">' + esc(card.ko) + '</div>' +
              '<div style="font-size:16px;color:var(--reading);font-weight:700">' + tgt(card.text, s.activeCourse) + ' (' + tgtAuto(formatReading(card.reading, s.activeCourse), s.activeCourse) + ')</div>' +
              (s.settings.showRomaji && card.romaji ? '<div style="font-size:13px;color:var(--text-muted);margin-top:4px">[' + esc(card.romaji) + ']</div>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="flashcard-nav">' +
          '<button class="btn-secondary" id="flash-prev-btn">' + ICONS.chevronLeft + ' 이전</button>' +
          '<button class="btn-blue" id="flash-flip-btn">뒤집기 (Space)</button>' +
          '<button class="btn-secondary" id="flash-next-btn">다음 ' + ICONS.chevronRight + '</button>' +
        '</div>';
    }

    const view = document.getElementById('main-view');
    view.innerHTML = html;

    const resumeBtn = document.getElementById('resume-lesson-btn');
    if (resumeBtn && savedSession) {
      resumeBtn.addEventListener('click', function () {
        resumeSavedLesson(savedSession);
      });
    }
    const discardBtn = document.getElementById('discard-lesson-btn');
    if (discardBtn) {
      discardBtn.addEventListener('click', function () {
        safeRemoveSession(LESSON_SESSION_KEY);
        renderLearnTab();
      });
    }
    const nudgeSignBtn = document.getElementById('nudge-signin-btn');
    if (nudgeSignBtn) {
      nudgeSignBtn.addEventListener('click', triggerGoogleSignIn);
    }
    const nudgeDismissBtn = document.getElementById('nudge-dismiss-btn');
    if (nudgeDismissBtn) {
      nudgeDismissBtn.addEventListener('click', function () {
        safeSetLocal('mangolingo_sync_nudge_until', Date.now() + 7 * 86400 * 1000);
        renderLearnTab();
      });
    }
    wireTrainingHubTabs(view);

    const drillBtn = document.getElementById('dict-drill-btn');
    if (drillBtn) {
      drillBtn.addEventListener('click', function () {
        startLesson(Engine.generateVocabDrill(s.activeCourse, dictLevel));
      });
    }

    view.querySelectorAll('.dict-level-tab[data-dlevel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dictLevel = btn.dataset.dlevel;
        dictUnit = 'all';
        flashIndex = 0;
        flashFlipped = false;
        renderDictionaryTab();
      });
    });

    const searchInput = document.getElementById('dict-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        dictSearch = searchInput.value;
        flashIndex = 0;
        renderDictionaryTab();
        const el = document.getElementById('dict-search-input');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      });
    }
    const unitSel = document.getElementById('dict-unit-select');
    if (unitSel) {
      unitSel.addEventListener('change', function () {
        dictUnit = unitSel.value;
        flashIndex = 0;
        flashFlipped = false;
        renderDictionaryTab();
      });
    }
    const statusSel = document.getElementById('dict-status-select');
    if (statusSel) {
      statusSel.addEventListener('change', function () {
        dictStatus = statusSel.value;
        flashIndex = 0;
        flashFlipped = false;
        renderDictionaryTab();
      });
    }
    view.querySelectorAll('[data-dmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dictMode = btn.dataset.dmode;
        flashFlipped = false;
        renderDictionaryTab();
      });
    });
    view.querySelectorAll('.dict-item [data-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.speak, course.ttsLang, false);
      });
    });

    const fcInner = document.getElementById('flashcard-inner');
    if (fcInner) {
      fcInner.addEventListener('click', function (e) {
        if (e.target.closest('#flash-speak-btn')) return;
        flashFlipped = !flashFlipped;
        fcInner.classList.toggle('flipped', flashFlipped);
      });
    }
    const fsBtn = document.getElementById('flash-speak-btn');
    if (fsBtn && filtered[flashIndex]) {
      fsBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        Audio.speak(filtered[flashIndex].text, course.ttsLang, false);
      });
    }
    const fpBtn = document.getElementById('flash-prev-btn');
    if (fpBtn) {
      fpBtn.addEventListener('click', function () {
        flashIndex = (flashIndex - 1 + filtered.length) % filtered.length;
        flashFlipped = false;
        renderDictionaryTab();
      });
    }
    const fnBtn = document.getElementById('flash-next-btn');
    if (fnBtn) {
      fnBtn.addEventListener('click', function () {
        flashIndex = (flashIndex + 1) % filtered.length;
        flashFlipped = false;
        renderDictionaryTab();
      });
    }
    const ffBtn = document.getElementById('flash-flip-btn');
    if (ffBtn) {
      ffBtn.addEventListener('click', function () {
        flashFlipped = !flashFlipped;
        if (fcInner) fcInner.classList.toggle('flipped', flashFlipped);
      });
    }
  }

  // ==================== PROFILE & SETTINGS TAB ====================
  function renderProfileTab() {
    const s = Storage.getState();
    const zhStats = Storage.getCourseStats('zh');
    const jaStats = Storage.getCourseStats('ja');
    const view = document.getElementById('main-view');

    const user = Cloud ? Cloud.getUser() : null;
    const syncStatus = Cloud ? Cloud.getSyncStatus() : 'unconfigured';
    const configured = Cloud ? Cloud.isConfigured() : false;

    let cloudCardHtml = '<div class="profile-section-card cloud-sync-card"><h3 style="margin:0">계정 및 기기 동기화</h3>';
    if (user) {
      const initial = ((user.displayName || user.email || 'U')[0] || 'U').toUpperCase();
      const avatarEl = user.photoURL
        ? '<img class="cloud-user-avatar" src="' + esc(user.photoURL) + '" alt="" referrerpolicy="no-referrer">'
        : '<span class="cloud-user-avatar-fallback">' + esc(initial) + '</span>';
      cloudCardHtml +=
        '<div class="cloud-user-row">' +
          '<div class="cloud-user-info">' +
            avatarEl +
            '<div>' +
              '<div class="cloud-user-name">' + esc(user.displayName || 'Google 사용자') + '</div>' +
              '<div class="cloud-user-email">' + esc(user.email || '') + '</div>' +
            '</div>' +
          '</div>' +
          '<span class="sync-badge ' + esc(syncStatus) + '"><span class="sync-dot ' + esc(syncStatus) + '"></span>' + esc(getSyncStatusText(syncStatus)) + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button class="btn-secondary" id="cloud-sync-now-btn">' + ICONS.refresh + ' 지금 동기화</button>' +
          '<button class="btn-secondary" id="cloud-signout-btn">로그아웃</button>' +
        '</div>';
    } else {
      cloudCardHtml +=
        '<p class="side-subtext" style="margin:0">Google 계정으로 로그인하면 PC와 스마트폰에서 학습 진도와 오답 기록이 자동으로 동기화됩니다.</p>' +
        (configured ? '' : '<p class="side-subtext" style="margin:0;font-size:12px;color:var(--accent)">Firebase 프로젝트 연결(firebase-config.js) 후 바로 활성화됩니다.</p>') +
        '<div><button class="btn-google" id="cloud-signin-btn">' + ICONS.google + ' Google로 로그인</button></div>';
    }
    cloudCardHtml += '</div>';

    const examHistory = Storage.getExamHistory ? Storage.getExamHistory() : (s.examHistory || {});
    const totalExamAttempts = Object.keys(examHistory).reduce(function (sum, eid) {
      return sum + ((examHistory[eid] && examHistory[eid].attempts) || 0);
    }, 0);
    const zhWritten = Storage.getWrittenChars ? Storage.getWrittenChars('zh') : {};
    const jaWritten = Storage.getWrittenChars ? Storage.getWrittenChars('ja') : {};
    const writtenPassed = Object.keys(zhWritten).filter(function (ch) { return (zhWritten[ch] && zhWritten[ch].bestScore) >= 65; }).length +
      Object.keys(jaWritten).filter(function (ch) { return (jaWritten[ch] && jaWritten[ch].bestScore) >= 65; }).length;
    const zhComposed = Storage.getComposedSentences ? Storage.getComposedSentences('zh') : {};
    const jaComposed = Storage.getComposedSentences ? Storage.getComposedSentences('ja') : {};
    const composedPassed = Object.keys(zhComposed).filter(function (id) { return Boolean(zhComposed[id] && zhComposed[id].passed); }).length +
      Object.keys(jaComposed).filter(function (id) { return Boolean(jaComposed[id] && jaComposed[id].passed); }).length;

    let html =
      '<h2 style="margin-top:0">학습 프로필 및 설정</h2>' +
      cloudCardHtml +
      '<div class="profile-stats-grid">' +
        '<div class="profile-stat"><span>완료한 레슨</span><strong style="color:var(--correct)">' + s.stats.lessonsCompleted + '회</strong></div>' +
        '<div class="profile-stat"><span>익힌 어휘</span><strong style="color:var(--indigo)">' + (zhStats.masteredVocab + jaStats.masteredVocab) + '개</strong></div>' +
        '<div class="profile-stat"><span>작문 완료</span><strong style="color:var(--mint)">' + composedPassed + '문장</strong></div>' +
        '<div class="profile-stat"><span>모의시험 응시</span><strong style="color:var(--accent)">' + totalExamAttempts + '회</strong></div>' +
        '<div class="profile-stat"><span>쓰기 완료 문자</span><strong>' + writtenPassed + '자</strong></div>' +
      '</div>';

    [{ name: '중국어 (HSK 1-3)', stats: zhStats }, { name: '일본어 (JLPT N5-N4)', stats: jaStats }].forEach(function (entry) {
      html += '<div class="profile-section-card"><h3 style="margin:0 0 12px">' + entry.name + ' 진도</h3>';
      Object.keys(entry.stats.sectionProgress).forEach(function (secId) {
        const sp = entry.stats.sectionProgress[secId];
        const pct = sp.total ? Math.round((sp.done / sp.total) * 100) : 0;
        html +=
          '<div style="margin-bottom:10px">' +
            '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:4px">' +
              '<span>' + esc(sp.level) + '</span><span>' + sp.done + ' / ' + sp.total + ' 레슨 (' + pct + '%)</span>' +
            '</div>' +
            '<div class="xp-bar-track"><div class="xp-bar-fill" style="width:' + pct + '%;background:' + sp.color + '"></div></div>' +
          '</div>';
      });
      html += '</div>';
    });

    const darkSetting = getDarkModeSetting();
    html +=
      '<div class="profile-section-card">' +
        '<h3 style="margin:0 0 12px">학습 환경 설정</h3>' +
        '<div class="option-row"><span>병음 표시 (성조 포함) / 후리가나 표시</span><button class="switch ' + (s.settings.showReading ? 'on' : '') + '" data-pset="showReading" aria-label="읽기 표시 전환" aria-pressed="' + String(Boolean(s.settings.showReading)) + '"></button></div>' +
        '<div class="option-row"><span>병음 성조 기호 빼기 (알파벳만)</span><button class="switch ' + (s.settings.showPlainPinyin ? 'on' : '') + '" data-pset="showPlainPinyin" aria-label="병음 성조 기호 빼기" aria-pressed="' + String(Boolean(s.settings.showPlainPinyin)) + '"></button></div>' +
        '<div class="option-row"><span>로마자 발음 함께 표시 (일본어)</span><button class="switch ' + (s.settings.showRomaji ? 'on' : '') + '" data-pset="showRomaji" aria-label="로마자 발음 표시 전환" aria-pressed="' + String(Boolean(s.settings.showRomaji)) + '"></button></div>' +
        '<div class="option-row"><span>효과음 (정답/오답 멜로디)</span><button class="switch ' + (s.settings.soundOn ? 'on' : '') + '" data-pset="soundOn" aria-label="효과음 전환" aria-pressed="' + String(Boolean(s.settings.soundOn)) + '"></button></div>' +
        '<div class="option-row"><span>화면 테마</span>' +
          '<div class="theme-seg-group" role="group" aria-label="화면 테마 선택">' +
            '<button type="button" class="theme-seg-btn ' + (darkSetting === 'system' ? 'active' : '') + '" data-darkmode="system" aria-pressed="' + (darkSetting === 'system' ? 'true' : 'false') + '">시스템</button>' +
            '<button type="button" class="theme-seg-btn ' + (darkSetting === 'light' ? 'active' : '') + '" data-darkmode="light" aria-pressed="' + (darkSetting === 'light' ? 'true' : 'false') + '">라이트</button>' +
            '<button type="button" class="theme-seg-btn ' + (darkSetting === 'dark' ? 'active' : '') + '" data-darkmode="dark" aria-pressed="' + (darkSetting === 'dark' ? 'true' : 'false') + '">다크</button>' +
          '</div>' +
        '</div>' +
        '<div class="option-row"><div><div>모든 레슨 열기</div><small style="color:var(--text-muted);font-weight:500">순차 잠금을 해제해 모든 급수·단원을 자유롭게 엽니다</small></div><button class="switch ' + (s.settings.unlockAll ? 'on' : '') + '" data-pset="unlockAll" aria-label="모든 레슨 열기" aria-pressed="' + String(Boolean(s.settings.unlockAll)) + '"></button></div>' +
      '</div>' +
      '<div class="profile-section-card">' +
        '<h3 style="margin:0 0 8px">학습 기록 초기화</h3>' +
        '<p class="side-subtext" style="margin:0 0 12px">모든 레슨 완료 기록, 단어 숙련도, 작문 및 모의시험 기록을 처음 상태로 되돌립니다.</p>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
          '<button class="btn-secondary" id="reset-data-btn" style="color:var(--wrong)">학습 기록 초기화</button>' +
        '</div>' +
      '</div>';

    view.innerHTML = html;

    const cloudSignInBtn = document.getElementById('cloud-signin-btn');
    if (cloudSignInBtn) {
      cloudSignInBtn.addEventListener('click', triggerGoogleSignIn);
    }
    const cloudSyncBtn = document.getElementById('cloud-sync-now-btn');
    if (cloudSyncBtn && Cloud) {
      cloudSyncBtn.addEventListener('click', function () {
        cloudSyncBtn.disabled = true;
        Cloud.syncNow().then(function (ok) {
          showToast(ok ? '클라우드와 동기화를 완료했습니다.' : '동기화에 실패했습니다.');
          renderAll();
        });
      });
    }
    const cloudSignOutBtn = document.getElementById('cloud-signout-btn');
    if (cloudSignOutBtn && Cloud) {
      cloudSignOutBtn.addEventListener('click', function () {
        Cloud.signOut().then(function () {
          showToast('로그아웃되었습니다. (로컬 기록은 유지됩니다)');
          renderAll();
        });
      });
    }

    view.querySelectorAll('.switch[data-pset]').forEach(function (sw) {
      sw.addEventListener('click', function () {
        const key = sw.dataset.pset;
        const curr = Storage.getState().settings[key];
        const patch = {};
        patch[key] = !curr;
        Storage.updateSettings(patch);
        if (key === 'soundOn') Audio.setSoundEnabled(!curr);
        renderAll();
      });
    });

    view.querySelectorAll('.theme-seg-btn[data-darkmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Storage.updateSettings({ darkMode: btn.dataset.darkmode });
        renderAll();
      });
    });

    document.getElementById('reset-data-btn').addEventListener('click', function () {
      openConfirmDialog({
        title: '학습 기록 초기화',
        message: '모든 레슨 완료 기록, 단어 숙련도, 작문 및 모의시험 기록이 영구적으로 삭제되며 되돌릴 수 없습니다.',
        confirmLabel: '영구 초기화',
        cancelLabel: '취소',
        danger: true,
        requireText: '초기화',
        onConfirm: function () {
          safeRemoveSession(LESSON_SESSION_KEY);
          Storage.resetAll();
          renderAll();
          showToast('학습 기록이 초기화되었습니다.');
        }
      });
    });
  }

  // ==================== LESSON RUNNER ====================
  function startLesson(lesson) {
    runner = {
      lesson: lesson,
      course: window.LingoApp.COURSES[lesson.courseId],
      queue: lesson.questions.slice(),
      retryQueue: [],
      inRetryPhase: false,
      inRetryTransition: false,
      retryTotal: 0,
      index: 0,
      totalInitial: lesson.questions.length,
      gradedTotal: lesson.questions.filter(function (q) { return !q.isIntro; }).length,
      answeredCount: 0,
      firstTryCorrect: 0,
      combo: 0,
      maxCombo: 0,
      checked: false,
      lastCorrect: false,
      finished: false,
      // per-question interaction state
      selectedIdx: null,
      selectedTiles: [],
      matchSelectedLeft: null,
      matchSelectedRight: null,
      matchedPairIds: {},
      matchErrors: 0,
      typingValue: '',
      showListenText: false
    };

    document.getElementById('confetti-layer').innerHTML = '';
    saveLessonSession();
    openAccessibleDialog(document.getElementById('lesson-modal'), document.getElementById('lesson-close-btn'), requestCloseLesson);
    renderLessonStep();
  }

  function currentQuestion() {
    if (!runner) return null;
    return runner.queue[runner.index] || null;
  }

  function resetQuestionState() {
    runner.checked = false;
    runner.lastCorrect = false;
    runner.selectedIdx = null;
    runner.selectedTiles = [];
    runner.matchSelectedLeft = null;
    runner.matchSelectedRight = null;
    runner.matchedPairIds = {};
    runner.matchErrors = 0;
    runner.typingValue = '';
    runner.showListenText = false;
  }

  function renderLessonStep() {
    if (!runner) return;
    const s = Storage.getState();
    const q = currentQuestion();
    const showReading = s.settings.showReading;

    // Header (X-3: Fixed base progress bar + "다시 풀기 +N" pill + retry phase transition)
    const fillEl = document.getElementById('lesson-progress-fill');
    const counterEl = document.getElementById('lesson-step-counter');
    const retryBadgeEl = document.getElementById('lesson-retry-badge');
    const comboEl = document.getElementById('lesson-combo-badge');

    let pct = 0;
    if (runner.finished) {
      pct = 100;
      if (fillEl) fillEl.classList.remove('is-retry');
      if (counterEl) counterEl.textContent = runner.totalInitial + ' / ' + runner.totalInitial;
      if (retryBadgeEl) retryBadgeEl.classList.add('hidden');
    } else if (runner.inRetryTransition) {
      pct = 100;
      if (fillEl) fillEl.classList.remove('is-retry');
      if (counterEl) counterEl.textContent = runner.totalInitial + ' / ' + runner.totalInitial;
      if (retryBadgeEl) {
        retryBadgeEl.textContent = '다시 풀기 +' + runner.retryQueue.length;
        retryBadgeEl.classList.remove('hidden');
      }
    } else if (runner.inRetryPhase) {
      const rTotal = Math.max(1, runner.retryTotal || runner.queue.length);
      const rDone = Math.min(rTotal, runner.index + (runner.checked ? 1 : 0));
      pct = Math.round((rDone / rTotal) * 100);
      if (fillEl) fillEl.classList.add('is-retry');
      if (counterEl) counterEl.textContent = '다시 풀기 ' + Math.min(runner.index + 1, rTotal) + ' / ' + rTotal;
      if (retryBadgeEl) retryBadgeEl.classList.add('hidden');
    } else {
      const bTotal = Math.max(1, runner.totalInitial);
      const bDone = Math.min(bTotal, runner.index + (runner.checked ? 1 : 0));
      pct = Math.round((bDone / bTotal) * 100);
      if (fillEl) fillEl.classList.remove('is-retry');
      if (counterEl) counterEl.textContent = Math.min(runner.index + 1, bTotal) + ' / ' + bTotal;
      if (retryBadgeEl) {
        if (runner.retryQueue.length > 0) {
          retryBadgeEl.textContent = '다시 풀기 +' + runner.retryQueue.length;
          retryBadgeEl.classList.remove('hidden');
        } else {
          retryBadgeEl.classList.add('hidden');
        }
      }
    }
    if (fillEl) fillEl.style.width = pct + '%';

    if (runner.combo >= 2 && !runner.finished && !runner.inRetryTransition) {
      comboEl.textContent = runner.combo + '연속';
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }

    document.getElementById('lesson-banner').classList.toggle('hidden', !runner.inRetryPhase || runner.finished);

    const body = document.getElementById('lesson-body');
    const footer = document.getElementById('lesson-footer');
    const feedbackEl = document.getElementById('lesson-feedback');
    const checkBtn = document.getElementById('lesson-check-btn');
    const skipBtn = document.getElementById('lesson-skip-btn');

    if (runner.finished) {
      footer.classList.add('hidden');
      renderLessonSummary(body);
      return;
    }

    footer.classList.remove('hidden');

    if (runner.inRetryTransition) {
      feedbackEl.classList.add('hidden');
      checkBtn.textContent = '오답 다시 풀기 시작';
      checkBtn.className = 'btn-primary lesson-action-btn';
      checkBtn.disabled = false;
      skipBtn.style.visibility = 'hidden';
      body.innerHTML =
        '<div class="retry-transition-box">' +
          '<div class="summary-trophy" style="width:60px;height:60px">' + ICONS.refresh + '</div>' +
          '<h2>기본 문제를 모두 마쳤어요!</h2>' +
          '<p class="side-subtext">아쉽게 놓쳤던 <strong>' + runner.retryQueue.length + '문제</strong>를 지금 다시 풀어 완벽하게 마무리해 보세요.</p>' +
        '</div>';
      return;
    }

    if (!q) {
      finishLesson();
      return;
    }

    // Feedback box (zero-shift: feedback floats above footer bar; checkBtn stays anchored on right)
    if (q.isIntro) {
      feedbackEl.classList.add('hidden');
      checkBtn.textContent = '이해했어요 · 다음';
      checkBtn.className = 'btn-primary lesson-action-btn';
      checkBtn.disabled = false;
      skipBtn.style.visibility = 'hidden';
    } else if (runner.checked) {
      feedbackEl.classList.remove('hidden', 'correct', 'wrong');
      feedbackEl.classList.add(runner.lastCorrect ? 'correct' : 'wrong');
      feedbackEl.innerHTML =
        '<div class="feedback-heading">' + (runner.lastCorrect ? ICONS.check + ' 정답입니다' : ICONS.x + ' 다시 확인해 보세요') + '</div>' +
        '<div style="font-size:13px;font-weight:600;margin-top:4px">' + esc(runner.feedbackNote || q.explain) + '</div>';
      checkBtn.textContent = '계속하기';
      checkBtn.disabled = false;
      checkBtn.className = runner.lastCorrect ? 'btn-primary lesson-action-btn' : 'btn-primary btn-danger lesson-action-btn';
      skipBtn.style.visibility = 'hidden';
    } else {
      feedbackEl.classList.add('hidden');
      checkBtn.textContent = '확인하기';
      checkBtn.className = 'btn-primary lesson-action-btn';
      checkBtn.disabled = !canSubmitCurrentQuestion(q);
      skipBtn.style.visibility = 'visible';
    }

    // Render body by question type
    const cid = runner.course.id;
    let html = '<span class="q-badge">' + esc(q.badge) + '</span><h2 class="q-prompt">' + esc(q.prompt) + '</h2>';

    if (q.type === 'vocab_intro') {
      if (q.subPrompt) html += '<div class="intro-subprompt">' + esc(q.subPrompt) + ' · 각 카드를 눌러 발음을 들어보세요</div>';
      html += '<div class="intro-vocab-list">';
      q.items.forEach(function (it) {
        html +=
          '<div class="intro-vocab-card" data-intro-speak="' + esc(it.text) + '" role="button" tabindex="0">' +
            '<div class="intro-vocab-main">' +
              '<div class="intro-vocab-text" lang="' + langAttr(cid) + '">' + esc(it.text) + '</div>' +
              '<div class="intro-vocab-reading">' + tgtAuto(formatReading(it.reading, cid), cid) + (s.settings.showRomaji && it.romaji ? ' · [' + esc(it.romaji) + ']' : '') + '</div>' +
              '<div class="intro-vocab-ko">' + esc(it.ko) + (it.pos ? ' <span class="intro-pos-tag">' + esc(it.pos) + '</span>' : '') + '</div>' +
              (it.note ? '<div class="intro-vocab-note">참고 · ' + esc(it.note) + '</div>' : '') +
              (it.example && it.example.target ? '<div class="intro-vocab-example"><span class="intro-pos-tag">예문</span> ' + tgt(it.example.target, cid) + ' <small>' + esc(it.example.ko || '') + '</small></div>' : '') +
            '</div>' +
            '<button class="audio-btn" data-intro-speak="' + esc(it.text) + '" aria-label="발음 듣기">' + ICONS.speaker + '</button>' +
          '</div>';
      });
      html += '</div>';
    } else if (q.type === 'sentence_intro') {
      html += '<div class="intro-sentence-list">';
      q.items.forEach(function (sItem) {
        html +=
          '<div class="intro-sentence-card">' +
            '<div class="intro-sentence-top">' +
              '<div>' +
                (sItem.grammarTag ? '<span class="intro-pos-tag" style="margin-bottom:6px;display:inline-block">' + esc(sItem.grammarTag) + '</span>' : '') +
                '<div class="intro-sentence-target" lang="' + langAttr(cid) + '">' + esc(sItem.target) + '</div>' +
                '<div class="intro-vocab-reading">' + tgtAuto(formatReading(sItem.reading, cid), cid) + '</div>' +
                '<div class="intro-vocab-ko" style="margin-top:6px">' + esc(sItem.ko) + '</div>' +
              '</div>' +
              '<button class="audio-btn" data-intro-speak="' + esc(sItem.target) + '" aria-label="문장 듣기">' + ICONS.speaker + '</button>' +
            '</div>' +
            (sItem.tokenItems && sItem.tokenItems.length
              ? '<div class="intro-tokens-row">' + sItem.tokenItems.map(function (tk) {
                  return '<button class="intro-token-chip" data-intro-speak="' + esc(tk.text) + '">' +
                    tgtAuto(tk.text, cid) +
                    (showReading && tk.reading ? '<small>' + tgtAuto(formatReading(tk.reading, cid), cid) + '</small>' : '') +
                  '</button>';
                }).join('') + '</div>'
              : '') +
          '</div>';
      });
      html += '</div>';
    } else if (q.type === 'grammar_intro') {
      html +=
        '<div class="intro-grammar-card">' +
          '<div class="intro-grammar-meaning">' + esc(q.meaning) + '</div>' +
          '<p class="intro-grammar-explain">' + esc(q.explanation) + '</p>' +
          '<div class="intro-grammar-examples">' +
            q.examples.map(function (ex) {
              return '<div class="grammar-example">' +
                '<div>' +
                  '<div style="font-weight:700;font-size:17px" lang="' + langAttr(cid) + '">' + esc(ex.target) + '</div>' +
                  '<div style="font-size:13px;color:var(--reading);font-weight:700">' + tgtAuto(formatReading(ex.reading, cid), cid) + '</div>' +
                  '<div style="font-size:13px;color:var(--text-muted);margin-top:2px">' + esc(ex.ko) + '</div>' +
                '</div>' +
                '<button class="audio-btn" style="width:40px;height:40px;font-size:16px" data-intro-speak="' + esc(ex.target) + '" aria-label="예문 듣기">' + ICONS.speaker + '</button>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
    } else if (q.type === 'vocab_choice') {
      html += '<div class="prompt-card">';
      if (q.speakOnPrompt) {
        html += '<button class="audio-btn" id="q-speak-btn" aria-label="발음 듣기">' + ICONS.speaker + '</button>';
      }
      html += '<div><div class="prompt-main-text">' + tgtAuto(q.promptMain, cid) + '</div>';
      if (showReading && q.promptReading) html += '<div class="prompt-reading">' + tgtAuto(formatReading(q.promptReading, cid), cid) + '</div>';
      if (q.promptSub) html += '<div class="prompt-sub">' + esc(q.promptSub) + '</div>';
      html += '</div></div>';
      html += renderChoicesHtml(q, showReading, cid);
    } else if (q.type === 'listen_select') {
      html +=
        '<div class="listen-controls">' +
          '<button class="audio-btn audio-btn-lg" id="q-speak-btn" aria-label="음성 듣기">' + ICONS.speaker + '</button>' +
          '<button class="audio-btn-slow" id="q-speak-slow-btn" title="천천히 듣기">0.7×</button>' +
        '</div>' +
        '<div style="text-align:center;margin-bottom:14px">' +
          '<button class="btn-secondary" id="toggle-listen-text-btn" style="padding:6px 12px;font-size:12px">' +
            (runner.showListenText ? esc(q.fallbackText) : '듣기 어려움 (텍스트 힌트 보기)') +
          '</button>' +
        '</div>';
      html += renderChoicesHtml(q, showReading, cid);
    } else if (q.type === 'word_bank') {
      html += '<div class="prompt-card">';
      if (q.speakOnPrompt) {
        html += '<button class="audio-btn" id="q-speak-btn" aria-label="문장 듣기">' + ICONS.speaker + '</button>';
      }
      html += '<div><div class="prompt-main-text" style="font-size:22px">' + tgtAuto(q.promptMain, cid) + '</div>';
      if (showReading && q.promptReading) html += '<div class="prompt-reading">' + tgtAuto(formatReading(q.promptReading, cid), cid) + '</div>';
      html += '</div></div>';

      html += '<div class="answer-zone" id="answer-zone">';
      if (!runner.selectedTiles.length) {
        html += '<span class="answer-zone-placeholder">아래 단어 조각을 순서대로 눌러 문장을 완성하세요</span>';
      } else {
        runner.selectedTiles.forEach(function (tileId) {
          const t = q.bank.find(function (x) { return x.tileId === tileId; });
          if (!t) return;
          html += '<button class="word-tile" data-remove-tile="' + t.tileId + '">' + tgtAuto(t.text, cid) +
            (showReading && t.reading ? '<small>' + tgtAuto(formatReading(t.reading, cid), cid) + '</small>' : '') + '</button>';
        });
      }
      html += '</div><div class="tile-bank">';
      q.bank.forEach(function (t) {
        const isUsed = runner.selectedTiles.indexOf(t.tileId) !== -1;
        html += '<button class="word-tile ' + (isUsed ? 'used' : '') + '" data-add-tile="' + t.tileId + '" ' + (isUsed || runner.checked ? 'disabled' : '') + '>' +
          tgtAuto(t.text, cid) + (showReading && t.reading ? '<small>' + tgtAuto(formatReading(t.reading, cid), cid) + '</small>' : '') + '</button>';
      });
      html += '</div>';
    } else if (q.type === 'match_pairs') {
      html += '<div class="match-grid">';
      const rowCount = Math.max(q.leftItems.length, q.rightItems.length);
      for (let i = 0; i < rowCount; i++) {
        const lItem = q.leftItems[i];
        const rItem = q.rightItems[i];
        if (lItem) {
          const matched = Boolean(runner.matchedPairIds[lItem.pairId]);
          const selected = runner.matchSelectedLeft === lItem.pairId;
          html += '<button class="match-btn ' + (matched ? 'matched' : '') + ' ' + (selected ? 'selected' : '') + '" data-mleft="' + lItem.pairId + '">' +
            tgtAuto(lItem.text, cid) +
            (showReading && lItem.reading ? '<small style="color:var(--text-muted);font-weight:600">' + tgtAuto(formatReading(lItem.reading, cid), cid) + '</small>' : '') +
          '</button>';
        } else {
          html += '<div></div>';
        }
        if (rItem) {
          const matched = Boolean(runner.matchedPairIds[rItem.pairId]);
          const selected = runner.matchSelectedRight === rItem.pairId;
          html += '<button class="match-btn ' + (matched ? 'matched' : '') + ' ' + (selected ? 'selected' : '') + '" data-mright="' + rItem.pairId + '">' +
            '<span>' + esc(rItem.text) + '</span>' +
          '</button>';
        } else {
          html += '<div></div>';
        }
      }
      html += '</div>';
    } else if (q.type === 'fill_blank') {
      const chosenLabel = runner.selectedIdx !== null && q.choices[runner.selectedIdx] ? q.choices[runner.selectedIdx].label : '___';
      html +=
        '<div class="blank-sentence-box">' +
          '<div lang="' + langAttr(cid) + '">' + esc(q.before) + '<span class="blank-slot">' + esc(chosenLabel) + '</span>' + esc(q.after) + '</div>' +
          '<div style="font-size:14px;color:var(--text-muted);margin-top:10px;font-weight:600">뜻: ' + esc(q.koHint) +
          (q.hint ? ' · 힌트: ' + esc(q.hint) : '') + '</div>' +
        '</div>';
      html += renderChoicesHtml(q, showReading, cid);
    } else if (q.type === 'type_reading') {
      html +=
        '<div class="prompt-card">' +
          '<button class="audio-btn" id="q-speak-btn" aria-label="발음 듣기">' + ICONS.speaker + '</button>' +
          '<div>' +
            '<div class="prompt-main-text">' + tgtAuto(q.promptMain, cid) + '</div>' +
            '<div class="prompt-sub">뜻: ' + esc(q.promptSub) + '</div>' +
          '</div>' +
        '</div>' +
        '<input id="typing-answer-input" class="typing-input" lang="' + langAttr(cid) + '" type="text" autocomplete="off" placeholder="' + esc(q.placeholder) + '" value="' + esc(runner.typingValue) + '" ' + (runner.checked ? 'disabled' : '') + '>';
    } else if (q.type === 'tone_pick') {
      html +=
        '<div class="listen-controls">' +
          '<button class="audio-btn audio-btn-lg" id="q-speak-btn" aria-label="성조 발음 듣기">' + ICONS.speaker + '</button>' +
          '<button class="audio-btn-slow" id="q-speak-slow-btn" title="천천히 듣기">0.7×</button>' +
        '</div>' +
        '<div class="prompt-card" style="justify-content:center;text-align:center;flex-direction:column;gap:6px">' +
          '<div class="prompt-main-text" lang="zh-CN" style="font-size:34px">' + esc(q.promptMain) + '</div>' +
          '<div class="prompt-sub">' + esc(q.promptSub) + '</div>' +
        '</div>' +
        '<div class="tone-pick-grid">';
      q.choices.forEach(function (c, idx) {
        let cls = 'tone-pick-card choice-card';
        if (runner.checked) {
          if (idx === q.correctIndex) cls += ' correct';
          else if (idx === runner.selectedIdx) cls += ' wrong';
        } else if (idx === runner.selectedIdx) {
          cls += ' selected';
        }
        html +=
          '<button class="' + cls + '" data-choice="' + idx + '" ' + (runner.checked ? 'disabled' : '') + '>' +
            '<span class="choice-num">' + (idx + 1) + '</span>' +
            (c.svgPath
              ? '<svg class="tone-mini-svg" width="64" height="44" viewBox="0 0 64 46" aria-hidden="true">' +
                  '<line x1="6" y1="12" x2="58" y2="12" stroke="var(--border)" stroke-dasharray="2"/>' +
                  '<line x1="6" y1="24" x2="58" y2="24" stroke="var(--border)" stroke-dasharray="2"/>' +
                  '<line x1="6" y1="36" x2="58" y2="36" stroke="var(--border)" stroke-dasharray="2"/>' +
                  '<path d="' + c.svgPath + '" fill="none" stroke="var(--accent-strong)" stroke-width="4.5" stroke-linecap="round"/>' +
                '</svg>'
              : '') +
            '<div>' +
              '<div class="choice-label">' + esc(c.label) + '</div>' +
              (c.reading ? '<div class="choice-reading">' + esc(c.reading) + '</div>' : '') +
            '</div>' +
          '</button>';
      });
      html += '</div>';
    } else if (q.type === 'length_pick') {
      html +=
        '<div class="listen-controls">' +
          '<button class="audio-btn audio-btn-lg" id="q-speak-btn" aria-label="일본어 발음 듣기">' + ICONS.speaker + '</button>' +
          '<button class="audio-btn-slow" id="q-speak-slow-btn" title="천천히 듣기">0.7×</button>' +
        '</div>' +
        '<div style="text-align:center;margin-bottom:14px">' +
          '<button class="btn-secondary" id="toggle-listen-text-btn" style="padding:6px 12px;font-size:12px">' +
            (runner.showListenText ? esc(q.fallbackText) : '뜻 힌트 보기') +
          '</button>' +
        '</div>' +
        '<div class="length-pick-grid">';
      q.choices.forEach(function (c, idx) {
        let cls = 'length-pick-card choice-card';
        if (runner.checked) {
          if (idx === q.correctIndex) cls += ' correct';
          else if (idx === runner.selectedIdx) cls += ' wrong';
        } else if (idx === runner.selectedIdx) {
          cls += ' selected';
        }
        html +=
          '<button class="' + cls + '" data-choice="' + idx + '" ' + (runner.checked ? 'disabled' : '') + '>' +
            '<span class="choice-num">' + (idx + 1) + '</span>' +
            '<div style="text-align:left">' +
              '<div class="choice-label" lang="ja" style="font-size:21px">' + esc(c.label) + '</div>' +
              '<div class="choice-reading">' + (c.romaji ? esc(c.romaji) + ' · ' : '') + '<span lang="ja">' + esc(c.reading) + '</span></div>' +
            '</div>' +
          '</button>';
      });
      html += '</div>';
    } else if (q.type === 'dictation') {
      html +=
        '<div class="listen-controls">' +
          '<button class="audio-btn audio-btn-lg" id="q-speak-btn" aria-label="받아쓰기 문장 듣기">' + ICONS.speaker + '</button>' +
          '<button class="audio-btn-slow" id="q-speak-slow-btn" title="천천히 듣기">0.7×</button>' +
        '</div>' +
        '<div style="text-align:center;margin-bottom:14px">' +
          '<button class="btn-secondary" id="toggle-listen-text-btn" style="padding:6px 12px;font-size:12px">' +
            (runner.showListenText ? esc(q.fallbackText) : '한국어 뜻 힌트 보기') +
          '</button>' +
        '</div>' +
        '<input id="typing-answer-input" class="typing-input" lang="' + langAttr(cid) + '" type="text" autocomplete="off" placeholder="' + esc(q.placeholder) + '" value="' + esc(runner.typingValue) + '" ' + (runner.checked ? 'disabled' : '') + '>';
    }

    body.innerHTML = html;
    wireQuestionEvents(q);
    if (runner.checked) {
      const gradedChoice = body.querySelector('.choice-card.wrong, .choice-card.correct');
      if (gradedChoice && typeof gradedChoice.scrollIntoView === 'function') {
        const doScroll = function () { gradedChoice.scrollIntoView({ block: 'nearest' }); };
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(doScroll);
        else doScroll();
      }
    }

    // Auto-speak on fresh listening/prompt/intro questions
    if (!runner.checked && !runner._spokenKey) {
      const speakTarget = q.speakText || q.speakOnPrompt;
      if (speakTarget && (q.isIntro || q.type === 'listen_select' || q.type === 'vocab_choice' || q.type === 'type_reading' || q.type === 'tone_pick' || q.type === 'length_pick' || q.type === 'dictation')) {
        Audio.speak(speakTarget, runner.course.ttsLang, false);
        runner._spokenKey = runner.index + '-' + runner.inRetryPhase;
      }
    }
  }

  function renderChoicesHtml(q, showReading, cid) {
    let html = '<div class="choices-grid">';
    q.choices.forEach(function (c, idx) {
      let cls = 'choice-card';
      if (runner.checked) {
        if (idx === q.correctIndex) cls += ' correct';
        else if (idx === runner.selectedIdx) cls += ' wrong';
      } else if (idx === runner.selectedIdx) {
        cls += ' selected';
      }
      html +=
        '<button class="' + cls + '" data-choice="' + idx + '" ' + (runner.checked ? 'disabled' : '') + '>' +
          '<span class="choice-num">' + (idx + 1) + '</span>' +
          '<div>' +
            '<div class="choice-label">' + tgtAuto(c.label, cid) + '</div>' +
            (showReading && c.reading ? '<div class="choice-reading">' + tgtAuto(formatReading(c.reading, cid), cid) + '</div>' : '') +
          '</div>' +
        '</button>';
    });
    html += '</div>';
    return html;
  }

  function wireQuestionEvents(q) {
    document.querySelectorAll('[data-intro-speak]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        Audio.speak(el.dataset.introSpeak, runner.course.ttsLang, false);
      });
    });

    const speakBtn = document.getElementById('q-speak-btn');
    if (speakBtn) {
      speakBtn.addEventListener('click', function () {
        Audio.speak(q.speakText || q.speakOnPrompt, runner.course.ttsLang, false);
      });
    }
    const slowBtn = document.getElementById('q-speak-slow-btn');
    if (slowBtn) {
      slowBtn.addEventListener('click', function () {
        Audio.speak(q.speakText, runner.course.ttsLang, true);
      });
    }
    const toggleHint = document.getElementById('toggle-listen-text-btn');
    if (toggleHint) {
      toggleHint.addEventListener('click', function () {
        runner.showListenText = !runner.showListenText;
        renderLessonStep();
      });
    }

    document.querySelectorAll('.choice-card[data-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (runner.checked) return;
        Audio.playTap();
        runner.selectedIdx = Number(btn.dataset.choice);
        const c = q.choices[runner.selectedIdx];
        if (c && c.speakText) Audio.speak(c.speakText, runner.course.ttsLang, false);
        renderLessonStep();
      });
    });

    document.querySelectorAll('[data-add-tile]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (runner.checked) return;
        const tid = btn.dataset.addTile;
        runner.selectedTiles.push(tid);
        const tile = q.bank.find(function (t) { return t.tileId === tid; });
        if (tile && q.isTargetBank) Audio.speak(tile.text, runner.course.ttsLang, false);
        else Audio.playTap();
        renderLessonStep();
      });
    });

    document.querySelectorAll('[data-remove-tile]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (runner.checked) return;
        const tid = btn.dataset.removeTile;
        runner.selectedTiles = runner.selectedTiles.filter(function (x) { return x !== tid; });
        Audio.playTap();
        renderLessonStep();
      });
    });

    document.querySelectorAll('[data-mleft]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (runner.checked) return;
        const pid = btn.dataset.mleft;
        if (runner.matchedPairIds[pid]) return;
        runner.matchSelectedLeft = pid;
        const pair = q.pairs.find(function (p) { return p.pairId === pid; });
        if (pair) Audio.speak(pair.leftText, runner.course.ttsLang, false);
        checkMatchAttempt(q);
      });
    });

    document.querySelectorAll('[data-mright]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (runner.checked) return;
        const pid = btn.dataset.mright;
        if (runner.matchedPairIds[pid]) return;
        runner.matchSelectedRight = pid;
        Audio.playTap();
        checkMatchAttempt(q);
      });
    });

    const typingInput = document.getElementById('typing-answer-input');
    if (typingInput) {
      typingInput.focus();
      typingInput.addEventListener('input', function () {
        runner.typingValue = typingInput.value;
        document.getElementById('lesson-check-btn').disabled = !canSubmitCurrentQuestion(q);
      });
    }
  }

  function checkMatchAttempt(q) {
    if (runner.matchSelectedLeft && runner.matchSelectedRight) {
      if (runner.matchSelectedLeft === runner.matchSelectedRight) {
        runner.matchedPairIds[runner.matchSelectedLeft] = true;
        runner.matchSelectedLeft = null;
        runner.matchSelectedRight = null;
        Audio.playCorrect();
        if (Object.keys(runner.matchedPairIds).length === q.pairs.length) {
          runner.checked = true;
          runner.lastCorrect = true;
          runner.feedbackNote = '모든 짝을 완벽하게 연결했습니다!';
          q.pairs.forEach(function (pair) {
            if (pair.itemId) Storage.recordAnswer(runner.lesson.courseId, pair.itemId, true);
          });
          if (!runner.inRetryPhase) runner.firstTryCorrect += 1;
          runner.combo += 1;
          runner.maxCombo = Math.max(runner.maxCombo, runner.combo);
          saveLessonSession();
        }
        renderLessonStep();
      } else {
        Audio.playWrong();
        runner.matchErrors += 1;
        runner.matchSelectedLeft = null;
        runner.matchSelectedRight = null;
        renderLessonStep();
        showToast('서로 뜻이 맞지 않아요. 다시 골라보세요!');
      }
    } else {
      renderLessonStep();
    }
  }

  function canSubmitCurrentQuestion(q) {
    if (q.isIntro) return true;
    if (q.type === 'vocab_choice' || q.type === 'listen_select' || q.type === 'fill_blank' || q.type === 'tone_pick' || q.type === 'length_pick') {
      return runner.selectedIdx !== null;
    }
    if (q.type === 'word_bank') {
      return runner.selectedTiles.length > 0;
    }
    if (q.type === 'type_reading' || q.type === 'dictation') {
      return runner.typingValue.trim().length > 0;
    }
    if (q.type === 'match_pairs') {
      return Object.keys(runner.matchedPairIds).length === q.pairs.length;
    }
    return false;
  }

  function cloneQuestionForRetry(q) {
    if (!q || typeof q !== 'object') return q;
    const copy = Object.assign({}, q);
    if (Array.isArray(q.choices) && q.choices.length > 1 && typeof q.correctIndex === 'number' && q.choices[q.correctIndex]) {
      const correctRef = q.choices[q.correctIndex];
      const shuffled = q.choices.slice();
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = tmp;
      }
      copy.choices = shuffled;
      copy.correctIndex = shuffled.indexOf(correctRef);
    }
    return copy;
  }

  function submitCurrentQuestion() {
    if (!runner || runner.finished) return;
    if (runner.inRetryTransition) {
      runner.inRetryTransition = false;
      runner.queue = runner.retryQueue.slice();
      runner.retryQueue = [];
      runner.retryTotal = runner.queue.length;
      runner.inRetryPhase = true;
      runner.index = 0;
      resetQuestionState();
      saveLessonSession();
      renderLessonStep();
      return;
    }
    const q = currentQuestion();
    if (!q) return;

    if (q.isIntro) {
      runner.answeredCount += 1;
      Audio.playTap();
      advanceQuestion();
      return;
    }

    if (runner.checked) {
      advanceQuestion();
      return;
    }

    if (!canSubmitCurrentQuestion(q)) return;

    let isCorrect = false;
    let note = q.explain;

    if (q.type === 'vocab_choice' || q.type === 'listen_select' || q.type === 'fill_blank' || q.type === 'tone_pick' || q.type === 'length_pick') {
      isCorrect = runner.selectedIdx === q.correctIndex;
    } else if (q.type === 'dictation') {
      const compRes = Compose && q.composeItem
        ? Compose.gradeComposition(runner.typingValue, q.composeItem, q.courseId, { strict: true })
        : { passed: false, heading: '채점 오류' };
      isCorrect = Boolean(compRes.passed);
      note = (compRes.heading ? compRes.heading + ' — ' : '') + (!isCorrect && compRes.detail ? compRes.detail + ' — ' : '') + q.explain;
    } else if (q.type === 'word_bank') {
      const built = runner.selectedTiles.map(function (tid) {
        const t = q.bank.find(function (x) { return x.tileId === tid; });
        return t ? t.text : '';
      });
      isCorrect = built.join('') === q.answerTokens.join('');
    } else if (q.type === 'type_reading') {
      const res = Engine.gradeTypingAnswer(runner.typingValue, q);
      isCorrect = res.correct;
      note = (res.note ? res.note + ' — ' : '') + q.explain;
    } else if (q.type === 'match_pairs') {
      isCorrect = Object.keys(runner.matchedPairIds).length === q.pairs.length;
    }

    runner.checked = true;
    runner.lastCorrect = isCorrect;
    runner.feedbackNote = note;
    runner.answeredCount += 1;

    if (q.itemId && !runner.inRetryPhase) {
      Storage.recordAnswer(runner.lesson.courseId, q.itemId, isCorrect);
    }

    if (isCorrect) {
      Audio.playCorrect();
      if (q.speakAnswerText) {
        setTimeout(function () { Audio.speak(q.speakAnswerText, runner.course.ttsLang, false); }, 180);
      }
      if (!runner.inRetryPhase) runner.firstTryCorrect += 1;
      runner.combo += 1;
      runner.maxCombo = Math.max(runner.maxCombo, runner.combo);
    } else {
      Audio.playWrong();
      runner.combo = 0;
      if (q.type !== 'match_pairs') {
        runner.retryQueue.push(cloneQuestionForRetry(q));
      }
    }

    saveLessonSession();
    renderLessonStep();
  }

  function skipCurrentQuestion() {
    if (!runner || runner.checked || runner.finished) return;
    const q = currentQuestion();
    if (!q) return;
    runner.checked = true;
    runner.lastCorrect = false;
    runner.combo = 0;
    runner.answeredCount += 1;
    runner.feedbackNote = '건너뛰었습니다. 정답: ' + q.explain;
    if (q.type !== 'match_pairs') runner.retryQueue.push(cloneQuestionForRetry(q));
    Audio.playWrong();
    saveLessonSession();
    renderLessonStep();
  }

  function advanceQuestion() {
    runner._spokenKey = null;
    runner.index += 1;
    resetQuestionState();

    if (runner.index >= runner.queue.length) {
      if (runner.retryQueue.length > 0) {
        if (!runner.inRetryPhase) {
          runner.inRetryTransition = true;
          runner.retryTotal = runner.retryQueue.length;
          saveLessonSession();
          renderLessonStep();
          return;
        }
        runner.queue = runner.retryQueue.slice();
        runner.retryQueue = [];
        runner.retryTotal = runner.queue.length;
        runner.inRetryPhase = true;
        runner.index = 0;
      } else {
        finishLesson();
        return;
      }
    }
    saveLessonSession();
    renderLessonStep();
  }

  function finishLesson() {
    runner.finished = true;
    safeRemoveSession(LESSON_SESSION_KEY);
    const accuracy = Math.round((runner.firstTryCorrect / Math.max(1, runner.gradedTotal)) * 100);

    Storage.recordLessonResult(
      runner.lesson.courseId,
      runner.lesson.id,
      0,
      accuracy,
      runner.lesson.isChallenge
    );

    runner.summary = {
      accuracy: accuracy,
      firstTryCorrect: runner.firstTryCorrect,
      gradedTotal: runner.gradedTotal,
      maxCombo: runner.maxCombo
    };
    if (runner.lesson.isChallenge && accuracy >= 80) Audio.playLevelUp();
    else Audio.playComplete();

    spawnConfetti();
    renderLessonStep();
    renderAll();
  }

  function renderLessonSummary(body) {
    const sum = runner.summary;
    body.innerHTML =
      '<div class="summary-box">' +
        '<div class="summary-trophy">' + (runner.lesson.isChallenge ? ICONS.award : ICONS.check) + '</div>' +
        '<h1 style="margin:0 0 6px">레슨 완료</h1>' +
        '<p class="side-subtext">' + esc(runner.lesson.title) + '</p>' +
        '<div class="summary-stats">' +
          '<div class="summary-stat-card"><strong style="color:var(--correct)">' + sum.accuracy + '%</strong><span>정확도</span></div>' +
          '<div class="summary-stat-card"><strong>' + sum.firstTryCorrect + ' / ' + sum.gradedTotal + '</strong><span>첫 시도 정답</span></div>' +
          '<div class="summary-stat-card"><strong style="color:var(--persimmon)">' + sum.maxCombo + '</strong><span>최고 연속 정답</span></div>' +
        '</div>' +
        '<button class="btn-primary" id="summary-done-btn" style="min-width:220px">계속하기</button>' +
      '</div>';

    document.getElementById('summary-done-btn').addEventListener('click', closeLesson);
  }

  function closeLesson() {
    runner = null;
    closeAccessibleDialog(document.getElementById('lesson-modal'));
    document.getElementById('confetti-layer').innerHTML = '';
    renderAll();
  }

  function requestCloseLesson() {
    if (!runner || runner.finished) {
      closeLesson();
      return;
    }
    openConfirmDialog({
      title: '레슨 나가기',
      message: '진행 중인 레슨을 잠시 나갈까요? 현재 위치는 이 세션 동안 보관되어 학습 홈에서 바로 이어 풀 수 있습니다.',
      confirmLabel: '나가기',
      cancelLabel: '계속 풀기',
      onConfirm: closeLesson
    });
  }

  function spawnConfetti() {
    const layer = document.getElementById('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#EF7316', '#FFE27A', '#FFA726', '#45C88B', '#249C6B'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.4) + 's';
      layer.appendChild(piece);
    }
  }

  // ==================== MOCK EXAM TAB & CBT RUNNER ====================
  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function renderExamTab() {
    if (!Exam) return;
    const s = Storage.getState();
    const course = getCourse();
    const catalog = Exam.getExamCatalog(s.activeCourse);
    const history = Storage.getExamHistory(s.activeCourse);

    let passedCount = 0;
    let attemptedCount = 0;
    let bestScoreSum = 0;
    catalog.forEach(function (spec) {
      const h = history[spec.examId];
      if (h && h.attempts > 0) {
        attemptedCount += 1;
        bestScoreSum += (h.bestScore || 0);
        if (h.passed) passedCount += 1;
      }
    });
    const avgBest = attemptedCount > 0 ? Math.round(bestScoreSum / attemptedCount) : 0;
    const readingToggleLabel = examReadingOverride === null
      ? '시험지 읽기 표기: 실전 자동'
      : (examReadingOverride ? '시험지 읽기 표기: 항상 표시' : '시험지 읽기 표기: 숨김 (실전)');

    let html =
      renderTrainingHubBar() +
      '<div class="exam-hero">' +
        '<div class="exam-hero-top">' +
          '<div>' +
            '<div class="hero-eyebrow">' + esc(course.name) + ' · 급수별 미니 모의평가</div>' +
            '<h2 class="exam-hero-title">' + esc(course.name) + ' 미니 모의시험</h2>' +
            '<p class="side-subtext" style="margin:6px 0 0">핵심 출제 유형(듣기·어휘·문법·독해' + (s.activeCourse === 'zh' ? '·HSK 3 쓰기' : '·JLPT 문법 ★') + ')을 짧은 시간 안에 집중 점검합니다.</p>' +
          '</div>' +
          '<button class="quick-toggle ' + (examReadingOverride === true ? 'active' : '') + '" id="exam-reading-toggle" type="button" aria-pressed="' + String(examReadingOverride === true) + '">' +
            '<span class="qt-dot"></span><span>' + esc(readingToggleLabel) + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="exam-info-banner">' +
          (s.activeCourse === 'zh'
            ? '실제 HSK 시험 안내: HSK 1(40문항·40분), HSK 2(60문항·55분), HSK 3(80문항·90분, 쓰기 10문항 포함). 망고링고는 이동 중에도 풀 수 있는 15~24문항 미니 모의고사입니다.'
            : '실제 JLPT 시험 안내: N5(언어지식+독해+청해 약 90분), N4(약 115분). 망고링고는 핵심 유형과 ★ 문법 배열을 압축한 15~20문항 미니 모의고사입니다.') +
        '</div>' +
        '<div class="exam-stats-row">' +
          '<div class="exam-stat-chip"><span>미니 모의 수</span><strong>' + catalog.length + '세트</strong></div>' +
          '<div class="exam-stat-chip"><span>합격 완료</span><strong style="color:var(--correct)">' + passedCount + ' / ' + catalog.length + '</strong></div>' +
          '<div class="exam-stat-chip"><span>최고 점수 평균</span><strong style="color:var(--accent)">' + (attemptedCount > 0 ? avgBest + '점' : '-') + '</strong></div>' +
        '</div>' +
        '<div class="section-filter-bar" style="margin-top:14px">' +
          '<button class="filter-pill ' + (examFilter === 'all' ? 'active' : '') + '" data-efilter="all">전체 급수</button>';

    course.sections.forEach(function (sec) {
      html += '<button class="filter-pill ' + (examFilter === sec.id ? 'active' : '') + '" data-efilter="' + sec.id + '">' + esc(sec.level) + '</button>';
    });
    html += '</div></div>';

    course.sections.forEach(function (sec) {
      if (examFilter !== 'all' && examFilter !== sec.id) return;
      const secExams = catalog.filter(function (e) { return e.sectionId === sec.id; });
      html +=
        '<div class="exam-section-block">' +
          '<div class="exam-section-head">' +
            '<span class="section-level-tag" style="background:' + sec.color + '">' + esc(sec.level) + '</span>' +
            '<h3>' + esc(sec.title) + '</h3>' +
          '</div>' +
          '<div class="exam-grid">';

      secExams.forEach(function (spec) {
        const rec = history[spec.examId];
        const statusCls = rec && rec.passed ? 'passed' : (rec && rec.attempts > 0 ? 'tried' : '');
        const statusText = rec && rec.passed
          ? '합격 · 최고 ' + rec.bestScore + '점'
          : (rec && rec.attempts > 0 ? '최고 ' + rec.bestScore + '점 (' + rec.attempts + '회)' : '미응시');
        const mins = Math.round(spec.durationSec / 60);

        html +=
          '<div class="exam-card" style="--exam-color:' + spec.color + '">' +
            '<div class="exam-card-top">' +
              '<span class="exam-set-badge">' + esc(spec.setBadge) + '</span>' +
              '<span class="exam-status-pill ' + statusCls + '">' + esc(statusText) + '</span>' +
            '</div>' +
            '<h4 class="exam-card-title">' + esc(spec.title) + '</h4>' +
            '<p class="exam-card-sub">' + esc(spec.subtitle) + '</p>' +
            '<div class="exam-card-meta">' +
              '<span>' + ICONS.clipboard + ' ' + spec.questionCount + '문항</span>' +
              '<span>' + ICONS.clock + ' ' + mins + '분</span>' +
              '<span>합격 ' + spec.passScore + '점</span>' +
            '</div>' +
            '<div class="exam-part-tags">' +
              '<span>듣기 ' + spec.parts.listening + '</span>' +
              '<span>어휘 ' + spec.parts.vocab + '</span>' +
              '<span>문법·독해 ' + spec.parts.reading + '</span>' +
              (spec.parts.writing ? '<span>쓰기 ' + spec.parts.writing + '</span>' : '') +
            '</div>' +
            '<button class="btn-primary exam-start-btn" data-start-exam="' + esc(spec.examId) + '" type="button">' +
              (rec && rec.attempts > 0 ? '다시 응시하기' : '시험 응시하기') +
            '</button>' +
          '</div>';
      });

      html += '</div></div>';
    });

    const view = document.getElementById('main-view');
    view.innerHTML = html;

    const resumeBtn = document.getElementById('resume-lesson-btn');
    if (resumeBtn && savedSession) {
      resumeBtn.addEventListener('click', function () {
        resumeSavedLesson(savedSession);
      });
    }
    const discardBtn = document.getElementById('discard-lesson-btn');
    if (discardBtn) {
      discardBtn.addEventListener('click', function () {
        safeRemoveSession(LESSON_SESSION_KEY);
        renderLearnTab();
      });
    }
    const nudgeSignBtn = document.getElementById('nudge-signin-btn');
    if (nudgeSignBtn) {
      nudgeSignBtn.addEventListener('click', triggerGoogleSignIn);
    }
    const nudgeDismissBtn = document.getElementById('nudge-dismiss-btn');
    if (nudgeDismissBtn) {
      nudgeDismissBtn.addEventListener('click', function () {
        safeSetLocal('mangolingo_sync_nudge_until', Date.now() + 7 * 86400 * 1000);
        renderLearnTab();
      });
    }
    wireTrainingHubTabs(view);

    const rToggle = document.getElementById('exam-reading-toggle');
    if (rToggle) {
      rToggle.addEventListener('click', function () {
        if (examReadingOverride === null) examReadingOverride = true;
        else if (examReadingOverride === true) examReadingOverride = false;
        else examReadingOverride = null;
        renderExamTab();
      });
    }

    view.querySelectorAll('[data-efilter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        examFilter = btn.dataset.efilter;
        renderExamTab();
      });
    });

    view.querySelectorAll('[data-start-exam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startMockExam(s.activeCourse, btn.dataset.startExam);
      });
    });
  }

  function stopExamTimer() {
    if (examRunner && examRunner.timerId) {
      clearInterval(examRunner.timerId);
      examRunner.timerId = null;
    }
    if (examRunner && examRunner.visibilityHandler && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', examRunner.visibilityHandler);
      examRunner.visibilityHandler = null;
    }
  }

  function syncExamRemaining() {
    if (!examRunner || examRunner.finished) return;
    const elapsedSec = Math.floor((Date.now() - examRunner.startedAt) / 1000);
    examRunner.remainingSec = Math.max(0, examRunner.exam.durationSec - elapsedSec);
    updateExamTimerDisplay();
    if (examRunner.remainingSec <= 0) {
      submitMockExam(true);
    }
  }

  function updateExamTimerDisplay() {
    if (!examRunner) return;
    const pill = document.getElementById('exam-timer-pill');
    if (!pill) return;
    pill.textContent = formatMmSs(examRunner.remainingSec);
    pill.classList.toggle('urgent', examRunner.remainingSec <= 60);
  }

  function startMockExam(courseId, examId) {
    if (!Exam) return;
    stopExamTimer();
    const exam = Exam.generateMockExam(courseId, examId);
    if (!exam) return;

    const showReading = examReadingOverride !== null ? examReadingOverride : Boolean(exam.defaultShowReading);

    examRunner = {
      exam: exam,
      index: 0,
      answers: new Array(exam.questions.length).fill(null),
      flagged: {},
      playCounts: {},
      showReading: showReading,
      omrOpen: false,
      remainingSec: exam.durationSec,
      startedAt: Date.now(),
      timerId: null,
      visibilityHandler: null,
      finished: false,
      report: null,
      reviewFilter: 'all'
    };

    examRunner.timerId = setInterval(syncExamRemaining, 1000);
    if (typeof document !== 'undefined') {
      examRunner.visibilityHandler = function () {
        if (document.visibilityState === 'visible') syncExamRemaining();
      };
      document.addEventListener('visibilitychange', examRunner.visibilityHandler);
    }

    openAccessibleDialog(document.getElementById('exam-modal'), document.getElementById('exam-close-btn'), requestCloseExam);
    renderExamStep();
  }

  function isExamAnsFilled(ans) {
    if (Array.isArray(ans)) return ans.length > 0;
    if (typeof ans === 'number') return true;
    return typeof ans === 'string' && ans.trim().length > 0;
  }

  function renderExamOmr() {
    const bar = document.getElementById('exam-omr-bar');
    if (!bar || !examRunner) return;
    const toggleVisible = examRunner.omrOpen && !examRunner.finished;
    bar.classList.toggle('hidden', !toggleVisible);
    if (!toggleVisible) return;

    let answeredCount = 0;
    examRunner.answers.forEach(function (a) { if (isExamAnsFilled(a)) answeredCount += 1; });

    let html =
      '<div class="exam-omr-top">' +
        '<span>답안 마킹 현황 (' + answeredCount + ' / ' + examRunner.exam.questions.length + ')</span>' +
        '<button class="btn-primary exam-omr-submit-btn" id="exam-omr-submit-btn" type="button">채점 제출</button>' +
      '</div>' +
      '<div class="exam-omr-grid">';

    examRunner.exam.questions.forEach(function (q, idx) {
      const isCur = idx === examRunner.index;
      const isAns = isExamAnsFilled(examRunner.answers[idx]);
      const isFlag = Boolean(examRunner.flagged[idx]);
      const cls = [
        'omr-cell',
        isCur ? 'current' : '',
        isAns ? 'answered' : '',
        isFlag ? 'flagged' : ''
      ].filter(Boolean).join(' ');
      html += '<button class="' + cls + '" data-omr-idx="' + idx + '" type="button">' + q.number + '</button>';
    });

    html += '</div>';
    bar.innerHTML = html;

    bar.querySelectorAll('[data-omr-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!examRunner || examRunner.finished) return;
        examRunner.index = Number(btn.dataset.omrIdx);
        renderExamStep();
      });
    });

    const submitBtn = document.getElementById('exam-omr-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        requestSubmitExam();
      });
    }
  }

  function renderExamStep() {
    if (!examRunner) return;
    const exam = examRunner.exam;
    const total = exam.questions.length;

    document.getElementById('exam-title-label').textContent = exam.title;
    const omrBtn = document.getElementById('exam-omr-toggle-btn');
    const timerPill = document.getElementById('exam-timer-pill');
    const footer = document.getElementById('exam-footer');
    const body = document.getElementById('exam-body');

    if (examRunner.finished) {
      document.getElementById('exam-sub-counter').textContent = '성적 리포트';
      if (omrBtn) omrBtn.classList.add('hidden');
      if (timerPill) timerPill.classList.add('hidden');
      if (footer) footer.classList.add('hidden');
      renderExamOmr();
      renderExamReport(body);
      return;
    }

    if (omrBtn) omrBtn.classList.remove('hidden');
    if (timerPill) timerPill.classList.remove('hidden');
    if (footer) footer.classList.remove('hidden');
    updateExamTimerDisplay();

    const q = exam.questions[examRunner.index];
    document.getElementById('exam-sub-counter').textContent = q.number + ' / ' + total + ' · ' + q.partLabel;

    if (omrBtn) {
      omrBtn.classList.toggle('active', examRunner.omrOpen);
      let ansCnt = 0;
      examRunner.answers.forEach(function (a) { if (isExamAnsFilled(a)) ansCnt += 1; });
      omrBtn.textContent = 'OMR (' + ansCnt + '/' + total + ')';
    }
    renderExamOmr();

    const prevBtn = document.getElementById('exam-prev-btn');
    const flagBtn = document.getElementById('exam-flag-btn');
    const nextBtn = document.getElementById('exam-next-btn');
    if (prevBtn) prevBtn.disabled = examRunner.index === 0;
    if (flagBtn) {
      const isFlagged = Boolean(examRunner.flagged[examRunner.index]);
      flagBtn.classList.toggle('active', isFlagged);
      flagBtn.innerHTML = ICONS.flag + '<span>' + (isFlagged ? '체크됨' : '나중에 보기') + '</span>';
    }
    if (nextBtn) {
      const isLast = examRunner.index === total - 1;
      nextBtn.textContent = isLast ? '채점 제출하기' : '다음 문항';
    }

    const letters = ['A', 'B', 'C', 'D'];
    const picked = examRunner.answers[examRunner.index];
    const playCount = examRunner.playCounts[examRunner.index] || 0;

    let html =
      '<div class="exam-q-head">' +
        '<span class="q-badge" style="margin:0">' + esc(q.partLabel) + ' · ' + q.number + '번</span>' +
      '</div>' +
      '<h2 class="q-prompt">' + esc(q.prompt) + '</h2>';

    if (q.part === 'listening') {
      html +=
        '<div class="listen-controls">' +
          '<button class="audio-btn audio-btn-lg" id="exam-speak-btn" type="button" aria-label="음성 듣기">' + ICONS.speaker + '</button>' +
          '<button class="audio-btn-slow" id="exam-speak-slow-btn" type="button" title="천천히 듣기">0.7×</button>' +
        '</div>' +
        '<div class="exam-play-hint">재생 횟수: <strong>' + playCount + '</strong>회 · R 키로 다시 들을 수 있습니다</div>';
    } else if (q.subtype === 'jlpt_star') {
      const starChosen = picked !== null && q.choices[picked] ? q.choices[picked].label : '★';
      const starSlot = typeof q.starSlot === 'number' ? q.starSlot : 2;
      const slotsHtml = [0, 1, 2, 3].map(function (sIdx) {
        return sIdx === starSlot ? '<span class="blank-slot">' + esc(starChosen) + '</span>' : '＿＿';
      }).join(' ');
      html +=
        '<div class="exam-star-box" lang="ja">' +
          '<span>' + esc(q.stemBefore) + '</span>' +
          ' <span class="exam-star-slots">' + slotsHtml + '</span> ' +
          '<span>' + esc(q.stemAfter) + '</span>' +
        '</div>';
    } else if (q.subtype === 'hsk3_order') {
      const selectedArr = Array.isArray(picked) ? picked : [];
      html +=
        '<div class="prompt-sub" style="margin-bottom:10px">뜻 힌트: ' + esc(q.koHint) + (q.grammarHint ? ' · ' + esc(q.grammarHint) : '') + '</div>' +
        '<div class="answer-zone" id="exam-answer-zone">' +
          (!selectedArr.length
            ? '<span class="answer-zone-placeholder">아래 단어 조각을 순서대로 눌러 문장을 완성하세요</span>'
            : selectedArr.map(function (tk, tIdx) {
                return '<button type="button" class="word-tile" data-exam-remove-tile="' + tIdx + '" lang="zh-CN">' + esc(tk) + '</button>';
              }).join('')) +
        '</div>' +
        '<div class="tile-bank">' +
          (q.tokens || []).map(function (tk) {
            const isUsed = selectedArr.indexOf(tk) !== -1;
            return '<button type="button" class="word-tile ' + (isUsed ? 'used' : '') + '" data-exam-add-tile="' + esc(tk) + '" lang="zh-CN" ' + (isUsed ? 'disabled' : '') + '>' + esc(tk) + '</button>';
          }).join('') +
        '</div>';
    } else if (q.subtype === 'hsk3_pinyin_write') {
      const currText = typeof picked === 'string' ? picked : '';
      html +=
        '<div class="blank-sentence-box" style="margin-bottom:16px">' +
          '<div lang="zh-CN">' + esc(q.stemBefore) + '<span class="blank-slot">(' + esc(formatReading(q.stemPinyin, 'zh')) + ')</span>' + esc(q.stemAfter) + '</div>' +
          '<div style="font-size:13px;color:var(--text-muted);margin-top:8px;font-weight:600">뜻: ' + esc(q.koHint) + '</div>' +
        '</div>' +
        '<input id="exam-text-input" class="typing-input" lang="zh-CN" type="text" autocomplete="off" placeholder="해당 병음의 중국어 한자를 입력하세요..." value="' + esc(currText) + '">';
    } else if (q.subtype === 'fill_blank') {
      const chosenLbl = picked !== null && q.choices[picked] ? q.choices[picked].label : '___';
      html +=
        '<div class="blank-sentence-box" style="margin-bottom:18px" lang="' + langAttr(exam.courseId) + '">' +
          esc(q.stemBefore) + '<span class="blank-slot">' + esc(chosenLbl) + '</span>' + esc(q.stemAfter) +
        '</div>';
    } else if (q.stemMain) {
      html +=
        '<div class="prompt-card">' +
          (q.speakText && q.part !== 'reading' ? '<button class="audio-btn" id="exam-speak-btn" type="button" aria-label="발음 듣기">' + ICONS.speaker + '</button>' : '') +
          '<div>' +
            '<div class="prompt-main-text">' + tgtAuto(q.stemMain, exam.courseId) + '</div>' +
            (examRunner.showReading && q.stemReading ? '<div class="prompt-reading">' + tgtAuto(formatReading(q.stemReading, exam.courseId), exam.courseId) + '</div>' : '') +
          '</div>' +
        '</div>';
    }

    if (q.choices && q.choices.length) {
      html += '<div class="choices-grid">';
      q.choices.forEach(function (c, idx) {
        const isSelected = picked === idx;
        html +=
          '<button class="choice-card ' + (isSelected ? 'selected' : '') + '" data-exam-choice="' + idx + '" type="button">' +
            '<div class="exam-choice-row">' +
              '<span class="exam-choice-letter">' + letters[idx] + '</span>' +
              '<div>' +
                '<div class="choice-main">' + tgtAuto(c.label, exam.courseId) + '</div>' +
                (examRunner.showReading && c.reading ? '<div class="choice-reading">' + tgtAuto(formatReading(c.reading, exam.courseId), exam.courseId) + '</div>' : '') +
              '</div>' +
            '</div>' +
          '</button>';
      });
      html += '</div>';
    }

    body.innerHTML = html;

    body.querySelectorAll('[data-exam-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!examRunner || examRunner.finished) return;
        examRunner.answers[examRunner.index] = Number(btn.dataset.examChoice);
        Audio.playTap();
        renderExamStep();
      });
    });

    body.querySelectorAll('[data-exam-add-tile]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!examRunner || examRunner.finished) return;
        const curr = Array.isArray(examRunner.answers[examRunner.index]) ? examRunner.answers[examRunner.index].slice() : [];
        curr.push(btn.dataset.examAddTile);
        examRunner.answers[examRunner.index] = curr;
        Audio.playTap();
        renderExamStep();
      });
    });

    body.querySelectorAll('[data-exam-remove-tile]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!examRunner || examRunner.finished) return;
        const curr = Array.isArray(examRunner.answers[examRunner.index]) ? examRunner.answers[examRunner.index].slice() : [];
        const rmIdx = Number(btn.dataset.examRemoveTile);
        curr.splice(rmIdx, 1);
        examRunner.answers[examRunner.index] = curr.length ? curr : null;
        Audio.playTap();
        renderExamStep();
      });
    });

    const examTextInput = document.getElementById('exam-text-input');
    if (examTextInput) {
      examTextInput.focus();
      examTextInput.setSelectionRange(examTextInput.value.length, examTextInput.value.length);
      examTextInput.addEventListener('input', function () {
        if (!examRunner || examRunner.finished) return;
        examRunner.answers[examRunner.index] = examTextInput.value;
      });
      examTextInput.addEventListener('keydown', function (e) {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter') {
          e.preventDefault();
          nextExamQuestion();
        }
      });
    }

    const spBtn = document.getElementById('exam-speak-btn');
    if (spBtn && q.speakText) {
      spBtn.addEventListener('click', function () {
        examRunner.playCounts[examRunner.index] = (examRunner.playCounts[examRunner.index] || 0) + 1;
        Audio.speak(q.speakText, exam.ttsLang, false);
        const hintEl = body.querySelector('.exam-play-hint strong');
        if (hintEl) hintEl.textContent = String(examRunner.playCounts[examRunner.index]);
      });
    }

    const spSlowBtn = document.getElementById('exam-speak-slow-btn');
    if (spSlowBtn && q.speakText) {
      spSlowBtn.addEventListener('click', function () {
        examRunner.playCounts[examRunner.index] = (examRunner.playCounts[examRunner.index] || 0) + 1;
        Audio.speak(q.speakText, exam.ttsLang, true);
        const hintEl = body.querySelector('.exam-play-hint strong');
        if (hintEl) hintEl.textContent = String(examRunner.playCounts[examRunner.index]);
      });
    }
  }

  function requestSubmitExam() {
    if (!examRunner || examRunner.finished) return;
    let unanswered = 0;
    examRunner.answers.forEach(function (a) { if (!isExamAnsFilled(a)) unanswered += 1; });
    const msg = unanswered > 0
      ? '아직 풀지 않은 문항이 ' + unanswered + '개 있습니다. 이대로 채점할까요?'
      : '모든 문항을 풀었습니다. 답안을 제출하고 채점할까요?';
    openConfirmDialog({
      title: '모의시험 답안 제출',
      message: msg,
      confirmLabel: '제출 및 채점',
      cancelLabel: '계속 풀기',
      onConfirm: function () { submitMockExam(false); }
    });
  }

  function submitMockExam(autoTimedOut) {
    if (!examRunner || examRunner.finished) return;
    stopExamTimer();
    const elapsed = Math.min(
      examRunner.exam.durationSec,
      Math.max(1, Math.round((Date.now() - examRunner.startedAt) / 1000))
    );
    const report = Exam.gradeExam(examRunner.exam, examRunner.answers, elapsed);
    examRunner.finished = true;
    examRunner.report = report;

    Storage.recordExamResult(examRunner.exam.courseId, examRunner.exam.examId, report);
    if (report.passed) {
      Audio.playLevelUp();
    } else {
      Audio.playComplete();
    }
    if (autoTimedOut) {
      showToast('시험 시간이 종료되어 자동 채점되었습니다.');
    }
    renderExamStep();
  }

  function renderExamReport(body) {
    if (!examRunner || !examRunner.report) return;
    const r = examRunner.report;
    const letters = ['A', 'B', 'C', 'D'];
    const filterMode = examRunner.reviewFilter || 'all';
    const visibleItems = r.reviewItems.filter(function (it) {
      return filterMode === 'wrong' ? !it.isCorrect : true;
    });

    let html =
      '<div class="exam-report-card">' +
        '<div class="exam-report-top">' +
          '<div>' +
            '<span class="exam-grade-pill ' + (r.passed ? 'passed' : 'failed') + '">' + esc(r.gradeLabel) + ' · 기준 ' + r.passScore + '점</span>' +
            '<h2 class="exam-report-title">' + esc(r.title) + '</h2>' +
          '</div>' +
          '<div class="exam-score-big">' + r.score + '<small>점</small></div>' +
        '</div>' +
        '<div class="summary-stats" style="margin:16px 0">' +
          '<div class="summary-stat-card"><strong>' + r.correctCount + ' / ' + r.totalCount + '</strong><span>정답 문항</span></div>' +
          '<div class="summary-stat-card"><strong>' + formatMmSs(r.elapsedSeconds) + '</strong><span>소요 시간</span></div>' +
          '<div class="summary-stat-card"><strong style="color:' + (r.passed ? 'var(--correct)' : 'var(--wrong)') + '">' + (r.passed ? '합격' : '불합격') + '</strong><span>판정 결과</span></div>' +
        '</div>' +
        '<div class="exam-breakdown-list">';

    r.breakdown.forEach(function (b) {
      html +=
        '<div class="exam-breakdown-row">' +
          '<div class="exam-breakdown-meta"><span>' + esc(b.label) + '</span><strong>' + b.correct + ' / ' + b.total + ' (' + b.pct + '%)</strong></div>' +
          '<div class="xp-bar-track"><div class="xp-bar-fill" style="width:' + b.pct + '%;background:' + (b.pct >= 70 ? 'var(--correct)' : (b.pct >= 50 ? 'var(--gold)' : 'var(--wrong)')) + '"></div></div>' +
        '</div>';
    });

    html +=
        '</div>' +
        '<div class="exam-reco-box">' + esc(r.recommendation) + '</div>' +
        '<div class="exam-report-actions">' +
          (r.wrongItemIds.length > 0 ? '<button class="btn-primary" id="exam-practice-wrong-btn" type="button">오답 바로 복습 (' + r.wrongItemIds.length + '개)</button>' : '') +
          '<button class="btn-secondary" id="exam-retry-btn" type="button">다시 응시하기</button>' +
          '<button class="btn-secondary" id="exam-done-btn" type="button">목록으로 돌아가기</button>' +
        '</div>' +
      '</div>';

    html +=
      '<div class="exam-review-head">' +
        '<h3>문항별 해설 및 복습</h3>' +
        '<div class="subtabs" style="margin:0">' +
          '<button class="subtab-btn ' + (filterMode === 'all' ? 'active' : '') + '" data-rfilter="all">전체 (' + r.reviewItems.length + ')</button>' +
          '<button class="subtab-btn ' + (filterMode === 'wrong' ? 'active' : '') + '" data-rfilter="wrong">오답만 (' + (r.totalCount - r.correctCount) + ')</button>' +
        '</div>' +
      '</div>' +
      '<div class="exam-review-list">';

    if (!visibleItems.length) {
      html += '<div class="side-card" style="text-align:center">오답이 없습니다. 완벽합니다!</div>';
    } else {
      visibleItems.forEach(function (item) {
        const q = item.question;
        let myLabel = '미응답';
        let ansLabel = '';
        if (q.inputKind === 'order' || q.inputKind === 'text') {
          myLabel = item.userAnswer || '미응답';
          ansLabel = (q.acceptedAnswers && q.acceptedAnswers[0]) || '';
        } else {
          myLabel = item.selectedIndex !== null && q.choices[item.selectedIndex]
            ? letters[item.selectedIndex] + '. ' + q.choices[item.selectedIndex].label
            : '미응답';
          ansLabel = q.choices[q.correctIndex]
            ? letters[q.correctIndex] + '. ' + q.choices[q.correctIndex].label
            : '';
        }

        html +=
          '<div class="exam-review-item ' + (item.isCorrect ? 'correct' : 'wrong') + '">' +
            '<div class="exam-review-top">' +
              '<span class="exam-review-num">' + q.number + '번 · ' + esc(q.partLabel) + '</span>' +
              '<div style="display:flex;align-items:center;gap:8px">' +
                (q.speakText ? '<button class="audio-btn" style="width:32px;height:32px" data-exam-review-speak="' + esc(q.speakText) + '" type="button" aria-label="발음 듣기">' + ICONS.speaker + '</button>' : '') +
                '<span class="exam-review-badge ' + (item.isCorrect ? 'correct' : 'wrong') + '">' + (item.isCorrect ? '정답' : '오답') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="exam-review-prompt">' + esc(q.prompt) + (q.stemMain ? ' — ' + tgtAuto(q.stemMain, examRunner.exam.courseId) : (q.stemBefore || q.stemAfter ? ' — <span lang="' + langAttr(examRunner.exam.courseId) + '">' + esc(q.stemBefore) + ' ___ ' + esc(q.stemAfter) + '</span>' : '')) + '</div>' +
            '<div class="exam-review-answers">' +
              '<span>내 답: <strong>' + tgtAuto(myLabel, examRunner.exam.courseId) + '</strong></span>' +
              (!item.isCorrect ? '<span>정답: <strong style="color:var(--correct)">' + tgtAuto(ansLabel, examRunner.exam.courseId) + '</strong></span>' : '') +
            '</div>' +
            '<div class="exam-review-explain">' + esc(q.explain) + '</div>' +
          '</div>';
      });
    }
    html += '</div>';

    body.innerHTML = html;

    body.querySelectorAll('[data-rfilter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        examRunner.reviewFilter = btn.dataset.rfilter;
        renderExamReport(body);
      });
    });

    body.querySelectorAll('[data-exam-review-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.examReviewSpeak, examRunner.exam.ttsLang, false);
      });
    });

    const wrongPracticeBtn = document.getElementById('exam-practice-wrong-btn');
    if (wrongPracticeBtn) {
      wrongPracticeBtn.addEventListener('click', function () {
        const cid = examRunner.exam.courseId;
        closeExam();
        startLesson(Engine.generateMistakeLesson(cid));
      });
    }

    const retryBtn = document.getElementById('exam-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        startMockExam(examRunner.exam.courseId, examRunner.exam.examId);
      });
    }

    const doneBtn = document.getElementById('exam-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', closeExam);
    }
  }

  function prevExamQuestion() {
    if (!examRunner || examRunner.finished || examRunner.index <= 0) return;
    examRunner.index -= 1;
    renderExamStep();
  }

  function nextExamQuestion() {
    if (!examRunner || examRunner.finished) return;
    if (examRunner.index < examRunner.exam.questions.length - 1) {
      examRunner.index += 1;
      renderExamStep();
    } else {
      requestSubmitExam();
    }
  }

  function toggleExamFlag() {
    if (!examRunner || examRunner.finished) return;
    examRunner.flagged[examRunner.index] = !examRunner.flagged[examRunner.index];
    renderExamStep();
  }

  function toggleExamOmr() {
    if (!examRunner || examRunner.finished) return;
    examRunner.omrOpen = !examRunner.omrOpen;
    renderExamStep();
  }

  function closeExam() {
    stopExamTimer();
    examRunner = null;
    closeAccessibleDialog(document.getElementById('exam-modal'));
    renderAll();
  }

  function requestCloseExam() {
    if (!examRunner || examRunner.finished) {
      closeExam();
      return;
    }
    openConfirmDialog({
      title: '모의시험 종료',
      message: '진행 중인 모의시험을 종료하고 나갈까요? 현재 작성 중인 답안은 저장되지 않습니다.',
      confirmLabel: '종료하기',
      cancelLabel: '계속 풀기',
      danger: true,
      onConfirm: closeExam
    });
  }

  function isExamActive() {
    return Boolean(examRunner && !examRunner.finished);
  }

  function renderSoundDrillTab() {
    const s = Storage.getState();
    const course = getCourse();
    const view = document.getElementById('main-view');
    const isZh = s.activeCourse === 'zh';
    let html = renderTrainingHubBar();

    if (isZh) {
      const sandhiExamples = [
        { text: '不是', reading: 'bú shì', ko: '아니다 (bù + 4성 -> bú)' },
        { text: '不对', reading: 'bú duì', ko: '틀리다 (bù + 4성 -> bú)' },
        { text: '一个', reading: 'yí gè', ko: '한 개 (yī + 4성 -> yí)' },
        { text: '一百', reading: 'yì bǎi', ko: '백 (yī + 3성 -> yì)' },
        { text: '一天', reading: 'yì tiān', ko: '하루 (yī + 1성 -> yì)' }
      ];
      html +=
        '<div class="side-card" style="margin-bottom:18px">' +
          '<div class="hero-eyebrow">HSK 1–3 중국어 성조 정복</div>' +
          '<h2 style="margin:4px 0 6px">중국어 성조 판별 드릴</h2>' +
          '<p class="side-subtext" style="margin:0">경성을 제외한 1·2·3·4성 음절만 엄선해 1음절 성조 높낮이와 2음절 조합·변조(变调)를 귀로 집중 훈련합니다.</p>' +
        '</div>' +
        '<div class="practice-grid">' +
          '<div class="practice-card">' +
            '<div class="practice-icon">' + ICONS.headphones + '</div>' +
            '<h3>1음절 성조 판별 (10문제)</h3>' +
            '<p>한 글자 음절을 듣고 1성(ˉ)·2성(ˊ)·3성(ˇ)·4성(ˋ)을 성조 곡선과 함께 바로 판별합니다.</p>' +
            '<button class="btn-primary" data-tone-drill="single" type="button">1음절 시작</button>' +
          '</div>' +
          '<div class="practice-card">' +
            '<div class="practice-icon">' + ICONS.bolt + '</div>' +
            '<h3>2음절 성조 조합 (10문제)</h3>' +
            '<p>실제 HSK 2음절 어휘의 앞·뒤 성조 조합을 고르며 不·一 변조 감각까지 함께 익힙니다.</p>' +
            '<button class="btn-primary" data-tone-drill="pair" type="button">2음절 시작</button>' +
          '</div>' +
          '<div class="practice-card">' +
            '<div class="practice-icon">' + ICONS.refresh + '</div>' +
            '<h3>성조 종합 믹스 (10문제)</h3>' +
            '<p>1음절과 2음절 성조 문제를 절반씩 섞어 실전 청취 반응 속도를 높입니다.</p>' +
            '<button class="btn-secondary" data-tone-drill="mixed" type="button">종합 믹스 시작</button>' +
          '</div>' +
        '</div>' +
        '<div class="sandhi-box">' +
          '<h3 style="margin:0 0 8px">핵심 성조 변화 (变调) 정리</h3>' +
          '<p class="side-subtext" style="margin:0 0 12px">"不(bù)"는 4성 앞에서 2성(bú)으로, "一(yī)"은 4성 앞에서 2성(yí)·1·2·3성 앞에서 4성(yì)으로 발음됩니다. 눌러서 소리를 들어보세요.</p>' +
          '<div class="tone-examples">' +
            sandhiExamples.map(function (ex) {
              return '<button type="button" class="tone-ex-btn" data-speak="' + esc(ex.text) + '">' +
                ICONS.speaker + ' ' + tgt(ex.text, 'zh') + ' (' + esc(ex.reading) + ') · ' + esc(ex.ko) +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>';

      view.innerHTML = html;
      wireTrainingHubTabs(view);
      view.querySelectorAll('[data-tone-drill]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          startLesson(Engine.generateTonePickDrill(btn.dataset.toneDrill));
        });
      });
      view.querySelectorAll('[data-speak]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          Audio.speak(btn.dataset.speak, course.ttsLang, false);
        });
      });
      return;
    }

    // Japanese 장음·촉음 최소대립쌍
    const allPairs = window.LingoApp.JA_MINIMAL_PAIRS || [];
    const visiblePairs = soundDrillFilter === 'all'
      ? allPairs
      : allPairs.filter(function (p) { return p.category === soundDrillFilter; });

    html +=
      '<div class="side-card" style="margin-bottom:18px">' +
        '<div class="hero-eyebrow">JLPT N5–N4 일본어 박자 정복</div>' +
        '<h2 style="margin:4px 0 6px">일본어 장음(長音)·촉음(促音) 최소대립쌍</h2>' +
        '<p class="side-subtext" style="margin:0">おばさん(아주머니) vs おばあさん(할머니), きて(와서) vs きって(우표)처럼 1박자 길이 차이로 뜻이 갈리는 ' + allPairs.length + '쌍을 집중 훈련합니다.</p>' +
      '</div>' +
      '<div class="practice-grid">' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.headphones + '</div>' +
          '<h3>장음·촉음 혼합 퀴즈 (10문제)</h3>' +
          '<p>장음과 촉음 최소대립쌍을 듣고 정확한 가나 표기를 골라 귀를 단련합니다.</p>' +
          '<button class="btn-primary" data-len-drill="all" type="button">혼합 퀴즈 시작</button>' +
        '</div>' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.clock + '</div>' +
          '<h3>장음 집중 구별 (10문제)</h3>' +
          '<p>お/おう·あ/ああ·이/いい·가타카나 ー 장음만 골라 집중 비교합니다.</p>' +
          '<button class="btn-primary" data-len-drill="long" type="button">장음만 훈련</button>' +
        '</div>' +
        '<div class="practice-card">' +
          '<div class="practice-icon">' + ICONS.bolt + '</div>' +
          '<h3>촉음(っ) 집중 구별 (10문제)</h3>' +
          '<p>작은 っ 앞의 한 박자 멈춤(받침 휴지)을 정확히 듣는 훈련입니다.</p>' +
          '<button class="btn-secondary" data-len-drill="geminate" type="button">촉음만 훈련</button>' +
        '</div>' +
      '</div>' +
      '<div class="minimal-pairs-section">' +
        '<div class="section-filter-bar" style="margin:18px 0 12px">' +
          '<button type="button" class="filter-pill ' + (soundDrillFilter === 'all' ? 'active' : '') + '" data-mpcat="all">전체 (' + allPairs.length + '쌍)</button>' +
          '<button type="button" class="filter-pill ' + (soundDrillFilter === 'long' ? 'active' : '') + '" data-mpcat="long">장음 (12쌍)</button>' +
          '<button type="button" class="filter-pill ' + (soundDrillFilter === 'geminate' ? 'active' : '') + '" data-mpcat="geminate">촉음 っ (12쌍)</button>' +
        '</div>' +
        '<div class="minimal-pair-list">' +
          visiblePairs.map(function (p) {
            return '<div class="minimal-pair-row">' +
              '<div class="minimal-pair-sides">' +
                '<button type="button" class="minimal-side-btn" data-speak="' + esc(p.a.reading) + '">' +
                  '<span class="minimal-kana" lang="ja">' + esc(p.a.reading) + '</span>' +
                  '<small>' + (p.a.text !== p.a.reading ? tgtAuto(p.a.text, 'ja') + ' · ' : '') + esc(p.a.ko) + '</small>' +
                '</button>' +
                '<span class="minimal-vs" aria-hidden="true">vs</span>' +
                '<button type="button" class="minimal-side-btn" data-speak="' + esc(p.b.reading) + '">' +
                  '<span class="minimal-kana" lang="ja">' + esc(p.b.reading) + '</span>' +
                  '<small>' + (p.b.text !== p.b.reading ? tgtAuto(p.b.text, 'ja') + ' · ' : '') + esc(p.b.ko) + '</small>' +
                '</button>' +
              '</div>' +
              '<div class="minimal-pair-tip">' + esc(p.tip) + '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';

    view.innerHTML = html;
    wireTrainingHubTabs(view);
    view.querySelectorAll('[data-len-drill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startLesson(Engine.generateLengthPickDrill(btn.dataset.lenDrill));
      });
    });
    view.querySelectorAll('[data-mpcat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        soundDrillFilter = btn.dataset.mpcat;
        renderSoundDrillTab();
      });
    });
    view.querySelectorAll('[data-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.speak, course.ttsLang, false);
      });
    });
  }

  function renderDictationTab() {
    const s = Storage.getState();
    const course = getCourse();
    const view = document.getElementById('main-view');
    const allItems = Compose ? Compose.getItems(s.activeCourse) : [];
    const scoped = dictationLevel === 'all'
      ? allItems
      : allItems.filter(function (it) { return it.sectionId === dictationLevel; });

    let html =
      renderTrainingHubBar() +
      '<div class="side-card" style="margin-bottom:18px">' +
        '<div class="hero-eyebrow">' + esc(course.name) + ' · 청해·철자 통합 훈련</div>' +
        '<h2 style="margin:4px 0 6px">' + esc(course.name) + ' 문장 받아쓰기 (Dictation)</h2>' +
        '<p class="side-subtext" style="margin:0 0 14px">원어민 음성을 일반 속도 또는 0.7× 느린 속도로 듣고 문장 전체를 직접 받아 적습니다. 한자·병음(성조 생략 가능)·히라가나·로마자 입력 모두 자동 채점됩니다.</p>' +
        '<div class="section-filter-bar" style="margin-bottom:16px">' +
          '<button type="button" class="filter-pill ' + (dictationLevel === 'all' ? 'active' : '') + '" data-dsec="all">전체 급수 (' + allItems.length + '문장)</button>' +
          course.sections.map(function (sec) {
            const cnt = allItems.filter(function (it) { return it.sectionId === sec.id; }).length;
            return '<button type="button" class="filter-pill ' + (dictationLevel === sec.id ? 'active' : '') + '" data-dsec="' + esc(sec.id) + '">' + esc(sec.level) + ' (' + cnt + ')</button>';
          }).join('') +
        '</div>' +
        '<button type="button" class="btn-primary" id="start-dictation-btn" ' + (!scoped.length ? 'disabled' : '') + '>' +
          ICONS.speaker + ' <span>문장 받아쓰기 8문항 시작</span>' +
        '</button>' +
      '</div>';

    view.innerHTML = html;
    wireTrainingHubTabs(view);
    view.querySelectorAll('[data-dsec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dictationLevel = btn.dataset.dsec;
        renderDictationTab();
      });
    });
    const startBtn = document.getElementById('start-dictation-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        startLesson(Engine.generateDictationDrill(s.activeCourse, dictationLevel));
      });
    }
  }

  function renderHanjaBridgeTab() {
    const s = Storage.getState();
    const course = getCourse();
    const view = document.getElementById('main-view');
    const bridge = window.LingoApp.HANJA_BRIDGE || { sameMeaning: [], falseFriends: [] };
    const isJa = s.activeCourse === 'ja';
    const categories = ['all', '일상', '학교·직장', '사회·문화', '이동·자연', '추상·동작'];

    let html =
      renderTrainingHubBar() +
      '<div class="side-card" style="margin-bottom:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">' +
          '<div>' +
            '<div class="hero-eyebrow">한국인 맞춤 어휘 가속</div>' +
            '<h2 style="margin:4px 0 6px">한중일 한자어 비교</h2>' +
            '<p class="side-subtext" style="margin:0">한국어 한자어 ' + bridge.sameMeaning.length + '개의 중국어·일본어 대응 표현과, 뜻이 다른 동형이의어 ' + bridge.falseFriends.length + '개를 한눈에 비교합니다.</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn-primary" id="hb-quiz-same-btn">같은 뜻 퀴즈 (10문제)</button>' +
            '<button type="button" class="btn-secondary" id="hb-quiz-ff-btn">함정 한자어 퀴즈</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="subtabs">' +
        '<button type="button" class="subtab-btn ' + (hanjaMode === 'same' ? 'active' : '') + '" data-hbmode="same">같은 뜻 한자어 (' + bridge.sameMeaning.length + ')</button>' +
        '<button type="button" class="subtab-btn ' + (hanjaMode === 'false_friend' ? 'active' : '') + '" data-hbmode="false_friend">주의! 뜻이 다른 한자어 (' + bridge.falseFriends.length + ')</button>' +
      '</div>';

    if (hanjaMode === 'same') {
      const q = hanjaSearch.trim().toLowerCase();
      const filtered = bridge.sameMeaning.filter(function (it) {
        if (hanjaCategory !== 'all' && it.category !== hanjaCategory) return false;
        if (!q) return true;
        return it.ko.toLowerCase().indexOf(q) !== -1 ||
          it.hanja.indexOf(q) !== -1 ||
          it.zh.indexOf(q) !== -1 ||
          it.zhReading.toLowerCase().indexOf(q) !== -1 ||
          it.ja.indexOf(q) !== -1 ||
          it.jaReading.indexOf(q) !== -1;
      });
      html +=
        '<div class="dict-toolbar" style="margin-bottom:12px">' +
          '<input id="hanja-search-input" class="search-input" type="search" placeholder="한국어, 한자, 중국어·일본어 검색..." value="' + esc(hanjaSearch) + '">' +
        '</div>' +
        '<div class="section-filter-bar" style="margin-bottom:14px">' +
          categories.map(function (cat) {
            return '<button type="button" class="filter-pill ' + (hanjaCategory === cat ? 'active' : '') + '" data-hbcat="' + esc(cat) + '">' + (cat === 'all' ? '전체 (' + bridge.sameMeaning.length + ')' : esc(cat)) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="hanja-bridge-grid">' +
          filtered.map(function (it) {
            return '<div class="hanja-card">' +
              '<div class="hanja-card-ko">' +
                '<strong>' + esc(it.ko) + '</strong>' +
                '<span class="hanja-orig">' + esc(it.hanja) + '</span>' +
              '</div>' +
              '<div class="hanja-card-langs">' +
                '<button type="button" class="hanja-lang-btn ' + (!isJa ? 'focus-lang' : '') + '" data-hbspeak="' + esc(it.zh) + '" data-hblang="zh-CN">' +
                  '<small>中</small>' +
                  '<div><strong lang="zh-CN">' + esc(it.zh) + '</strong><span>' + esc(formatReading(it.zhReading, 'zh')) + '</span></div>' +
                '</button>' +
                '<button type="button" class="hanja-lang-btn ' + (isJa ? 'focus-lang' : '') + '" data-hbspeak="' + esc(it.ja) + '" data-hblang="ja">' +
                  '<small>日</small>' +
                  '<div><strong lang="ja">' + esc(it.ja) + '</strong><span lang="ja">' + esc(it.jaReading) + '</span></div>' +
                '</button>' +
              '</div>' +
              (it.note ? '<p class="side-subtext" style="margin:8px 0 0;font-size:12px">' + esc(it.note) + '</p>' : '') +
            '</div>';
          }).join('') +
        '</div>';
    } else {
      html +=
        '<div class="false-friends-grid">' +
          bridge.falseFriends.map(function (it) {
            return '<div class="false-friend-card">' +
              '<div class="ff-head">' +
                '<strong class="ff-hanja">' + esc(it.hanja) + '</strong>' +
                '<span class="ff-ko-badge">한: ' + esc(it.koMeaning) + '</span>' +
              '</div>' +
              '<div class="ff-cols">' +
                '<div class="ff-col">' +
                  '<span class="ff-lang-tag">중국어</span>' +
                  (it.zh
                    ? '<button type="button" class="ff-speak-btn" data-hbspeak="' + esc(it.zh) + '" data-hblang="zh-CN">' + ICONS.speaker + ' <strong lang="zh-CN">' + esc(it.zh) + '</strong> (' + esc(formatReading(it.zhReading, 'zh')) + ')</button>'
                    : '<span class="side-subtext">-</span>') +
                  '<div class="ff-meaning">' + esc(it.zhMeaning) + '</div>' +
                '</div>' +
                '<div class="ff-col">' +
                  '<span class="ff-lang-tag">일본어</span>' +
                  (it.ja
                    ? '<button type="button" class="ff-speak-btn" data-hbspeak="' + esc(it.ja) + '" data-hblang="ja">' + ICONS.speaker + ' <strong lang="ja">' + esc(it.ja) + '</strong> (<span lang="ja">' + esc(it.jaReading) + '</span>)</button>'
                    : '<span class="side-subtext">-</span>') +
                  '<div class="ff-meaning">' + esc(it.jaMeaning) + '</div>' +
                '</div>' +
              '</div>' +
              '<p class="ff-trap-note">' + esc(it.trapNote) + '</p>' +
            '</div>';
          }).join('') +
        '</div>';
    }

    view.innerHTML = html;
    wireTrainingHubTabs(view);

    const sameBtn = document.getElementById('hb-quiz-same-btn');
    if (sameBtn) {
      sameBtn.addEventListener('click', function () {
        startLesson(Engine.generateHanjaBridgeQuiz(s.activeCourse, 'cognate'));
      });
    }
    const ffBtn = document.getElementById('hb-quiz-ff-btn');
    if (ffBtn) {
      ffBtn.addEventListener('click', function () {
        startLesson(Engine.generateHanjaBridgeQuiz(s.activeCourse, 'false_friend'));
      });
    }
    view.querySelectorAll('[data-hbmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        hanjaMode = btn.dataset.hbmode;
        renderHanjaBridgeTab();
      });
    });
    view.querySelectorAll('[data-hbcat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        hanjaCategory = btn.dataset.hbcat;
        renderHanjaBridgeTab();
      });
    });
    const searchEl = document.getElementById('hanja-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        hanjaSearch = searchEl.value;
        renderHanjaBridgeTab();
        const el = document.getElementById('hanja-search-input');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      });
    }
    view.querySelectorAll('[data-hbspeak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.hbspeak, btn.dataset.hblang || course.ttsLang, false);
      });
    });
  }

  function renderDialogueTab() {
    const s = Storage.getState();
    const course = getCourse();
    const view = document.getElementById('main-view');
    const allDialogues = (window.LingoApp.DIALOGUES && window.LingoApp.DIALOGUES[s.activeCourse]) || [];
    const filtered = dialogueLevel === 'all'
      ? allDialogues
      : allDialogues.filter(function (d) { return d.sectionId === dialogueLevel; });

    let activeDlg = filtered.find(function (d) { return d.id === dialogueSelectedId[s.activeCourse]; }) || filtered[0] || null;
    if (activeDlg) dialogueSelectedId[s.activeCourse] = activeDlg.id;

    let html =
      renderTrainingHubBar() +
      '<div class="side-card" style="margin-bottom:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">' +
          '<div>' +
            '<div class="hero-eyebrow">' + esc(course.name) + ' · 실전 상황 회화 9편</div>' +
            '<h2 style="margin:4px 0 6px">실전 상황 대화 &amp; 역할극</h2>' +
            '<p class="side-subtext" style="margin:0">카페 주문, 길 묻기, 병원, 회의까지 6~8턴 대화를 한 번에 듣거나 화자 B 역할을 가리고 직접 말해 보세요.</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn-primary" id="dlg-play-all-btn">' + (dialogueAutoPlaying ? ICONS.x + ' 재생 중지' : ICONS.play + ' 전체 대화 듣기') + '</button>' +
            '<button type="button" class="btn-secondary ' + (dialogueRoleplay ? 'active' : '') + '" id="dlg-roleplay-btn" aria-pressed="' + (dialogueRoleplay ? 'true' : 'false') + '">' +
              (dialogueRoleplay ? '역할극 ON (화자 B 가림)' : '역할극 모드') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="section-filter-bar" style="margin-top:14px">' +
          '<button type="button" class="filter-pill ' + (dialogueLevel === 'all' ? 'active' : '') + '" data-dlgsec="all">전체 (' + allDialogues.length + '편)</button>' +
          course.sections.map(function (sec) {
            return '<button type="button" class="filter-pill ' + (dialogueLevel === sec.id ? 'active' : '') + '" data-dlgsec="' + esc(sec.id) + '">' + esc(sec.level) + '</button>';
          }).join('') +
        '</div>' +
      '</div>';

    if (activeDlg) {
      html += '<div class="dialogue-picker-row">';
      filtered.forEach(function (d, idx) {
        html += '<button type="button" class="dialogue-pick-pill ' + (d.id === activeDlg.id ? 'active' : '') + '" data-dlgpick="' + esc(d.id) + '">' +
          '<small>' + esc(d.level) + '</small> <span>' + (idx + 1) + '. ' + esc(d.title) + '</span>' +
        '</button>';
      });
      html += '</div>';

      html +=
        '<div class="dialogue-stage-card">' +
          '<div class="dialogue-stage-head">' +
            '<span class="q-badge" style="margin:0">' + esc(activeDlg.level) + ' · ' + esc(activeDlg.title) + '</span>' +
            '<p class="side-subtext" style="margin:6px 0 0">' + esc(activeDlg.situation) + '</p>' +
          '</div>' +
          '<div class="dialogue-lines">';

      activeDlg.lines.forEach(function (line, idx) {
        const isB = line.speaker === 'B';
        const isHiddenB = dialogueRoleplay && isB && !dialogueRevealed[activeDlg.id + '-' + idx];
        const isSpeaking = dialogueAutoPlaying && dialogueActiveIdx === idx;
        html +=
          '<div class="dialogue-line-row ' + (isB ? 'is-b' : 'is-a') + (isSpeaking ? ' speaking' : '') + '">' +
            '<div class="dialogue-speaker-tag">' + esc(line.role) + '</div>' +
            '<div class="dialogue-bubble">' +
              (isHiddenB
                ? '<button type="button" class="dialogue-reveal-btn" data-dlg-reveal="' + idx + '">직접 말해보기 (눌러서 모범 답변 확인)</button>' +
                  '<div class="dialogue-ko" style="margin-top:6px">' + esc(line.ko) + '</div>'
                : '<div class="dialogue-target" lang="' + langAttr(s.activeCourse) + '">' + esc(line.target) + '</div>' +
                  (s.settings.showReading ? '<div class="dialogue-reading">' + tgtAuto(formatReading(line.reading, s.activeCourse), s.activeCourse) + '</div>' : '') +
                  '<div class="dialogue-ko">' + esc(line.ko) + '</div>') +
            '</div>' +
            '<div class="dialogue-line-actions">' +
              '<button type="button" class="audio-btn" style="width:36px;height:36px" data-dlg-speak="' + esc(line.target) + '" aria-label="대사 듣기">' + ICONS.speaker + '</button>' +
              '<button type="button" class="audio-btn-slow" data-dlg-slow="' + esc(line.target) + '" title="천천히 듣기">0.7×</button>' +
            '</div>' +
          '</div>';
      });
      html += '</div></div>';

      // Built-in 2 comprehension questions
      html += '<div class="dialogue-quiz-card"><h3 style="margin:0 0 12px">내용 이해 체크 (2문항)</h3>';
      activeDlg.quiz.forEach(function (qz, qIdx) {
        const qKey = activeDlg.id + '-q' + qIdx;
        const pickedIdx = typeof dialogueQuizPicked[qKey] === 'number' ? dialogueQuizPicked[qKey] : null;
        html +=
          '<div class="dialogue-quiz-item">' +
            '<div class="dialogue-quiz-prompt">Q' + (qIdx + 1) + '. ' + esc(qz.prompt) + '</div>' +
            '<div class="dialogue-quiz-choices">' +
              qz.choices.map(function (c, cIdx) {
                let cls = 'dialogue-quiz-btn';
                if (pickedIdx !== null) {
                  if (cIdx === qz.correctIndex) cls += ' correct';
                  else if (cIdx === pickedIdx) cls += ' wrong';
                }
                return '<button type="button" class="' + cls + '" data-dlg-q="' + qKey + '" data-dlg-c="' + cIdx + '">' +
                  tgtAuto(c, s.activeCourse) +
                '</button>';
              }).join('') +
            '</div>' +
            (pickedIdx !== null ? '<div class="dialogue-quiz-explain">' + esc(qz.explain) + '</div>' : '') +
          '</div>';
      });
      html += '</div>';
    }

    view.innerHTML = html;
    wireTrainingHubTabs(view);

    view.querySelectorAll('[data-dlgsec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopDialoguePlayback();
        dialogueLevel = btn.dataset.dlgsec;
        dialogueSelectedId[s.activeCourse] = null;
        renderDialogueTab();
      });
    });
    view.querySelectorAll('[data-dlgpick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopDialoguePlayback();
        dialogueSelectedId[s.activeCourse] = btn.dataset.dlgpick;
        renderDialogueTab();
      });
    });
    const roleBtn = document.getElementById('dlg-roleplay-btn');
    if (roleBtn) {
      roleBtn.addEventListener('click', function () {
        dialogueRoleplay = !dialogueRoleplay;
        dialogueRevealed = {};
        renderDialogueTab();
      });
    }
    const playAllBtn = document.getElementById('dlg-play-all-btn');
    if (playAllBtn && activeDlg) {
      playAllBtn.addEventListener('click', function () {
        if (dialogueAutoPlaying) {
          stopDialoguePlayback();
          renderDialogueTab();
          return;
        }
        dialogueAutoPlaying = true;
        let cursor = 0;
        const stepPlay = function () {
          if (!dialogueAutoPlaying || !activeDlg || cursor >= activeDlg.lines.length) {
            stopDialoguePlayback();
            if (Storage.getState().activeTab === 'training' && trainingSubTab === 'dialogue') {
              renderDialogueTab();
            }
            return;
          }
          dialogueActiveIdx = cursor;
          const line = activeDlg.lines[cursor];
          Audio.speak(line.target, course.ttsLang, false);
          renderDialogueTab();
          const waitMs = Math.max(2200, line.target.length * 220);
          cursor += 1;
          dialoguePlayTimer = setTimeout(stepPlay, waitMs);
        };
        stepPlay();
      });
    }
    view.querySelectorAll('[data-dlg-reveal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!activeDlg) return;
        dialogueRevealed[activeDlg.id + '-' + btn.dataset.dlgReveal] = true;
        renderDialogueTab();
      });
    });
    view.querySelectorAll('[data-dlg-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.dlgSpeak, course.ttsLang, false);
      });
    });
    view.querySelectorAll('[data-dlg-slow]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.dlgSlow, course.ttsLang, true);
      });
    });
    view.querySelectorAll('[data-dlg-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dialogueQuizPicked[btn.dataset.dlgQ] = Number(btn.dataset.dlgC);
        Audio.playTap();
        renderDialogueTab();
      });
    });
  }

  function renderGrammarToolsTab() {
    const s = Storage.getState();
    const course = getCourse();
    const view = document.getElementById('main-view');
    const countersData = (window.LingoApp.COUNTERS && window.LingoApp.COUNTERS[s.activeCourse]) || [];
    let html = renderTrainingHubBar();

    if (s.activeCourse === 'zh') {
      html +=
        '<div class="side-card" style="margin-bottom:16px">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">' +
            '<div>' +
              '<div class="hero-eyebrow">HSK 1–3 필수 중국어 양사</div>' +
              '<h2 style="margin:4px 0 6px">중국어 핵심 양사(量词) 13종</h2>' +
              '<p class="side-subtext" style="margin:0">수량 + 양사 + 명사 어순과 함께 个·本·杯·张·只·条·件·辆 등 13종 용법을 예문 발음과 함께 익힙니다.</p>' +
            '</div>' +
            '<button type="button" class="btn-primary" id="start-counter-drill-btn">양사 집중 드릴 (10문제)</button>' +
          '</div>' +
        '</div>' +
        '<div class="counters-zh-grid">' +
          countersData.map(function (c) {
            return '<div class="counter-zh-card">' +
              '<div class="counter-zh-head">' +
                '<div class="counter-zh-glyph" lang="zh-CN">' + esc(c.counter) + '</div>' +
                '<div>' +
                  '<div class="counter-zh-reading">' + esc(formatReading(c.reading, 'zh')) + '</div>' +
                  '<div class="counter-zh-usage">' + esc(c.usage) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="counter-zh-examples">' +
                (c.examples || []).map(function (ex) {
                  return '<button type="button" class="tone-ex-btn" data-speak="' + esc(ex.target) + '">' +
                    ICONS.speaker + ' ' + tgt(ex.target, 'zh') + ' (' + esc(formatReading(ex.reading, 'zh')) + ') · ' + esc(ex.ko) +
                  '</button>';
                }).join('') +
              '</div>' +
              '<p class="counter-tip">' + esc(c.tip) + '</p>' +
            '</div>';
          }).join('') +
        '</div>';

      view.innerHTML = html;
      wireTrainingHubTabs(view);
      const drillBtn = document.getElementById('start-counter-drill-btn');
      if (drillBtn) {
        drillBtn.addEventListener('click', function () {
          startLesson(Engine.generateCounterDrill('zh'));
        });
      }
      view.querySelectorAll('[data-speak]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          Audio.speak(btn.dataset.speak, course.ttsLang, false);
        });
      });
      return;
    }

    // Japanese: Counters + 84-Verb Conjugation Matrix
    html +=
      '<div class="subtabs">' +
        '<button type="button" class="subtab-btn ' + (jaGrammarSub === 'counters' ? 'active' : '') + '" data-jgsub="counters">조수사 음변화표 (' + countersData.length + '종)</button>' +
        '<button type="button" class="subtab-btn ' + (jaGrammarSub === 'verbs' ? 'active' : '') + '" data-jgsub="verbs">동사 활용 매트릭스 (84개)</button>' +
      '</div>';

    if (jaGrammarSub === 'counters') {
      html +=
        '<div class="side-card" style="margin-bottom:16px">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">' +
            '<div>' +
              '<div class="hero-eyebrow">JLPT N5–N4 조수사 완전 정복</div>' +
              '<h2 style="margin:4px 0 6px">일본어 조수사 음변화 9종</h2>' +
              '<p class="side-subtext" style="margin:0">강조 표시된 칸은 촉음(っ)·반탁음(ぱ행)·탁음(ば행) 음변화 구간입니다. 각 숫자를 눌러 소리를 확인하세요.</p>' +
            '</div>' +
            '<button type="button" class="btn-primary" id="start-counter-drill-btn">조수사 음변화 드릴 (10문제)</button>' +
          '</div>' +
        '</div>' +
        '<div class="counters-ja-list">' +
          countersData.map(function (c) {
            return '<div class="counter-ja-card">' +
              '<div class="counter-ja-head">' +
                '<div>' +
                  '<strong style="font-size:20px" lang="ja">' + esc(c.counter) + '</strong> ' +
                  '<span class="counter-ja-read" lang="ja">' + esc(c.reading) + '</span>' +
                '</div>' +
                '<span class="counter-usage-pill">' + esc(c.usage) + '</span>' +
              '</div>' +
              '<div class="counter-ja-grid">' +
                (c.table || []).map(function (cell) {
                  return '<button type="button" class="counter-cell ' + (cell.irregular ? 'irregular' : '') + '" data-speak="' + esc(cell.reading) + '">' +
                    '<strong lang="ja">' + esc(cell.text) + '</strong>' +
                    '<span lang="ja">' + esc(cell.reading) + '</span>' +
                  '</button>';
                }).join('') +
              '</div>' +
              '<p class="counter-tip">' + esc(c.tip) + '</p>' +
            '</div>';
          }).join('') +
        '</div>';

      view.innerHTML = html;
      wireTrainingHubTabs(view);
      view.querySelectorAll('[data-jgsub]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          jaGrammarSub = btn.dataset.jgsub;
          renderGrammarToolsTab();
        });
      });
      const drillBtn = document.getElementById('start-counter-drill-btn');
      if (drillBtn) {
        drillBtn.addEventListener('click', function () {
          startLesson(Engine.generateCounterDrill('ja'));
        });
      }
      view.querySelectorAll('[data-speak]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          Audio.speak(btn.dataset.speak, course.ttsLang, false);
        });
      });
      return;
    }

    // Verbs Matrix View
    const allVerbs = window.LingoApp.JA_VERBS || [];
    const q = verbSearch.trim().toLowerCase();
    const filteredVerbs = allVerbs.filter(function (v) {
      if (verbGroupFilter === 'exception' && !v.exception) return false;
      else if (verbGroupFilter === '1' && v.group !== 1) return false;
      else if (verbGroupFilter === '2' && v.group !== 2) return false;
      else if (verbGroupFilter === '3' && v.group !== 3) return false;
      if (!q) return true;
      return v.dict.toLowerCase().indexOf(q) !== -1 ||
        v.reading.toLowerCase().indexOf(q) !== -1 ||
        v.ko.toLowerCase().indexOf(q) !== -1;
    });

    const formCols = [
      { key: 'masu', label: 'ます형' },
      { key: 'te', label: 'て형' },
      { key: 'nai', label: 'ない형' },
      { key: 'ta', label: 'た형' },
      { key: 'potential', label: '가능형' }
    ];
    const activeCols = verbFormFilter === 'all'
      ? formCols
      : formCols.filter(function (f) { return f.key === verbFormFilter; });

    html +=
      '<div class="side-card" style="margin-bottom:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">' +
          '<div>' +
            '<div class="hero-eyebrow">N5–N4 필수 동사 84개 5단 활용표</div>' +
            '<h2 style="margin:4px 0 6px">일본어 동사 활용 매트릭스</h2>' +
            '<p class="side-subtext" style="margin:0">예외 1그룹 6종(行く·帰る·入る·走る·知る·要る)까지 모든 활용형을 눌러 들으며 익히세요.</p>' +
          '</div>' +
          '<button type="button" class="btn-primary" id="start-verb-drill-btn">활용 드릴 (10문제)</button>' +
        '</div>' +
        '<div class="dict-toolbar" style="margin-top:12px">' +
          '<input id="verb-search-input" class="search-input" type="search" placeholder="동사 한자, 히라가나, 한국어 뜻 검색..." value="' + esc(verbSearch) + '">' +
          '<select id="verb-form-select" class="search-input" style="flex:0 0 auto;min-width:150px" aria-label="활용형 보기">' +
            '<option value="all" ' + (verbFormFilter === 'all' ? 'selected' : '') + '>5가지 활용 전체</option>' +
            formCols.map(function (fc) {
              return '<option value="' + fc.key + '" ' + (verbFormFilter === fc.key ? 'selected' : '') + '>' + fc.label + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        '<div class="section-filter-bar" style="margin-top:10px">' +
          '<button type="button" class="filter-pill ' + (verbGroupFilter === 'all' ? 'active' : '') + '" data-vg="all">전체 (' + allVerbs.length + ')</button>' +
          '<button type="button" class="filter-pill ' + (verbGroupFilter === '1' ? 'active' : '') + '" data-vg="1">1그룹</button>' +
          '<button type="button" class="filter-pill ' + (verbGroupFilter === '2' ? 'active' : '') + '" data-vg="2">2그룹</button>' +
          '<button type="button" class="filter-pill ' + (verbGroupFilter === '3' ? 'active' : '') + '" data-vg="3">3그룹</button>' +
          '<button type="button" class="filter-pill ' + (verbGroupFilter === 'exception' ? 'active' : '') + '" data-vg="exception">예외 1그룹 (6종)</button>' +
        '</div>' +
      '</div>' +
      '<div class="verb-matrix-wrap"><table class="verb-matrix-table"><thead><tr>' +
        '<th>사전형 / 뜻</th><th>그룹</th>' +
        activeCols.map(function (c) { return '<th>' + c.label + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
        filteredVerbs.map(function (v) {
          return '<tr>' +
            '<td><button type="button" class="verb-cell-btn" data-speak="' + esc(v.dict) + '">' +
              '<strong lang="ja">' + esc(v.dict) + '</strong>' +
              '<small>' + tgt(v.reading, 'ja') + ' · ' + esc(v.ko) + '</small>' +
            '</button></td>' +
            '<td><span class="verb-grp-badge ' + (v.exception ? 'is-exc' : '') + '">' + v.group + '그룹' + (v.exception ? ' 예외' : '') + '</span></td>' +
            activeCols.map(function (fc) {
              const fm = v.forms[fc.key];
              if (!fm) {
                const emptyTip = v.note || '가능형 없음';
                return '<td><span class="verb-cell-empty" title="' + esc(emptyTip) + '" aria-label="가능형 없음">—</span></td>';
              }
              return '<td><button type="button" class="verb-cell-btn" data-speak="' + esc(fm.text) + '">' +
                '<span lang="ja">' + esc(fm.text) + '</span>' +
                '<small lang="ja">' + esc(fm.reading) + '</small>' +
              '</button></td>';
            }).join('') +
          '</tr>';
        }).join('') +
      '</tbody></table></div>';

    view.innerHTML = html;
    wireTrainingHubTabs(view);
    view.querySelectorAll('[data-jgsub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        jaGrammarSub = btn.dataset.jgsub;
        renderGrammarToolsTab();
      });
    });
    view.querySelectorAll('[data-vg]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        verbGroupFilter = btn.dataset.vg;
        renderGrammarToolsTab();
      });
    });
    const vfSel = document.getElementById('verb-form-select');
    if (vfSel) {
      vfSel.addEventListener('change', function () {
        verbFormFilter = vfSel.value;
        renderGrammarToolsTab();
      });
    }
    const vSearchEl = document.getElementById('verb-search-input');
    if (vSearchEl) {
      vSearchEl.addEventListener('input', function () {
        verbSearch = vSearchEl.value;
        renderGrammarToolsTab();
        const el = document.getElementById('verb-search-input');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      });
    }
    const vDrillBtn = document.getElementById('start-verb-drill-btn');
    if (vDrillBtn) {
      vDrillBtn.addEventListener('click', function () {
        startLesson(Engine.generateVerbConjugationDrill(verbFormFilter, verbGroupFilter));
      });
    }
    view.querySelectorAll('[data-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Audio.speak(btn.dataset.speak, course.ttsLang, false);
      });
    });
  }

  function renderMainView() {
    if (Writing) Writing.destroy();
    if (trainingSubTab !== 'dialogue') stopDialoguePlayback();
    const tab = normalizeTab(Storage.getState().activeTab);
    if (tab === 'learn') renderLearnTab();
    else if (tab === 'training') {
      if (trainingSubTab === 'sound') renderSoundDrillTab();
      else if (trainingSubTab === 'dictation') renderDictationTab();
      else if (trainingSubTab === 'hanja') renderHanjaBridgeTab();
      else if (trainingSubTab === 'dialogue') renderDialogueTab();
      else if (trainingSubTab === 'grammar') renderGrammarToolsTab();
      else if (trainingSubTab === 'compose') renderComposeTab();
      else if (trainingSubTab === 'exam') renderExamTab();
      else renderCharactersTab();
    }
    else if (tab === 'practice') renderPracticeTab();
    else if (tab === 'dictionary') renderDictionaryTab();
    else renderProfileTab();
  }

  function closeOnboarding() {
    safeSetLocal('mangolingo_onboarded_v1', '1');
    closeAccessibleDialog(document.getElementById('onboarding-modal'));
  }

  function renderOnboardingModal() {
    const body = document.getElementById('onboarding-body');
    if (!body) return;
    const s = Storage.getState();
    const isZh = s.activeCourse === 'zh';

    let stepHtml = '';
    if (onboardingStep === 1) {
      stepHtml =
        '<h2 id="onboarding-title" style="margin:6px 0 6px">어떤 언어부터 시작할까요?</h2>' +
        '<p class="side-subtext" style="margin:0 0 16px">언제든 학습 홈에서 두 코스를 자유롭게 오갈 수 있습니다.</p>' +
        '<div class="onboarding-choice-grid">' +
          '<button type="button" class="onboarding-choice-card ' + (s.activeCourse === 'zh' ? 'active' : '') + '" data-ob-course="zh">' +
            '<span class="hero-flag">中</span>' +
            '<strong>중국어 (HSK 1–3급)</strong>' +
            '<small>성조·병음·생활 문장·작문</small>' +
          '</button>' +
          '<button type="button" class="onboarding-choice-card ' + (s.activeCourse === 'ja' ? 'active' : '') + '" data-ob-course="ja">' +
            '<span class="hero-flag">日</span>' +
            '<strong>일본어 (JLPT N5–N4)</strong>' +
            '<small>가나·조수사·동사 활용·회화</small>' +
          '</button>' +
        '</div>' +
        '<div class="onboarding-footer">' +
          '<button type="button" class="btn-secondary" id="ob-skip-btn">건너뛰기</button>' +
          '<button type="button" class="btn-primary" id="ob-next-btn">다음 단계 →</button>' +
        '</div>';
    } else if (onboardingStep === 2) {
      stepHtml =
        '<h2 id="onboarding-title" style="margin:6px 0 6px">학습 진행 방식을 골라주세요</h2>' +
        '<p class="side-subtext" style="margin:0 0 16px">기초부터 차근차근 열거나, 모든 급수를 한 번에 둘러볼 수 있어요.</p>' +
        '<div class="onboarding-choice-grid">' +
          '<button type="button" class="onboarding-choice-card ' + (!s.settings.unlockAll ? 'active' : '') + '" data-ob-unlock="false">' +
            '<strong>1단원부터 순차 학습</strong>' +
            '<small>단계를 완료하며 차근차근 정복</small>' +
          '</button>' +
          '<button type="button" class="onboarding-choice-card ' + (s.settings.unlockAll ? 'active' : '') + '" data-ob-unlock="true">' +
            '<strong>모든 레슨 바로 열기</strong>' +
            '<small>원하는 급수·단원을 자유롭게 선택</small>' +
          '</button>' +
        '</div>' +
        '<div class="onboarding-footer">' +
          '<button type="button" class="btn-secondary" id="ob-prev-btn">이전</button>' +
          '<button type="button" class="btn-primary" id="ob-next-btn">다음 단계 →</button>' +
        '</div>';
    } else {
      stepHtml =
        '<h2 id="onboarding-title" style="margin:6px 0 6px">발음 보조 표기 설정</h2>' +
        '<p class="side-subtext" style="margin:0 0 16px">초급자라면 ' + (isZh ? '병음(성조)' : '후리가나') + ' 표시를 켜 두고 학습하는 것을 추천합니다.</p>' +
        '<div class="side-card" style="margin-bottom:16px">' +
          '<div class="option-row"><span>' + (isZh ? '병음 표시 (성조 포함)' : '후리가나 표시') + '</span><button type="button" class="switch ' + (s.settings.showReading ? 'on' : '') + '" id="ob-reading-sw" aria-pressed="' + String(Boolean(s.settings.showReading)) + '"></button></div>' +
        '</div>' +
        '<div class="onboarding-footer">' +
          '<button type="button" class="btn-secondary" id="ob-prev-btn">이전</button>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn-secondary" id="ob-browse-btn">커리큘럼 보기</button>' +
            '<button type="button" class="btn-primary" id="ob-start-btn">첫 레슨 바로 시작</button>' +
          '</div>' +
        '</div>';
    }

    body.innerHTML =
      '<div class="onboarding-steps" aria-label="시작 가이드 단계">' +
        [1, 2, 3].map(function (st) {
          return '<span class="onboarding-step-pill ' + (onboardingStep === st ? 'active' : (onboardingStep > st ? 'done' : '')) + '">STEP ' + st + '</span>';
        }).join('') +
      '</div>' +
      stepHtml;

    body.querySelectorAll('[data-ob-course]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Storage.setActiveCourse(btn.dataset.obCourse);
        renderAll();
        renderOnboardingModal();
      });
    });
    body.querySelectorAll('[data-ob-unlock]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Storage.updateSettings({ unlockAll: btn.dataset.obUnlock === 'true' });
        renderAll();
        renderOnboardingModal();
      });
    });
    const readSw = document.getElementById('ob-reading-sw');
    if (readSw) {
      readSw.addEventListener('click', function () {
        const curr = Storage.getState().settings.showReading;
        Storage.updateSettings({ showReading: !curr });
        renderAll();
        renderOnboardingModal();
      });
    }
    const skipBtn = document.getElementById('ob-skip-btn');
    if (skipBtn) skipBtn.addEventListener('click', closeOnboarding);
    const prevBtn = document.getElementById('ob-prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { onboardingStep = Math.max(1, onboardingStep - 1); renderOnboardingModal(); });
    const nextBtn = document.getElementById('ob-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', function () { onboardingStep = Math.min(3, onboardingStep + 1); renderOnboardingModal(); });
    const browseBtn = document.getElementById('ob-browse-btn');
    if (browseBtn) browseBtn.addEventListener('click', closeOnboarding);
    const startBtn = document.getElementById('ob-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        closeOnboarding();
        startNextRecommendedLesson();
      });
    }
  }

  function openOnboarding() {
    onboardingStep = 1;
    renderOnboardingModal();
    openAccessibleDialog(document.getElementById('onboarding-modal'), null, closeOnboarding);
  }

  function renderAll() {
    renderHeaderAndNav();
    renderMainView();
    renderRightPanel();
    if (!onboardingChecked) {
      onboardingChecked = true;
      const s = Storage.getState();
      if (!safeGetLocal('mangolingo_onboarded_v1') && (!s.stats || s.stats.lessonsCompleted === 0) && !runner && !examRunner) {
        openOnboarding();
      }
    }
  }

  function isLessonActive() {
    return Boolean(runner && !runner.finished);
  }

  function handleKeydown(e) {
    const topDialog = dialogStack.length ? dialogStack[dialogStack.length - 1] : null;
    const topId = topDialog && topDialog.modalEl ? topDialog.modalEl.id : '';
    if (topId && topId !== 'lesson-modal' && topId !== 'exam-modal' && e.key !== 'Escape') {
      return;
    }

    if (e.key === 'Escape') {
      const confirmModal = document.getElementById('confirm-modal');
      if (confirmModal && !confirmModal.classList.contains('hidden')) return;
      const obModal = document.getElementById('onboarding-modal');
      if (obModal && !obModal.classList.contains('hidden')) {
        closeOnboarding();
        return;
      }
      const gbModal = document.getElementById('guidebook-modal');
      if (gbModal && !gbModal.classList.contains('hidden')) {
        closeGuidebook();
        return;
      }
      if (runner) {
        requestCloseLesson();
        return;
      }
      if (examRunner) {
        requestCloseExam();
        return;
      }
      return;
    }

    if (examRunner) {
      if (examRunner.finished) {
        if (e.key === 'Enter') closeExam();
        return;
      }
      const q = examRunner.exam.questions[examRunner.index];
      if (!q) return;

      if (['1', '2', '3', '4'].indexOf(e.key) !== -1 && document.activeElement.tagName !== 'INPUT') {
        const idx = Number(e.key) - 1;
        if (q.choices && q.choices[idx]) {
          examRunner.answers[examRunner.index] = idx;
          Audio.playTap();
          renderExamStep();
        }
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevExamQuestion();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextExamQuestion();
        return;
      }
      if ((e.key === 'r' || e.key === 'R') && q.speakText && document.activeElement.tagName !== 'INPUT') {
        examRunner.playCounts[examRunner.index] = (examRunner.playCounts[examRunner.index] || 0) + 1;
        Audio.speak(q.speakText, examRunner.exam.ttsLang, false);
        const hintEl = document.querySelector('#exam-body .exam-play-hint strong');
        if (hintEl) hintEl.textContent = String(examRunner.playCounts[examRunner.index]);
        return;
      }
      return;
    }

    if (runner) {
      if (runner.finished) {
        if (e.key === 'Enter') closeLesson();
        return;
      }
      const q = currentQuestion();
      if (!q) return;

      if (e.key === 'Enter') {
        if (e.isComposing || e.keyCode === 229) return;
        e.preventDefault();
        submitCurrentQuestion();
        return;
      }

      const activeTag = document.activeElement && document.activeElement.tagName;
      if ((e.key === 'r' || e.key === 'R') && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
        const sp = q.speakText || q.speakOnPrompt;
        if (sp) Audio.speak(sp, runner.course.ttsLang, false);
        return;
      }

      if (!runner.checked && ['1', '2', '3', '4'].indexOf(e.key) !== -1 && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
        const idx = Number(e.key) - 1;
        if (q.choices && q.choices[idx]) {
          runner.selectedIdx = idx;
          Audio.playTap();
          renderLessonStep();
        }
      }
      return;
    }

    // Flashcard shortcuts
    const activeTagGlobal = document.activeElement && document.activeElement.tagName;
    if (Storage.getState().activeTab === 'dictionary' && dictMode === 'flashcard' && activeTagGlobal !== 'INPUT' && activeTagGlobal !== 'TEXTAREA') {
      if (e.key === ' ') {
        e.preventDefault();
        const flipBtn = document.getElementById('flash-flip-btn');
        if (flipBtn) flipBtn.click();
      } else if (e.key === 'ArrowRight') {
        const nextBtn = document.getElementById('flash-next-btn');
        if (nextBtn) nextBtn.click();
      } else if (e.key === 'ArrowLeft') {
        const prevBtn = document.getElementById('flash-prev-btn');
        if (prevBtn) prevBtn.click();
      }
    }
  }

  function renderSyncStatus() {
    renderHeaderAndNav();
    renderRightPanel();
    const badge = document.querySelector('#main-view .sync-badge');
    if (badge && Cloud) {
      const syncStatus = Cloud.getSyncStatus();
      badge.className = 'sync-badge ' + syncStatus;
      badge.innerHTML = '<span class="sync-dot ' + esc(syncStatus) + '"></span>' + esc(getSyncStatusText(syncStatus));
    }
  }

  return {
    renderAll: renderAll,
    renderSyncStatus: renderSyncStatus,
    navigateToTab: navigateToTab,
    startLesson: startLesson,
    startNextRecommendedLesson: startNextRecommendedLesson,
    closeLesson: closeLesson,
    requestCloseLesson: requestCloseLesson,
    submitCurrentQuestion: submitCurrentQuestion,
    skipCurrentQuestion: skipCurrentQuestion,
    isLessonActive: isLessonActive,
    startMockExam: startMockExam,
    prevExamQuestion: prevExamQuestion,
    nextExamQuestion: nextExamQuestion,
    toggleExamFlag: toggleExamFlag,
    toggleExamOmr: toggleExamOmr,
    closeExam: closeExam,
    requestCloseExam: requestCloseExam,
    closeGuidebook: closeGuidebook,
    cycleDarkMode: cycleDarkMode,
    isExamActive: isExamActive,
    handleKeydown: handleKeydown,
    showToast: showToast,
    triggerGoogleSignIn: triggerGoogleSignIn,
    setCharSubTab: function (t) { charSubTab = t; }
  };
})();
