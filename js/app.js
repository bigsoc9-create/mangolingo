window.LingoApp = window.LingoApp || {};

(function () {
  function init() {
    const Storage = window.LingoApp.Storage;
    const Audio = window.LingoApp.Audio;
    const UI = window.LingoApp.UI;
    const Engine = window.LingoApp.Engine;
    const Cloud = window.LingoApp.Cloud;

    const state = Storage.load();
    Audio.init(state.settings.soundOn);

    // Navigation clicks
    document.querySelectorAll('#desktop-nav .nav-item, #mobile-nav .bottom-nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Storage.setActiveTab(btn.dataset.tab);
        UI.renderAll();
      });
    });

    // Brand home & header/ribbon CTAs
    const brandBtn = document.getElementById('brand-home-btn');
    if (brandBtn) {
      brandBtn.addEventListener('click', function () {
        Storage.setActiveTab('learn');
        UI.renderAll();
      });
    }

    const ribbonQuickBtn = document.getElementById('ribbon-quick-btn');
    if (ribbonQuickBtn) {
      ribbonQuickBtn.addEventListener('click', function () {
        const cid = Storage.getState().activeCourse;
        UI.startLesson(Engine.generateQuickReviewLesson(cid));
      });
    }

    const headerAuthBtn = document.getElementById('header-auth-btn');
    if (headerAuthBtn) {
      headerAuthBtn.addEventListener('click', function () {
        if (Cloud && Cloud.getUser()) {
          Storage.setActiveTab('profile');
          UI.renderAll();
        } else {
          UI.triggerGoogleSignIn();
        }
      });
    }

    const headerContinueBtn = document.getElementById('header-continue-btn');
    if (headerContinueBtn) {
      headerContinueBtn.addEventListener('click', function () {
        UI.startNextRecommendedLesson();
      });
    }

    // Top bar quick toggles
    document.getElementById('toggle-reading-btn').addEventListener('click', function () {
      const curr = Storage.getState().settings.showReading;
      Storage.updateSettings({ showReading: !curr });
      UI.renderAll();
    });

    document.getElementById('toggle-unlock-btn').addEventListener('click', function () {
      const curr = Storage.getState().settings.unlockAll;
      Storage.updateSettings({ unlockAll: !curr });
      UI.renderAll();
      UI.showToast(!curr ? '모든 단원(HSK 1-3 / N5-N4)이 열렸습니다.' : '순차 학습 모드로 전환했습니다.');
    });

    document.getElementById('toggle-dark-btn').addEventListener('click', function () {
      const curr = Storage.getState().settings.darkMode;
      Storage.updateSettings({ darkMode: !curr });
      UI.renderAll();
    });

    const streakPill = document.getElementById('top-streak-pill');
    if (streakPill) {
      streakPill.addEventListener('click', function () {
        UI.openStatModal('streak');
      });
    }

    const xpPill = document.getElementById('top-xp-pill');
    if (xpPill) {
      xpPill.addEventListener('click', function () {
        UI.openStatModal('xp');
      });
    }

    document.getElementById('top-hearts-pill').addEventListener('click', function () {
      const s = Storage.getState();
      if (s.settings.unlimitedHearts) {
        UI.showToast('무한 하트 모드가 켜져 있습니다.');
        return;
      }
      UI.startLesson(Engine.generateHeartRefillLesson(s.activeCourse));
    });

    // Lesson modal controls
    document.getElementById('lesson-close-btn').addEventListener('click', function () {
      if (!UI.isLessonActive() || window.confirm('진행 중인 레슨을 종료할까요?')) {
        UI.closeLesson();
      }
    });

    document.getElementById('lesson-check-btn').addEventListener('click', function () {
      UI.submitCurrentQuestion();
    });

    document.getElementById('lesson-skip-btn').addEventListener('click', function () {
      UI.skipCurrentQuestion();
    });

    // Guidebook modal close
    document.getElementById('guidebook-close-btn').addEventListener('click', function () {
      document.getElementById('guidebook-modal').classList.add('hidden');
    });
    document.getElementById('guidebook-modal').addEventListener('click', function (e) {
      if (e.target.id === 'guidebook-modal') {
        document.getElementById('guidebook-modal').classList.add('hidden');
      }
    });

    // Stat detail modal close
    const statModalCloseBtn = document.getElementById('stat-modal-close-btn');
    if (statModalCloseBtn) {
      statModalCloseBtn.addEventListener('click', function () {
        UI.closeStatModal();
      });
    }
    const statModal = document.getElementById('stat-modal');
    if (statModal) {
      statModal.addEventListener('click', function (e) {
        if (e.target.id === 'stat-modal') {
          UI.closeStatModal();
        }
      });
    }

    // Mock exam modal controls
    const examCloseBtn = document.getElementById('exam-close-btn');
    if (examCloseBtn) {
      examCloseBtn.addEventListener('click', function () {
        if (!UI.isExamActive() || window.confirm('진행 중인 모의시험을 종료할까요? (현재 답안은 저장되지 않습니다)')) {
          UI.closeExam();
        }
      });
    }
    const examOmrBtn = document.getElementById('exam-omr-toggle-btn');
    if (examOmrBtn) examOmrBtn.addEventListener('click', UI.toggleExamOmr);
    const examPrevBtn = document.getElementById('exam-prev-btn');
    if (examPrevBtn) examPrevBtn.addEventListener('click', UI.prevExamQuestion);
    const examFlagBtn = document.getElementById('exam-flag-btn');
    if (examFlagBtn) examFlagBtn.addEventListener('click', UI.toggleExamFlag);
    const examNextBtn = document.getElementById('exam-next-btn');
    if (examNextBtn) examNextBtn.addEventListener('click', UI.nextExamQuestion);

    document.addEventListener('keydown', UI.handleKeydown);

    if (Cloud) {
      Cloud.init(function (evt) {
        const busy = UI.isLessonActive() || UI.isExamActive();
        if (evt && evt.type === 'auth_in') {
          UI.showToast('Google 계정과 동기화되었습니다.');
        } else if (evt && evt.type === 'remote_sync' && !busy) {
          UI.showToast('다른 기기의 학습 기록을 불러왔습니다.');
        }
        if (!busy) {
          UI.renderAll();
        }
      });
    }

    UI.renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
