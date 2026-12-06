window.LingoApp = window.LingoApp || {};

window.LingoApp.UI = (function () {
  const Storage = window.LingoApp.Storage;
  const Engine = window.LingoApp.Engine;
  const Audio = window.LingoApp.Audio;
  const Cloud = window.LingoApp.Cloud;

  function svgIcon(paths) {
    return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }

  const ICONS = {
    sun: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'),
    moon: svgIcon('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
    speaker: svgIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'),
    heart: svgIcon('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'),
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
    google: '<svg class="ui-icon google-g-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.3-2.04 3l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.46 0-.72-.06-1.41-.19-2.08H12z"/><path fill="#34A853" d="M12 22c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.98-3.45.98-2.65 0-4.9-1.79-5.7-4.2H2.9v2.64A10 10 0 0 0 12 22z"/><path fill="#4A90E2" d="M6.3 13.76a6.03 6.03 0 0 1 0-3.52V7.6H2.9a10 10 0 0 0 0 8.8l3.4-2.64z"/><path fill="#FBBC05" d="M12 6.04c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 2.99 14.74 2 12 2A10 10 0 0 0 2.9 7.6l3.4 2.64c.8-2.41 3.05-4.2 5.7-4.2z"/></svg>'
  };

  let sectionFilter = 'all';
  let charSubTab = 'primary'; // primary | secondary | quiz
  let selectedKana = null;
  let dictSearch = '';
  let dictLevel = 'all';
  let dictUnit = 'all';
  let dictMode = 'list'; // list | flashcard
  let flashIndex = 0;
  let flashFlipped = false;

  // Active lesson state
  let runner = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(function () {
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
    const goal = s.settings.dailyGoal || 50;

    document.body.classList.toggle('dark', Boolean(s.settings.darkMode));
    const darkBtn = document.getElementById('toggle-dark-btn');
    if (darkBtn) darkBtn.innerHTML = s.settings.darkMode ? ICONS.sun : ICONS.moon;

    // Top Ribbon
    const ribbonText = document.getElementById('ribbon-goal-text');
    if (ribbonText) {
      ribbonText.textContent = '연속 학습 ' + s.stats.streak + '일 · 오늘의 목표 ' + s.stats.dailyXp + ' / ' + goal + ' XP';
    }

    // Quick toggles
    const readBtn = document.getElementById('toggle-reading-btn');
    const readLbl = document.getElementById('toggle-reading-label');
    if (readBtn && readLbl) {
      readBtn.classList.toggle('active', Boolean(s.settings.showReading));
      const labelPrefix = s.activeCourse === 'zh' ? '병음' : '후리가나';
      readLbl.textContent = labelPrefix + (s.settings.showReading ? ' ON' : ' OFF');
    }

    const unlockBtn = document.getElementById('toggle-unlock-btn');
    const unlockLbl = document.getElementById('toggle-unlock-label');
    if (unlockBtn && unlockLbl) {
      unlockBtn.classList.toggle('active', Boolean(s.settings.unlockAll));
      unlockLbl.textContent = s.settings.unlockAll ? '전체열림' : '순차학습';
    }

    // Stats
    const streakEl = document.getElementById('top-streak');
    const xpEl = document.getElementById('top-xp');
    const heartsEl = document.getElementById('top-hearts');
    if (streakEl) streakEl.textContent = s.stats.streak;
    if (xpEl) xpEl.textContent = s.stats.totalXp;
    if (heartsEl) heartsEl.textContent = s.settings.unlimitedHearts ? '∞' : s.hearts.count;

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
    document.querySelectorAll('#desktop-nav .nav-item, #mobile-nav .bottom-nav-item').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.tab === s.activeTab);
    });
  }

  function renderRightPanel() {
    const panel = document.getElementById('right-panel');
    if (!panel) return;
    const s = Storage.getState();
    const course = getCourse();
    const cStats = Storage.getCourseStats(s.activeCourse);
    const goal = s.settings.dailyGoal || 50;
    const pct = Math.min(100, Math.round((s.stats.dailyXp / goal) * 100));
    const mistakes = Storage.getMistakeItems(s.activeCourse).length;

    panel.innerHTML =
      '<div class="side-card">' +
        '<div class="side-card-title"><span>오늘의 목표</span><span>' + s.stats.dailyXp + ' / ' + goal + ' XP</span></div>' +
        '<div class="xp-bar-track"><div class="xp-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<p class="side-subtext">' + (pct >= 100 ? '오늘 목표를 달성했습니다.' : '레슨 1~2개만 더 풀면 오늘 목표 달성!') + '</p>' +
      '</div>' +

      '<div class="side-card">' +
        '<div class="side-card-title"><span>' + esc(course.name) + ' 진행도</span><span>' + cStats.doneLessons + '/' + cStats.totalLessons + '</span></div>' +
        '<p class="side-subtext" style="margin-top:0">익힌 단어: <strong>' + cStats.masteredVocab + ' / ' + cStats.totalVocab + '</strong>개</p>' +
        '<div style="display:flex;gap:8px;margin-top:12px;">' +
          '<button class="btn-blue" id="side-quick-review-btn" style="flex:1">빠른 복습</button>' +
          (mistakes > 0 ? '<button class="btn-secondary" id="side-mistake-btn">오답 ' + mistakes + '</button>' : '') +
        '</div>' +
      '</div>' +

      '<div class="side-card">' +
        '<div class="side-card-title"><span>표시 및 학습 설정</span></div>' +
        '<div class="option-row"><span>' + (s.activeCourse === 'zh' ? '병음(Pinyin) 표시' : '후리가나 표시') + '</span>' +
          '<button class="switch ' + (s.settings.showReading ? 'on' : '') + '" data-setting="showReading" aria-label="읽기 표시 전환"></button></div>' +
        (s.activeCourse === 'ja'
          ? '<div class="option-row"><span>로마자(Romaji) 표시</span><button class="switch ' + (s.settings.showRomaji ? 'on' : '') + '" data-setting="showRomaji" aria-label="로마자 표시 전환"></button></div>'
          : '') +
        '<div class="option-row"><span>효과음</span><button class="switch ' + (s.settings.soundOn ? 'on' : '') + '" data-setting="soundOn" aria-label="효과음 전환"></button></div>' +
        '<div class="option-row"><span>무한 하트 (연습 모드)</span><button class="switch ' + (s.settings.unlimitedHearts ? 'on' : '') + '" data-setting="unlimitedHearts" aria-label="무한 하트 전환"></button></div>' +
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
          return { unit: u, unitIndex: uIdx, lessonIndex: lIdx, meta: Engine.LESSON_META[lIdx] };
        }
      }
    }
    return { unit: course.units[0], unitIndex: 0, lessonIndex: 0, meta: Engine.LESSON_META[0] };
  }

  function startNextRecommendedLesson() {
    const cid = Storage.getState().activeCourse;
    const next = findNextRecommendedStep(cid);
    if (!next) return;
    startLesson(Engine.generateLesson(cid, next.unit.id, next.lessonIndex));
  }

  // ==================== LEARN TAB ====================
  function renderLearnTab() {
    const s = Storage.getState();
    const course = getCourse();
    const nextStep = findNextRecommendedStep(s.activeCourse);

    let html =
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

    html +=
          '</div>' +
        '</div>' +
        '<div class="hero-bento">' +
          '<button class="bento-tile bento-marigold" id="bento-next-btn">' +
            '<span class="bento-watermark" aria-hidden="true">' + (s.activeCourse === 'zh' ? '新' : '語') + '</span>' +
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

        html +=
          '<div class="unit-card" style="--unit-color:' + unit.color + '">' +
            '<div class="unit-card-head">' +
              '<div class="unit-head-left">' +
                '<div class="unit-icon-box">' + String(unit.number).padStart(2, '0') + '</div>' +
                '<div>' +
                  '<div class="unit-eyebrow">UNIT ' + String(unit.number).padStart(2, '0') + '</div>' +
                  '<h3>' + esc(unit.title) + '</h3>' +
                  '<p>' + esc(unit.subtitle) + '</p>' +
                '</div>' +
              '</div>' +
              '<div class="unit-head-actions">' +
                '<span class="unit-progress-pill">' + unitDone + ' / 5 완료</span>' +
                '<button class="guidebook-btn" data-guidebook="' + unit.id + '">' + ICONS.book + ' 가이드북</button>' +
              '</div>' +
            '</div>' +
            '<div class="unit-mini-bar"><div class="unit-mini-fill" style="width:' + unitPct + '%;background:' + unit.color + '"></div></div>' +
            '<div class="staircase-list">';

        Engine.LESSON_META.forEach(function (meta, lIdx) {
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
                  '<span class="stair-xp">+' + meta.xp + ' XP</span>' +
                '</div>' +
                '<div class="stair-title">' + esc(meta.title) + '</div>' +
                '<div class="stair-sub">' + esc(meta.subtitle) + '</div>' +
              '</div>' +
              '<div class="stair-action-chip">' + statusChip + '</div>' +
            '</button>';
        });

        html += '</div></div>';
      });
    });

    const view = document.getElementById('main-view');
    view.innerHTML = html;

    view.querySelectorAll('.hero-course-pill[data-hero-course]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cid = btn.dataset.heroCourse;
        if (cid !== Storage.getState().activeCourse) {
          Storage.setActiveCourse(cid);
          charSubTab = 'primary';
          sectionFilter = 'all';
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
        Storage.setActiveTab('dictionary');
        renderAll();
      });
    }

    view.querySelectorAll('.filter-pill[data-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sectionFilter = btn.dataset.sec;
        renderLearnTab();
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
          showToast('이전 단계를 완료하거나 상단의 "자유탐색"을 켜면 바로 학습할 수 있어요.');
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

    document.getElementById('guidebook-badge').textContent = course.name + ' · ' + unit.number + '단원 가이드북';
    document.getElementById('guidebook-title').textContent = 'UNIT ' + String(unit.number).padStart(2, '0') + ' · ' + unit.title;

    let html = '<p style="font-size:15px;line-height:1.6;margin-top:0">' + esc(unit.guidebook.summary) + '</p>';
    html += '<h3 style="margin:18px 0 10px">핵심 문법 포인트</h3>';

    unit.guidebook.grammarPoints.forEach(function (gp) {
      html +=
        '<div class="grammar-card">' +
          '<div class="grammar-pattern">' + esc(gp.pattern) + '</div>' +
          '<div style="font-size:13px;font-weight:700;margin:4px 0">' + esc(gp.meaning) + '</div>' +
          '<p style="font-size:13px;color:var(--text-muted);margin:6px 0 0;line-height:1.5">' + esc(gp.explanation) + '</p>';

      gp.examples.forEach(function (ex) {
        html +=
          '<div class="grammar-example">' +
            '<div>' +
              '<div style="font-weight:800;font-size:16px">' + esc(ex.target) + '</div>' +
              '<div style="font-size:12px;color:var(--indigo);font-weight:700">' + esc(ex.reading) + '</div>' +
              '<div style="font-size:13px;color:var(--text-muted)">' + esc(ex.ko) + '</div>' +
            '</div>' +
            '<button class="audio-btn" style="width:40px;height:40px;font-size:16px" data-speak="' + esc(ex.target) + '" aria-label="예문 듣기">' + ICONS.speaker + '</button>' +
          '</div>';
      });
      html += '</div>';
    });

    html += '<h3 style="margin:20px 0 10px">이 단원의 핵심 단어 (' + unit.vocab.length + '개)</h3><div class="dict-list">';
    unit.vocab.forEach(function (v) {
      html +=
        '<div class="dict-item">' +
          '<div>' +
            '<span class="dict-word">' + esc(v.text) + '</span>' +
            '<span class="dict-reading">' + esc(v.reading) + '</span>' +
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

    document.getElementById('guidebook-modal').classList.remove('hidden');
  }

  // ==================== CHARACTERS TAB ====================
  function renderCharactersTab() {
    const s = Storage.getState();
    const course = getCourse();
    const charData = window.LingoApp.CHARACTERS[s.activeCourse];
    const view = document.getElementById('main-view');

    if (s.activeCourse === 'zh') {
      let html =
        '<div class="subtabs">' +
          '<button class="subtab-btn ' + (charSubTab === 'primary' ? 'active' : '') + '" data-ctab="primary">성조 연습 (4성+경성)</button>' +
          '<button class="subtab-btn ' + (charSubTab === 'secondary' ? 'active' : '') + '" data-ctab="secondary">성모·운모표</button>' +
          '<button class="subtab-btn ' + (charSubTab === 'quiz' ? 'active' : '') + '" data-ctab="quiz">성조 구별 퀴즈</button>' +
        '</div>';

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
            html += '<button class="tone-ex-btn" data-speak="' + esc(ex.text) + '">' + ICONS.speaker + ' ' + esc(ex.text) + ' (' + esc(ex.reading) + ') · ' + esc(ex.ko) + '</button>';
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
                '<span style="font-size:13px;font-weight:700">' + esc(it.hanzi) + ' [' + esc(it.example) + ']</span>' +
              '</div>' +
              '<div style="font-size:12px;font-weight:700;margin-top:4px">' + esc(it.ko) + '</div>' +
              '<div style="font-size:11px;color:var(--text-muted);margin-top:3px">' + esc(it.hint) + '</div>' +
            '</button>';
        });
        html += '</div><h3>운모 (주요 모음 18개)</h3><div class="pinyin-grid">';
        charData.finals.forEach(function (fn) {
          html +=
            '<button class="pinyin-card" data-speak="' + esc(fn.hanzi) + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center">' +
                '<strong style="font-size:20px;color:var(--accent)">' + esc(fn.symbol) + '</strong>' +
                '<span style="font-size:13px;font-weight:700">' + esc(fn.hanzi) + ' [' + esc(fn.example) + ']</span>' +
              '</div>' +
              '<div style="font-size:12px;font-weight:700;margin-top:4px">' + esc(fn.ko) + '</div>' +
              '<div style="font-size:11px;color:var(--text-muted);margin-top:3px">' + esc(fn.hint) + '</div>' +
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
      '<div class="subtabs">' +
        '<button class="subtab-btn ' + (charSubTab === 'primary' ? 'active' : '') + '" data-ctab="primary">あ 히라가나 (46자+탁음)</button>' +
        '<button class="subtab-btn ' + (charSubTab === 'secondary' ? 'active' : '') + '" data-ctab="secondary">ア 가타카나 (46자+탁음)</button>' +
        '<button class="subtab-btn ' + (charSubTab === 'quiz' ? 'active' : '') + '" data-ctab="quiz">가나 퀴즈</button>' +
      '</div>';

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
        '<div class="kana-detail-char">' + esc(activeChar.char) + '</div>' +
        '<div style="flex:1">' +
          '<div style="font-size:18px;font-weight:800">' + esc(activeChar.romaji) + ' · [' + esc(activeChar.ko) + ']</div>' +
          '<div style="font-size:13px;color:var(--text-muted);margin-top:4px">암기 팁: ' + esc(activeChar.mnemonic) + '</div>' +
        '</div>' +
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
          '<span class="kana-char">' + esc(item.char) + '</span>' +
          '<span class="kana-romaji">' + esc(item.romaji) + ' · ' + esc(item.ko) + '</span>' +
        '</button>';
    });
    html += '</div><h3>탁음 · 반탁음</h3><div class="kana-grid">';
    table.dakuten.forEach(function (item) {
      html +=
        '<button class="kana-cell" data-kana="' + esc(item.char) + '">' +
          '<span class="kana-char">' + esc(item.char) + '</span>' +
          '<span class="kana-romaji">' + esc(item.romaji) + ' · ' + esc(item.ko) + '</span>' +
        '</button>';
    });
    html += '</div>';

    view.innerHTML = html;
    wireCharacterListeners(view, course.ttsLang, 'ja', table);
  }

  function wireCharacterListeners(view, ttsLang, courseId, kanaTable) {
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

  // ==================== PRACTICE TAB ====================
  function renderPracticeTab() {
    const s = Storage.getState();
    const course = getCourse();
    const mistakes = Storage.getMistakeItems(s.activeCourse).length;
    const view = document.getElementById('main-view');

    view.innerHTML =
      '<h2 style="margin-top:0">' + esc(course.name) + ' 맞춤 복습</h2>' +
      '<p class="side-subtext" style="margin-bottom:20px">약점을 보완하고, 듣기 감각과 하트를 빠르게 채워 보세요.</p>' +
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
          '<div class="practice-icon">' + ICONS.heart + '</div>' +
          '<h3>하트 회복 연습</h3>' +
          '<p>가벼운 복습 5문제를 완료하면 하트가 즉시 2개 회복됩니다. (현재 남은 하트: ' + (s.settings.unlimitedHearts ? '∞' : s.hearts.count) + ')</p>' +
          '<button class="btn-secondary" id="prac-heart-btn">하트 회복하러 가기</button>' +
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
    document.getElementById('prac-heart-btn').addEventListener('click', function () {
      startLesson(Engine.generateHeartRefillLesson(s.activeCourse));
    });
  }

  // ==================== DICTIONARY & FLASHCARDS TAB ====================
  function renderDictionaryTab() {
    const s = Storage.getState();
    const course = getCourse();
    const masteryMap = (s.progress[s.activeCourse] && s.progress[s.activeCourse].mastery) || {};

    let allItems = [];
    course.units.forEach(function (u) {
      u.vocab.forEach(function (v) {
        allItems.push(Object.assign({ unitId: u.id, unitNum: u.number, unitTitle: u.title, sectionId: u.sectionId }, v));
      });
    });

    const filtered = allItems.filter(function (v) {
      if (dictLevel !== 'all' && v.sectionId !== dictLevel) return false;
      if (dictUnit !== 'all' && v.unitId !== dictUnit) return false;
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
      '<div class="dict-toolbar">' +
        '<input id="dict-search-input" class="search-input" type="search" placeholder="한자, 발음, 한국어 뜻 검색..." value="' + esc(dictSearch) + '">' +
        '<select id="dict-level-select" class="search-input" style="flex:0 0 auto;min-width:140px">' +
          '<option value="all">모든 레벨</option>';

    course.sections.forEach(function (sec) {
      html += '<option value="' + sec.id + '" ' + (dictLevel === sec.id ? 'selected' : '') + '>' + esc(sec.level) + '</option>';
    });
    html += '</select><select id="dict-unit-select" class="search-input" style="flex:0 0 auto;min-width:160px"><option value="all">모든 단원</option>';
    course.units.forEach(function (u) {
      html += '<option value="' + u.id + '" ' + (dictUnit === u.id ? 'selected' : '') + '>' + u.number + '단원: ' + esc(u.title) + '</option>';
    });
    html += '</select></div>';

    if (!filtered.length) {
      html += '<div class="side-card"><p style="margin:0;text-align:center">검색 조건에 맞는 단어가 없습니다.</p></div>';
    } else if (dictMode === 'list') {
      html += '<div class="dict-list">';
      filtered.forEach(function (v) {
        const m = masteryMap[v.id];
        const badge = m && m.box >= 2 ? '숙달' : (m && m.wrong > 0 ? '복습 필요' : v.unitNum + '단원');
        html +=
          '<div class="dict-item">' +
            '<div>' +
              '<div><span class="dict-word">' + esc(v.text) + '</span>' +
              (s.settings.showReading ? '<span class="dict-reading">' + esc(v.reading) + '</span>' : '') +
              (s.settings.showRomaji && v.romaji ? '<span class="dict-reading" style="color:var(--text-muted)">[' + esc(v.romaji) + ']</span>' : '') +
              '</div>' +
              '<div class="dict-ko">' + esc(v.ko) + ' · <small>' + esc(badge) + '</small></div>' +
            '</div>' +
            '<button class="audio-btn" style="width:42px;height:42px;font-size:18px" data-speak="' + esc(v.text) + '" aria-label="발음 듣기">' + ICONS.speaker + '</button>' +
          '</div>';
      });
      html += '</div>';
    } else {
      if (flashIndex >= filtered.length) flashIndex = 0;
      const card = filtered[flashIndex];
      html +=
        '<div style="text-align:center;font-size:13px;color:var(--text-muted);font-weight:700">카드를 클릭하거나 Space 키를 눌러 뒤집기 (' + (flashIndex + 1) + ' / ' + filtered.length + ')</div>' +
        '<div class="flashcard-stage">' +
          '<div id="flashcard-inner" class="flashcard-inner ' + (flashFlipped ? 'flipped' : '') + '">' +
            '<div class="flashcard-face">' +
              '<span class="q-badge">' + card.unitNum + '단원 · ' + esc(card.pos) + '</span>' +
              '<div style="font-size:48px;font-weight:800;margin:8px 0">' + esc(card.text) + '</div>' +
              (s.settings.showReading ? '<div style="font-size:18px;color:var(--indigo);font-weight:700">' + esc(card.reading) + '</div>' : '') +
              '<button class="audio-btn" id="flash-speak-btn" style="margin-top:16px" aria-label="단어 듣기">' + ICONS.speaker + '</button>' +
            '</div>' +
            '<div class="flashcard-face flashcard-back">' +
              '<div style="font-size:26px;font-weight:800;margin-bottom:8px">' + esc(card.ko) + '</div>' +
              '<div style="font-size:16px;color:var(--indigo);font-weight:700">' + esc(card.text) + ' (' + esc(card.reading) + ')</div>' +
              (card.romaji ? '<div style="font-size:13px;color:var(--text-muted);margin-top:4px">[' + esc(card.romaji) + ']</div>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="flashcard-nav">' +
          '<button class="btn-secondary" id="flash-prev-btn">◀ 이전</button>' +
          '<button class="btn-blue" id="flash-flip-btn">뒤집기 (Space)</button>' +
          '<button class="btn-secondary" id="flash-next-btn">다음 ▶</button>' +
        '</div>';
    }

    const view = document.getElementById('main-view');
    view.innerHTML = html;

    view.querySelectorAll('.hero-course-pill[data-hero-course]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cid = btn.dataset.heroCourse;
        if (cid !== Storage.getState().activeCourse) {
          Storage.setActiveCourse(cid);
          charSubTab = 'primary';
          sectionFilter = 'all';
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
        Storage.setActiveTab('dictionary');
        renderAll();
      });
    }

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
    const lvlSel = document.getElementById('dict-level-select');
    if (lvlSel) {
      lvlSel.addEventListener('change', function () {
        dictLevel = lvlSel.value;
        flashIndex = 0;
        renderDictionaryTab();
      });
    }
    const unitSel = document.getElementById('dict-unit-select');
    if (unitSel) {
      unitSel.addEventListener('change', function () {
        dictUnit = unitSel.value;
        flashIndex = 0;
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

    let html =
      '<h2 style="margin-top:0">학습 프로필 및 설정</h2>' +
      cloudCardHtml +
      '<div class="profile-stats-grid">' +
        '<div class="profile-stat"><span>연속 학습일</span><strong style="color:var(--persimmon)">' + s.stats.streak + '일</strong></div>' +
        '<div class="profile-stat"><span>총 누적 XP</span><strong style="color:var(--indigo)">' + s.stats.totalXp + '</strong></div>' +
        '<div class="profile-stat"><span>완료한 레슨</span><strong style="color:var(--correct)">' + s.stats.lessonsCompleted + '회</strong></div>' +
        '<div class="profile-stat"><span>익힌 어휘</span><strong>' + (zhStats.masteredVocab + jaStats.masteredVocab) + '개</strong></div>' +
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

    html +=
      '<div class="profile-section-card">' +
        '<h3 style="margin:0 0 12px">학습 환경 설정</h3>' +
        '<div class="option-row"><span>병음 / 후리가나 표시</span><button class="switch ' + (s.settings.showReading ? 'on' : '') + '" data-pset="showReading"></button></div>' +
        '<div class="option-row"><span>일본어 로마자(Romaji) 표시</span><button class="switch ' + (s.settings.showRomaji ? 'on' : '') + '" data-pset="showRomaji"></button></div>' +
        '<div class="option-row"><span>효과음 (정답/오답 멜로디)</span><button class="switch ' + (s.settings.soundOn ? 'on' : '') + '" data-pset="soundOn"></button></div>' +
        '<div class="option-row"><span>다크 모드</span><button class="switch ' + (s.settings.darkMode ? 'on' : '') + '" data-pset="darkMode"></button></div>' +
        '<div class="option-row"><span>무한 하트 (하트 소모 안 함)</span><button class="switch ' + (s.settings.unlimitedHearts ? 'on' : '') + '" data-pset="unlimitedHearts"></button></div>' +
        '<div class="option-row"><span>모든 단원 잠금 해제 (자유 탐색)</span><button class="switch ' + (s.settings.unlockAll ? 'on' : '') + '" data-pset="unlockAll"></button></div>' +
        '<div class="option-row"><span>일일 XP 목표</span>' +
          '<div style="display:flex;gap:6px">' +
            [30, 50, 100].map(function (g) {
              return '<button class="filter-pill ' + (s.settings.dailyGoal === g ? 'active' : '') + '" data-goal="' + g + '">' + g + ' XP</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="profile-section-card">' +
        '<h3 style="margin:0 0 12px">데이터 백업 및 초기화</h3>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
          '<button class="btn-secondary" id="export-json-btn">백업 파일 내보내기 (JSON)</button>' +
          '<label class="btn-secondary" style="display:inline-flex;align-items:center;cursor:pointer">백업 불러오기<input type="file" id="import-json-input" accept="application/json" style="display:none"></label>' +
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

    view.querySelectorAll('[data-goal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Storage.updateSettings({ dailyGoal: Number(btn.dataset.goal) });
        renderAll();
      });
    });

    document.getElementById('export-json-btn').addEventListener('click', function () {
      const blob = new Blob([Storage.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'mangolingo-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('백업 JSON 파일을 저장했습니다.');
    });

    document.getElementById('import-json-input').addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          Storage.importJSON(String(reader.result));
          renderAll();
          showToast('백업 데이터를 성공적으로 불러왔습니다!');
        } catch (err) {
          showToast('올바른 백업 JSON 파일이 아닙니다.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('reset-data-btn').addEventListener('click', function () {
      if (window.confirm('정말 모든 학습 진도와 XP를 초기화할까요?')) {
        Storage.resetAll();
        renderAll();
        showToast('학습 기록이 초기화되었습니다.');
      }
    });
  }

  // ==================== LESSON RUNNER ====================
  function startLesson(lesson) {
    const s = Storage.getState();
    if (lesson.mode !== 'heart_refill' && !s.settings.unlimitedHearts && s.hearts.count <= 0) {
      if (window.confirm('남은 하트가 없습니다! 하트 회복 연습을 바로 시작할까요?')) {
        startLesson(Engine.generateHeartRefillLesson(s.activeCourse));
      }
      return;
    }

    runner = {
      lesson: lesson,
      course: window.LingoApp.COURSES[lesson.courseId],
      queue: lesson.questions.slice(),
      retryQueue: [],
      inRetryPhase: false,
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

    document.getElementById('lesson-modal').classList.remove('hidden');
    document.getElementById('confetti-layer').innerHTML = '';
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

    // Header
    const totalSteps = runner.totalInitial + runner.retryQueue.length;
    const pct = runner.finished ? 100 : Math.min(98, Math.round((runner.answeredCount / Math.max(1, totalSteps)) * 100));
    document.getElementById('lesson-progress-fill').style.width = pct + '%';

    const counterEl = document.getElementById('lesson-step-counter');
    if (counterEl) {
      counterEl.textContent = runner.finished
        ? totalSteps + ' / ' + totalSteps
        : Math.min(runner.answeredCount + 1, totalSteps) + ' / ' + totalSteps;
    }

    const comboEl = document.getElementById('lesson-combo-badge');
    if (runner.combo >= 2 && !runner.finished) {
      comboEl.textContent = runner.combo + '연속';
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }

    document.getElementById('lesson-hearts-display').innerHTML = ICONS.heart + ' <span>' + (s.settings.unlimitedHearts ? '∞' : s.hearts.count) + '</span>';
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
    let html = '<span class="q-badge">' + esc(q.badge) + '</span><h2 class="q-prompt">' + esc(q.prompt) + '</h2>';

    if (q.type === 'vocab_intro') {
      if (q.subPrompt) html += '<div class="intro-subprompt">' + esc(q.subPrompt) + ' · 각 카드를 눌러 발음을 들어보세요</div>';
      html += '<div class="intro-vocab-list">';
      q.items.forEach(function (it) {
        html +=
          '<div class="intro-vocab-card" data-intro-speak="' + esc(it.text) + '" role="button" tabindex="0">' +
            '<div class="intro-vocab-main">' +
              '<div class="intro-vocab-text">' + esc(it.text) + '</div>' +
              '<div class="intro-vocab-reading">' + esc(it.reading) + (it.romaji ? ' · [' + esc(it.romaji) + ']' : '') + '</div>' +
              '<div class="intro-vocab-ko">' + esc(it.ko) + (it.pos ? ' <span class="intro-pos-tag">' + esc(it.pos) + '</span>' : '') + '</div>' +
              (it.note ? '<div class="intro-vocab-note">참고 · ' + esc(it.note) + '</div>' : '') +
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
                '<div class="intro-sentence-target">' + esc(sItem.target) + '</div>' +
                '<div class="intro-vocab-reading">' + esc(sItem.reading) + '</div>' +
                '<div class="intro-vocab-ko" style="margin-top:6px">' + esc(sItem.ko) + '</div>' +
              '</div>' +
              '<button class="audio-btn" data-intro-speak="' + esc(sItem.target) + '" aria-label="문장 듣기">' + ICONS.speaker + '</button>' +
            '</div>' +
            (sItem.tokenItems && sItem.tokenItems.length
              ? '<div class="intro-tokens-row">' + sItem.tokenItems.map(function (tk) {
                  return '<button class="intro-token-chip" data-intro-speak="' + esc(tk.text) + '">' +
                    '<span>' + esc(tk.text) + '</span>' +
                    (showReading && tk.reading ? '<small>' + esc(tk.reading) + '</small>' : '') +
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
                  '<div style="font-weight:800;font-size:17px">' + esc(ex.target) + '</div>' +
                  '<div style="font-size:13px;color:var(--indigo);font-weight:700">' + esc(ex.reading) + '</div>' +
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
      html += '<div><div class="prompt-main-text">' + esc(q.promptMain) + '</div>';
      if (showReading && q.promptReading) html += '<div class="prompt-reading">' + esc(q.promptReading) + '</div>';
      if (q.promptSub) html += '<div class="prompt-sub">' + esc(q.promptSub) + '</div>';
      html += '</div></div>';
      html += renderChoicesHtml(q, showReading);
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
      html += renderChoicesHtml(q, showReading);
    } else if (q.type === 'word_bank') {
      html += '<div class="prompt-card">';
      if (q.speakOnPrompt) {
        html += '<button class="audio-btn" id="q-speak-btn" aria-label="문장 듣기">' + ICONS.speaker + '</button>';
      }
      html += '<div><div class="prompt-main-text" style="font-size:22px">' + esc(q.promptMain) + '</div>';
      if (showReading && q.promptReading) html += '<div class="prompt-reading">' + esc(q.promptReading) + '</div>';
      html += '</div></div>';

      html += '<div class="answer-zone" id="answer-zone">';
      if (!runner.selectedTiles.length) {
        html += '<span class="answer-zone-placeholder">아래 단어 조각을 순서대로 눌러 문장을 완성하세요</span>';
      } else {
        runner.selectedTiles.forEach(function (tileId) {
          const t = q.bank.find(function (x) { return x.tileId === tileId; });
          if (!t) return;
          html += '<button class="word-tile" data-remove-tile="' + t.tileId + '">' + esc(t.text) +
            (showReading && t.reading ? '<small>' + esc(t.reading) + '</small>' : '') + '</button>';
        });
      }
      html += '</div><div class="tile-bank">';
      q.bank.forEach(function (t) {
        const isUsed = runner.selectedTiles.indexOf(t.tileId) !== -1;
        html += '<button class="word-tile ' + (isUsed ? 'used' : '') + '" data-add-tile="' + t.tileId + '" ' + (isUsed || runner.checked ? 'disabled' : '') + '>' +
          esc(t.text) + (showReading && t.reading ? '<small>' + esc(t.reading) + '</small>' : '') + '</button>';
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
            '<span>' + esc(lItem.text) + '</span>' +
            (showReading && lItem.reading ? '<small style="color:var(--text-muted);font-weight:600">' + esc(lItem.reading) + '</small>' : '') +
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
          esc(q.before) + '<span class="blank-slot">' + esc(chosenLabel) + '</span>' + esc(q.after) +
          '<div style="font-size:14px;color:var(--text-muted);margin-top:10px;font-weight:600">뜻: ' + esc(q.koHint) +
          (q.hint ? ' · 힌트: ' + esc(q.hint) : '') + '</div>' +
        '</div>';
      html += renderChoicesHtml(q, showReading);
    } else if (q.type === 'type_reading') {
      html +=
        '<div class="prompt-card">' +
          '<button class="audio-btn" id="q-speak-btn" aria-label="발음 듣기">' + ICONS.speaker + '</button>' +
          '<div>' +
            '<div class="prompt-main-text">' + esc(q.promptMain) + '</div>' +
            '<div class="prompt-sub">뜻: ' + esc(q.promptSub) + '</div>' +
          '</div>' +
        '</div>' +
        '<input id="typing-answer-input" class="typing-input" type="text" autocomplete="off" placeholder="' + esc(q.placeholder) + '" value="' + esc(runner.typingValue) + '" ' + (runner.checked ? 'disabled' : '') + '>';
    }

    body.innerHTML = html;
    wireQuestionEvents(q);

    // Auto-speak on fresh listening/prompt/intro questions
    if (!runner.checked && !runner._spokenKey) {
      const speakTarget = q.speakText || q.speakOnPrompt;
      if (speakTarget && (q.isIntro || q.type === 'listen_select' || q.type === 'vocab_choice' || q.type === 'type_reading')) {
        Audio.speak(speakTarget, runner.course.ttsLang, false);
        runner._spokenKey = runner.index + '-' + runner.inRetryPhase;
      }
    }
  }

  function renderChoicesHtml(q, showReading) {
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
            '<div class="choice-label">' + esc(c.label) + '</div>' +
            (showReading && c.reading ? '<div class="choice-reading">' + esc(c.reading) + '</div>' : '') +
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
          if (!runner.inRetryPhase) runner.firstTryCorrect += 1;
          runner.combo += 1;
          runner.maxCombo = Math.max(runner.maxCombo, runner.combo);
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
    if (q.type === 'vocab_choice' || q.type === 'listen_select' || q.type === 'fill_blank') {
      return runner.selectedIdx !== null;
    }
    if (q.type === 'word_bank') {
      return runner.selectedTiles.length > 0;
    }
    if (q.type === 'type_reading') {
      return runner.typingValue.trim().length > 0;
    }
    if (q.type === 'match_pairs') {
      return Object.keys(runner.matchedPairIds).length === q.pairs.length;
    }
    return false;
  }

  function submitCurrentQuestion() {
    if (!runner || runner.finished) return;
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

    if (q.type === 'vocab_choice' || q.type === 'listen_select' || q.type === 'fill_blank') {
      isCorrect = runner.selectedIdx === q.correctIndex;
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

    if (q.itemId) {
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
        runner.retryQueue.push(q);
      }
      if (runner.lesson.mode !== 'heart_refill') {
        const leftHearts = Storage.consumeHeart();
        if (!Storage.getState().settings.unlimitedHearts && leftHearts <= 0) {
          showToast('하트가 모두 소진되었어요! 복습으로 하트를 채울 수 있습니다.');
        }
      }
    }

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
    if (q.type !== 'match_pairs') runner.retryQueue.push(q);
    Audio.playWrong();
    renderLessonStep();
  }

  function advanceQuestion() {
    runner._spokenKey = null;
    runner.index += 1;
    resetQuestionState();

    if (runner.index >= runner.queue.length) {
      if (runner.retryQueue.length > 0) {
        runner.queue = runner.retryQueue.slice();
        runner.retryQueue = [];
        runner.inRetryPhase = true;
        runner.index = 0;
      } else {
        finishLesson();
        return;
      }
    }
    renderLessonStep();
  }

  function finishLesson() {
    runner.finished = true;
    const accuracy = Math.round((runner.firstTryCorrect / Math.max(1, runner.gradedTotal)) * 100);
    const bonusXp = runner.maxCombo >= 4 ? 5 : 0;
    const earnedXp = runner.lesson.xpReward + bonusXp;

    Storage.recordLessonResult(
      runner.lesson.courseId,
      runner.lesson.id,
      earnedXp,
      accuracy,
      runner.lesson.isChallenge
    );

    if (runner.lesson.mode === 'heart_refill') {
      Storage.refillHearts(2);
    }

    runner.summary = { xp: earnedXp, accuracy: accuracy, maxCombo: runner.maxCombo };
    if (runner.lesson.isChallenge && accuracy >= 80) Audio.playLevelUp();
    else Audio.playComplete();

    spawnConfetti();
    renderLessonStep();
    renderAll();
  }

  function renderLessonSummary(body) {
    const sum = runner.summary;
    const isHeartMode = runner.lesson.mode === 'heart_refill';
    body.innerHTML =
      '<div class="summary-box">' +
        '<div class="summary-trophy">' + (runner.lesson.isChallenge ? ICONS.award : ICONS.check) + '</div>' +
        '<h1 style="margin:0 0 6px">' + (isHeartMode ? '하트 +2 회복 완료' : '레슨 완료') + '</h1>' +
        '<p class="side-subtext">' + esc(runner.lesson.title) + '</p>' +
        '<div class="summary-stats">' +
          '<div class="summary-stat-card"><strong>+' + sum.xp + '</strong><span>획득 XP</span></div>' +
          '<div class="summary-stat-card"><strong style="color:var(--correct)">' + sum.accuracy + '%</strong><span>정확도</span></div>' +
          '<div class="summary-stat-card"><strong style="color:var(--persimmon)">' + sum.maxCombo + '</strong><span>최고 콤보</span></div>' +
        '</div>' +
        '<button class="btn-primary" id="summary-done-btn" style="min-width:220px">계속하기</button>' +
      '</div>';

    document.getElementById('summary-done-btn').addEventListener('click', closeLesson);
  }

  function closeLesson() {
    runner = null;
    document.getElementById('lesson-modal').classList.add('hidden');
    document.getElementById('confetti-layer').innerHTML = '';
    renderAll();
  }

  function spawnConfetti() {
    const layer = document.getElementById('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#F2541B', '#FFE27A', '#45C88B', '#6E2C36', '#FF8F5E'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.4) + 's';
      layer.appendChild(piece);
    }
  }

  function renderMainView() {
    const tab = Storage.getState().activeTab;
    if (tab === 'learn') renderLearnTab();
    else if (tab === 'characters') renderCharactersTab();
    else if (tab === 'practice') renderPracticeTab();
    else if (tab === 'dictionary') renderDictionaryTab();
    else renderProfileTab();
  }

  function renderAll() {
    renderHeaderAndNav();
    renderMainView();
    renderRightPanel();
  }

  function isLessonActive() {
    return Boolean(runner && !runner.finished);
  }

  function handleKeydown(e) {
    if (e.key === 'Escape') {
      const gbModal = document.getElementById('guidebook-modal');
      if (gbModal && !gbModal.classList.contains('hidden')) {
        gbModal.classList.add('hidden');
        return;
      }
      if (runner) {
        if (runner.finished || window.confirm('레슨을 종료하고 나갈까요?')) {
          closeLesson();
        }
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
        e.preventDefault();
        submitCurrentQuestion();
        return;
      }

      if ((e.key === 'r' || e.key === 'R') && document.activeElement.tagName !== 'INPUT') {
        const sp = q.speakText || q.speakOnPrompt;
        if (sp) Audio.speak(sp, runner.course.ttsLang, false);
        return;
      }

      if (!runner.checked && ['1', '2', '3', '4'].indexOf(e.key) !== -1 && document.activeElement.tagName !== 'INPUT') {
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
    if (Storage.getState().activeTab === 'dictionary' && dictMode === 'flashcard' && document.activeElement.tagName !== 'INPUT') {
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

  return {
    renderAll: renderAll,
    startLesson: startLesson,
    startNextRecommendedLesson: startNextRecommendedLesson,
    closeLesson: closeLesson,
    submitCurrentQuestion: submitCurrentQuestion,
    skipCurrentQuestion: skipCurrentQuestion,
    isLessonActive: isLessonActive,
    handleKeydown: handleKeydown,
    showToast: showToast,
    triggerGoogleSignIn: triggerGoogleSignIn,
    setCharSubTab: function (t) { charSubTab = t; }
  };
})();
