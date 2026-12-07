window.LingoApp = window.LingoApp || {};

window.LingoApp.Storage = (function () {
  const STORAGE_KEY = 'lingo_cjk_state_v1';
  const HEART_REGEN_MS = 15 * 60 * 1000;
  let memoryFallback = null;
  let onSaveListener = null;

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function defaultState() {
    return {
      updatedAt: 0,
      activeCourse: 'zh',
      activeTab: 'learn',
      settings: {
        showReading: true,
        showPlainPinyin: false,
        showRomaji: false,
        soundOn: true,
        darkMode: 'system',
        unlimitedHearts: false,
        unlockAll: false,
        dailyGoal: 50,
        resetAt: 0
      },
      stats: {
        totalXp: 0,
        streak: 0,
        lastStudyDate: null,
        dailyXp: 0,
        dailyDate: todayStr(),
        lessonsCompleted: 0,
        history: {}
      },
      hearts: {
        count: 5,
        max: 5,
        lastLossAt: null
      },
      progress: {
        zh: { completedLessons: {}, mastery: {}, writtenChars: {}, composedSentences: {} },
        ja: { completedLessons: {}, mastery: {}, writtenChars: {}, composedSentences: {} }
      },
      examHistory: {}
    };
  }

  function mergeDeep(base, saved) {
    const out = JSON.parse(JSON.stringify(base));
    if (!saved || typeof saved !== 'object') return out;
    if (typeof saved.updatedAt === 'number' && !isNaN(saved.updatedAt)) {
      out.updatedAt = saved.updatedAt;
    }
    if (saved.activeCourse === 'zh' || saved.activeCourse === 'ja') out.activeCourse = saved.activeCourse;
    if (saved.activeTab) out.activeTab = saved.activeTab;
    if (saved.settings && typeof saved.settings === 'object') {
      Object.assign(out.settings, saved.settings);
    }
    if (out.settings.darkMode === true) out.settings.darkMode = 'dark';
    else if (out.settings.darkMode === false) out.settings.darkMode = 'light';
    else if (out.settings.darkMode !== 'system' && out.settings.darkMode !== 'light' && out.settings.darkMode !== 'dark') {
      out.settings.darkMode = 'system';
    }
    if (saved.stats && typeof saved.stats === 'object') {
      Object.assign(out.stats, saved.stats);
      if (!out.stats.history || typeof out.stats.history !== 'object') out.stats.history = {};
    }
    if (saved.hearts && typeof saved.hearts === 'object') {
      Object.assign(out.hearts, saved.hearts);
    }
    if (saved.progress && typeof saved.progress === 'object') {
      ['zh', 'ja'].forEach(function (cid) {
        if (saved.progress[cid]) {
          out.progress[cid].completedLessons = saved.progress[cid].completedLessons || {};
          out.progress[cid].mastery = saved.progress[cid].mastery || {};
          out.progress[cid].writtenChars = saved.progress[cid].writtenChars || {};
          out.progress[cid].composedSentences = saved.progress[cid].composedSentences || {};
        }
      });
    }
    if (saved.examHistory && typeof saved.examHistory === 'object') {
      Object.keys(saved.examHistory).forEach(function (eid) {
        if (saved.examHistory[eid] && typeof saved.examHistory[eid] === 'object') {
          out.examHistory[eid] = JSON.parse(JSON.stringify(saved.examHistory[eid]));
        }
      });
    }
    return out;
  }

  let state = null;

  function readRaw() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(STORAGE_KEY);
      }
    } catch (e) {}
    return memoryFallback;
  }

  function writeRaw(str) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, str);
        return;
      }
    } catch (e) {}
    memoryFallback = str;
  }

  function syncDailyRollover() {
    const today = todayStr();
    if (state.stats.dailyDate !== today) {
      state.stats.dailyDate = today;
      state.stats.dailyXp = state.stats.history[today] || 0;
    }
    // Reset streak if missed more than 1 day
    if (state.stats.lastStudyDate) {
      const last = state.stats.lastStudyDate;
      if (last !== today && last !== yesterdayStr()) {
        state.stats.streak = 0;
      }
    }
  }

  function syncHeartsRegen() {
    // Retired: hearts restriction removed from active UI
  }

  function load() {
    const raw = readRaw();
    let parsed = null;
    if (raw) {
      try {
        parsed = JSON.parse(raw);
      } catch (e) {
        parsed = null;
      }
    }
    state = mergeDeep(defaultState(), parsed);
    syncDailyRollover();
    return state;
  }

  function save(opts) {
    if (!state) return;
    if (!opts || !opts.preserveTimestamp) {
      state.updatedAt = Date.now();
    }
    writeRaw(JSON.stringify(state));
    if (onSaveListener && !(opts && opts.silent)) {
      try {
        onSaveListener(state, opts || {});
      } catch (e) {}
    }
  }

  function setOnSave(fn) {
    onSaveListener = typeof fn === 'function' ? fn : null;
  }

  function replaceState(nextObj, opts) {
    state = mergeDeep(defaultState(), nextObj);
    syncDailyRollover();
    save({ silent: Boolean(opts && opts.silent), preserveTimestamp: true });
    return state;
  }

  function clearAuxiliaryBrowserKeys() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem('mangolingo_onboarded_v1');
        window.localStorage.removeItem('mangolingo_sync_nudge_until');
      }
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.removeItem('mangolingo_active_lesson_v1');
      }
    } catch (e) {}
  }

  function clearLocalForSignOut() {
    clearAuxiliaryBrowserKeys();
    state = defaultState();
    state.updatedAt = 0;
    writeRaw(JSON.stringify(state));
    return state;
  }

  function hasMeaningfulProgress(s) {
    const target = s || getState();
    if (!target) return false;
    if (target.stats && (target.stats.totalXp || 0) > 0) return true;
    if (target.examHistory && Object.keys(target.examHistory).length > 0) return true;
    const prog = target.progress || {};
    return ['zh', 'ja'].some(function (cid) {
      const p = prog[cid];
      if (!p) return false;
      return Object.keys(p.completedLessons || {}).length > 0 ||
        Object.keys(p.mastery || {}).length > 0 ||
        Object.keys(p.writtenChars || {}).length > 0 ||
        Object.keys(p.composedSentences || {}).length > 0;
    });
  }

  function getState() {
    if (!state) load();
    syncDailyRollover();
    return state;
  }

  function setActiveCourse(courseId) {
    const s = getState();
    if (courseId === 'zh' || courseId === 'ja') {
      s.activeCourse = courseId;
      save();
    }
  }

  function setActiveTab(tab) {
    const s = getState();
    s.activeTab = tab;
    save({ silent: true, preserveTimestamp: true });
  }

  function updateSettings(partial) {
    const s = getState();
    Object.assign(s.settings, partial);
    save();
    return s.settings;
  }

  function makeLessonKey(unitId, lessonIndex) {
    return unitId + '-l' + lessonIndex;
  }

  function isLessonCompleted(courseId, unitId, lessonIndex) {
    const s = getState();
    const key = makeLessonKey(unitId, lessonIndex);
    return Boolean(s.progress[courseId] && s.progress[courseId].completedLessons[key]);
  }

  function isLessonUnlocked(courseId, unitIndex, lessonIndex) {
    const s = getState();
    if (s.settings.unlockAll) return true;
    const course = window.LingoApp.COURSES && window.LingoApp.COURSES[courseId];
    if (!course) return lessonIndex === 0 && unitIndex === 0;
    const unit = course.units[unitIndex];
    if (!unit) return false;

    const prevUnit = unitIndex > 0 ? course.units[unitIndex - 1] : null;

    // Allow jumping to Lesson 1 of each Section entry or each section's first Vocab Expansion track
    if (lessonIndex === 0 && (!prevUnit || prevUnit.sectionId !== unit.sectionId)) {
      return true;
    }
    if (lessonIndex === 0 && unit.isVocabUnit && (!prevUnit || !prevUnit.isVocabUnit || prevUnit.sectionId !== unit.sectionId)) {
      return true;
    }

    if (lessonIndex === 0) {
      if (!prevUnit) return true;
      // Unlock next unit if previous unit has at least 4 lessons completed (or final lesson completed)
      const completedInPrev = [0, 1, 2, 3, 4].filter(function (li) {
        return isLessonCompleted(courseId, prevUnit.id, li);
      }).length;
      return completedInPrev >= 4 || isLessonCompleted(courseId, prevUnit.id, 4);
    }

    return isLessonCompleted(courseId, unit.id, lessonIndex - 1);
  }

  function recordAnswer(courseId, itemId, isCorrect) {
    if (!itemId) return;
    const s = getState();
    const masteryMap = s.progress[courseId].mastery;
    const prev = masteryMap[itemId] || { seen: 0, correct: 0, wrong: 0, lastWrongAt: null, box: 0 };
    prev.seen += 1;
    if (isCorrect) {
      prev.correct += 1;
      prev.box = Math.min(4, prev.box + 1);
    } else {
      prev.wrong += 1;
      prev.lastWrongAt = Date.now();
      prev.box = 0;
    }
    masteryMap[itemId] = prev;
    save();
  }

  function recordLessonResult(courseId, lessonKey, xpEarned, accuracy, isChallenge) {
    const s = getState();
    syncDailyRollover();
    const today = todayStr();
    const yesterday = yesterdayStr();

    s.stats.totalXp += xpEarned;
    s.stats.dailyXp += xpEarned;
    s.stats.lessonsCompleted += 1;
    s.stats.history[today] = (s.stats.history[today] || 0) + xpEarned;

    if (s.stats.lastStudyDate === today) {
      if (s.stats.streak === 0) s.stats.streak = 1;
    } else if (s.stats.lastStudyDate === yesterday) {
      s.stats.streak += 1;
    } else {
      s.stats.streak = 1;
    }
    s.stats.lastStudyDate = today;

    if (lessonKey && s.progress[courseId]) {
      const prev = s.progress[courseId].completedLessons[lessonKey] || {
        count: 0,
        bestAccuracy: 0,
        legendary: false,
        updatedAt: 0
      };
      prev.count += 1;
      prev.bestAccuracy = Math.max(prev.bestAccuracy, accuracy || 0);
      if (isChallenge && accuracy >= 80) {
        prev.legendary = true;
      }
      prev.updatedAt = Date.now();
      s.progress[courseId].completedLessons[lessonKey] = prev;
    }

    save();
    return s;
  }

  function recordExamResult(courseId, examId, gradedResult) {
    const s = getState();
    syncDailyRollover();
    const today = todayStr();
    const yesterday = yesterdayStr();
    const xpEarned = gradedResult && typeof gradedResult.xpEarned === 'number' ? gradedResult.xpEarned : 15;

    s.stats.totalXp += xpEarned;
    s.stats.dailyXp += xpEarned;
    s.stats.history[today] = (s.stats.history[today] || 0) + xpEarned;

    if (s.stats.lastStudyDate === today) {
      if (s.stats.streak === 0) s.stats.streak = 1;
    } else if (s.stats.lastStudyDate === yesterday) {
      s.stats.streak += 1;
    } else {
      s.stats.streak = 1;
    }
    s.stats.lastStudyDate = today;

    if (!s.examHistory || typeof s.examHistory !== 'object') s.examHistory = {};
    const prev = s.examHistory[examId] || {
      examId: examId,
      courseId: courseId,
      attempts: 0,
      bestScore: 0,
      lastScore: 0,
      passed: false,
      lastTakenAt: 0,
      elapsedSeconds: 0,
      bestBreakdown: null
    };

    const score = gradedResult ? gradedResult.score : 0;
    const isNewBest = prev.attempts === 0 || score >= prev.bestScore;
    const compactBreakdown = (gradedResult && gradedResult.breakdown)
      ? gradedResult.breakdown.map(function (b) {
          return { key: b.key, label: b.label, correct: b.correct, total: b.total, pct: b.pct };
        })
      : prev.bestBreakdown;

    s.examHistory[examId] = {
      examId: examId,
      courseId: courseId,
      attempts: (prev.attempts || 0) + 1,
      bestScore: Math.max(prev.bestScore || 0, score),
      lastScore: score,
      passed: Boolean(prev.passed || (gradedResult && gradedResult.passed)),
      lastTakenAt: Date.now(),
      elapsedSeconds: gradedResult ? gradedResult.elapsedSeconds : (prev.elapsedSeconds || 0),
      bestBreakdown: isNewBest ? compactBreakdown : prev.bestBreakdown
    };

    if (gradedResult && Array.isArray(gradedResult.wrongItemIds) && s.progress[courseId]) {
      const masteryMap = s.progress[courseId].mastery;
      gradedResult.wrongItemIds.forEach(function (itemId) {
        if (!itemId) return;
        const entry = masteryMap[itemId] || { seen: 0, correct: 0, wrong: 0, lastWrongAt: null, box: 0 };
        entry.seen += 1;
        entry.wrong += 1;
        entry.lastWrongAt = Date.now();
        entry.box = 0;
        masteryMap[itemId] = entry;
      });
    }

    save();
    return s;
  }

  function getExamHistory(courseId) {
    const s = getState();
    const map = s.examHistory || {};
    if (!courseId) return map;
    const out = {};
    Object.keys(map).forEach(function (eid) {
      if (map[eid] && map[eid].courseId === courseId) {
        out[eid] = map[eid];
      }
    });
    return out;
  }

  function recordWritingPractice(courseId, ch, score) {
    if (!ch || !courseId) return null;
    const s = getState();
    syncDailyRollover();
    if (!s.progress[courseId]) {
      s.progress[courseId] = { completedLessons: {}, mastery: {}, writtenChars: {}, composedSentences: {} };
    }
    if (!s.progress[courseId].writtenChars || typeof s.progress[courseId].writtenChars !== 'object') {
      s.progress[courseId].writtenChars = {};
    }
    const map = s.progress[courseId].writtenChars;
    const prev = map[ch] || { count: 0, bestScore: 0, lastAt: 0 };
    const cleanScore = Math.max(0, Math.min(100, Math.round(score || 0)));
    const entry = {
      count: (prev.count || 0) + 1,
      bestScore: Math.max(prev.bestScore || 0, cleanScore),
      lastAt: Date.now()
    };
    map[ch] = entry;

    if (cleanScore >= 65) {
      const today = todayStr();
      const yesterday = yesterdayStr();
      const xp = 5;
      s.stats.totalXp += xp;
      s.stats.dailyXp += xp;
      s.stats.history[today] = (s.stats.history[today] || 0) + xp;
      if (s.stats.lastStudyDate === today) {
        if (s.stats.streak === 0) s.stats.streak = 1;
      } else if (s.stats.lastStudyDate === yesterday) {
        s.stats.streak += 1;
      } else {
        s.stats.streak = 1;
      }
      s.stats.lastStudyDate = today;
    }

    save();
    return entry;
  }

  function getWrittenChars(courseId) {
    const s = getState();
    return (s.progress[courseId] && s.progress[courseId].writtenChars) || {};
  }

  function composeStatusRank(status) {
    const ranks = { exact: 4, reading_match: 3, self_passed: 2, close: 1, wrong: 0 };
    return ranks[status] || 0;
  }

  function recordComposition(courseId, sentenceId, result) {
    if (!sentenceId || !courseId || !result) return null;
    const s = getState();
    syncDailyRollover();
    if (!s.progress[courseId]) {
      s.progress[courseId] = { completedLessons: {}, mastery: {}, writtenChars: {}, composedSentences: {} };
    }
    if (!s.progress[courseId].composedSentences || typeof s.progress[courseId].composedSentences !== 'object') {
      s.progress[courseId].composedSentences = {};
    }
    const map = s.progress[courseId].composedSentences;
    const prev = map[sentenceId] || { count: 0, passed: false, bestStatus: 'wrong', lastInput: '', updatedAt: 0 };
    const nextStatus = result.status || (result.passed ? 'exact' : 'wrong');
    const bestStatus = composeStatusRank(nextStatus) >= composeStatusRank(prev.bestStatus)
      ? nextStatus
      : prev.bestStatus;

    const entry = {
      count: (prev.count || 0) + 1,
      passed: Boolean(prev.passed || result.passed),
      bestStatus: bestStatus,
      lastInput: String(result.input || '').slice(0, 200),
      updatedAt: Date.now()
    };
    map[sentenceId] = entry;

    if (result.passed && !prev.passed) {
      const today = todayStr();
      const yesterday = yesterdayStr();
      const xp = 5;
      s.stats.totalXp += xp;
      s.stats.dailyXp += xp;
      s.stats.history[today] = (s.stats.history[today] || 0) + xp;
      if (s.stats.lastStudyDate === today) {
        if (s.stats.streak === 0) s.stats.streak = 1;
      } else if (s.stats.lastStudyDate === yesterday) {
        s.stats.streak += 1;
      } else {
        s.stats.streak = 1;
      }
      s.stats.lastStudyDate = today;
    }

    save();
    return entry;
  }

  function getComposedSentences(courseId) {
    const s = getState();
    return (s.progress[courseId] && s.progress[courseId].composedSentences) || {};
  }

  function consumeHeart() {
    const s = getState();
    return s.hearts.max;
  }

  function refillHearts(amount) {
    const s = getState();
    const add = typeof amount === 'number' ? amount : s.hearts.max;
    s.hearts.count = Math.min(s.hearts.max, s.hearts.count + add);
    if (s.hearts.count >= s.hearts.max) {
      s.hearts.lastLossAt = null;
    }
    save();
    return s.hearts.count;
  }

  function getMistakeItems(courseId) {
    const s = getState();
    const masteryMap = (s.progress[courseId] && s.progress[courseId].mastery) || {};
    return Object.keys(masteryMap)
      .filter(function (id) {
        const entry = masteryMap[id];
        return entry.wrong > 0 && entry.box < 3;
      })
      .sort(function (a, b) {
        const ea = masteryMap[a];
        const eb = masteryMap[b];
        if (ea.box !== eb.box) return ea.box - eb.box;
        return (eb.lastWrongAt || 0) - (ea.lastWrongAt || 0);
      });
  }

  function getCourseDictionary(courseId) {
    const course = window.LingoApp.COURSES && window.LingoApp.COURSES[courseId];
    if (!course) return [];
    const sectionMap = {};
    course.sections.forEach(function (sec) {
      sectionMap[sec.id] = sec;
    });

    const pack = window.LingoApp.VOCAB_PACKS && window.LingoApp.VOCAB_PACKS[courseId];
    if (Array.isArray(pack) && pack.length > 0) {
      const seenTexts = {};
      const list = pack.map(function (v) {
        seenTexts[v.text] = true;
        const sec = sectionMap[v.sectionId] || {};
        return Object.assign({}, v, {
          sectionLevel: sec.level || '',
          sectionColor: sec.color || 'var(--accent)',
          sectionTitle: sec.title || ''
        });
      });
      course.units.forEach(function (u) {
        const sec = sectionMap[u.sectionId] || {};
        u.vocab.forEach(function (v) {
          if (!seenTexts[v.text]) {
            seenTexts[v.text] = true;
            list.push(Object.assign({
              unitId: u.id,
              unitNum: u.number,
              unitTitle: u.title,
              sectionId: u.sectionId,
              sectionLevel: sec.level || '',
              sectionColor: sec.color || 'var(--accent)',
              sectionTitle: sec.title || ''
            }, v));
          }
        });
      });
      return list;
    }

    const list = [];
    course.units.forEach(function (u) {
      const sec = sectionMap[u.sectionId] || {};
      u.vocab.forEach(function (v) {
        list.push(Object.assign({
          unitId: u.id,
          unitNum: u.number,
          unitTitle: u.title,
          sectionId: u.sectionId,
          sectionLevel: sec.level || '',
          sectionColor: sec.color || 'var(--accent)',
          sectionTitle: sec.title || ''
        }, v));
      });
    });
    return list;
  }

  function getCourseStats(courseId) {
    const s = getState();
    const course = window.LingoApp.COURSES && window.LingoApp.COURSES[courseId];
    const prog = s.progress[courseId] || { completedLessons: {}, mastery: {} };
    let totalLessons = 0;
    let doneLessons = 0;
    let totalVocab = 0;
    let masteredVocab = 0;
    const sectionProgress = {};

    if (course) {
      course.sections.forEach(function (sec) {
        sectionProgress[sec.id] = { total: 0, done: 0, level: sec.level, title: sec.title, color: sec.color };
      });
      course.units.forEach(function (unit) {
        for (let i = 0; i < 5; i++) {
          totalLessons += 1;
          if (sectionProgress[unit.sectionId]) sectionProgress[unit.sectionId].total += 1;
          if (prog.completedLessons[makeLessonKey(unit.id, i)]) {
            doneLessons += 1;
            if (sectionProgress[unit.sectionId]) sectionProgress[unit.sectionId].done += 1;
          }
        }
      });
      const dictItems = getCourseDictionary(courseId);
      totalVocab = dictItems.length;
      dictItems.forEach(function (v) {
        const m = prog.mastery[v.id];
        if (m && m.correct > 0) masteredVocab += 1;
      });
    }

    return {
      totalLessons: totalLessons,
      doneLessons: doneLessons,
      totalVocab: totalVocab,
      masteredVocab: masteredVocab,
      sectionProgress: sectionProgress
    };
  }

  function exportJSON() {
    return JSON.stringify(getState(), null, 2);
  }

  function importJSON(str) {
    const parsed = JSON.parse(str);
    state = mergeDeep(defaultState(), parsed);
    syncDailyRollover();
    state.settings.resetAt = Date.now();
    save({ forceOverwrite: true });
    return state;
  }

  function resetAll() {
    clearAuxiliaryBrowserKeys();
    state = defaultState();
    state.settings.resetAt = Date.now();
    save({ forceOverwrite: true });
    return state;
  }

  return {
    load: load,
    save: save,
    setOnSave: setOnSave,
    replaceState: replaceState,
    clearLocalForSignOut: clearLocalForSignOut,
    hasMeaningfulProgress: hasMeaningfulProgress,
    getState: getState,
    setActiveCourse: setActiveCourse,
    setActiveTab: setActiveTab,
    updateSettings: updateSettings,
    makeLessonKey: makeLessonKey,
    isLessonCompleted: isLessonCompleted,
    isLessonUnlocked: isLessonUnlocked,
    recordAnswer: recordAnswer,
    recordLessonResult: recordLessonResult,
    recordExamResult: recordExamResult,
    getExamHistory: getExamHistory,
    recordWritingPractice: recordWritingPractice,
    getWrittenChars: getWrittenChars,
    recordComposition: recordComposition,
    getComposedSentences: getComposedSentences,
    consumeHeart: consumeHeart,
    refillHearts: refillHearts,
    syncHeartsRegen: syncHeartsRegen,
    getMistakeItems: getMistakeItems,
    getCourseDictionary: getCourseDictionary,
    getCourseStats: getCourseStats,
    exportJSON: exportJSON,
    importJSON: importJSON,
    resetAll: resetAll
  };
})();
