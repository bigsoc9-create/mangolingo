window.LingoApp = window.LingoApp || {};

window.LingoApp.Cloud = (function () {
  const Storage = window.LingoApp.Storage;
  const OWNER_KEY = 'lingo_cjk_owner_uid_v1';

  let auth = null;
  let db = null;
  let currentUser = null;
  let syncStatus = 'idle'; // unconfigured | idle | syncing | synced | offline | error
  let lastSyncAt = 0;
  let lastError = null;
  let onChangeCallback = null;
  let unsubscribeSnapshot = null;
  let pushTimer = null;
  let hasDirtyPending = false;
  let lastAppliedRemoteAt = 0;
  let lastPushedDigest = '';
  let lastAppliedRemoteDigest = '';
  let initialized = false;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function stableStringify(val) {
    if (val === null || typeof val !== 'object') return JSON.stringify(val);
    if (Array.isArray(val)) return '[' + val.map(stableStringify).join(',') + ']';
    const keys = Object.keys(val).sort();
    const parts = [];
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (val[k] === undefined) continue;
      parts.push(JSON.stringify(k) + ':' + stableStringify(val[k]));
    }
    return '{' + parts.join(',') + '}';
  }

  function normalizeCourseProg(p) {
    const src = p && typeof p === 'object' ? p : {};
    return {
      completedLessons: src.completedLessons || {},
      mastery: src.mastery || {},
      writtenChars: src.writtenChars || {},
      composedSentences: src.composedSentences || {}
    };
  }

  function stateDigest(stateObj) {
    if (!stateObj || typeof stateObj !== 'object') return '';
    const rawSet = stateObj.settings && typeof stateObj.settings === 'object' ? stateObj.settings : {};
    let darkMode = rawSet.darkMode;
    if (darkMode === true) darkMode = 'dark';
    else if (darkMode === false) darkMode = 'light';
    else if (darkMode !== 'system' && darkMode !== 'light' && darkMode !== 'dark') darkMode = 'system';

    const rawStats = stateObj.stats && typeof stateObj.stats === 'object' ? stateObj.stats : {};
    const rawHearts = stateObj.hearts && typeof stateObj.hearts === 'object' ? stateObj.hearts : {};
    const rawProg = stateObj.progress && typeof stateObj.progress === 'object' ? stateObj.progress : {};

    return stableStringify({
      activeCourse: stateObj.activeCourse === 'ja' ? 'ja' : 'zh',
      settings: {
        showReading: rawSet.showReading !== undefined ? Boolean(rawSet.showReading) : true,
        showPlainPinyin: Boolean(rawSet.showPlainPinyin),
        showRomaji: Boolean(rawSet.showRomaji),
        soundOn: rawSet.soundOn !== undefined ? Boolean(rawSet.soundOn) : true,
        darkMode: darkMode,
        unlimitedHearts: Boolean(rawSet.unlimitedHearts),
        unlockAll: Boolean(rawSet.unlockAll),
        dailyGoal: Number(rawSet.dailyGoal || 50),
        resetAt: Number(rawSet.resetAt || 0)
      },
      stats: {
        totalXp: Number(rawStats.totalXp || 0),
        lastStudyDate: rawStats.lastStudyDate || null,
        lessonsCompleted: Number(rawStats.lessonsCompleted || 0),
        history: rawStats.history || {}
      },
      hearts: {
        count: rawHearts.count !== undefined ? Number(rawHearts.count) : 5,
        max: Number(rawHearts.max || 5),
        lastLossAt: rawHearts.lastLossAt || null
      },
      progress: {
        zh: normalizeCourseProg(rawProg.zh),
        ja: normalizeCourseProg(rawProg.ja)
      },
      examHistory: stateObj.examHistory || {}
    });
  }

  function getStoredOwnerUid() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(OWNER_KEY) || '';
      }
    } catch (e) {}
    return '';
  }

  function setStoredOwnerUid(uid) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        if (uid) window.localStorage.setItem(OWNER_KEY, uid);
        else window.localStorage.removeItem(OWNER_KEY);
      }
    } catch (e) {}
  }

  function getConfig() {
    return window.LingoApp.FIREBASE_CONFIG || {};
  }

  function isConfigured() {
    const cfg = getConfig();
    return Boolean(
      cfg &&
      typeof cfg.apiKey === 'string' && cfg.apiKey.trim() &&
      typeof cfg.authDomain === 'string' && cfg.authDomain.trim() &&
      typeof cfg.projectId === 'string' && cfg.projectId.trim()
    );
  }

  function notify(evt) {
    if (typeof onChangeCallback === 'function') {
      try {
        onChangeCallback(evt || { type: 'status' });
      } catch (e) {}
    }
  }

  function setStatus(nextStatus, err) {
    syncStatus = nextStatus;
    lastError = err || null;
  }

  function mergeCompletedLessons(aMap, bMap) {
    const out = {};
    const keys = Object.keys(aMap || {}).concat(Object.keys(bMap || {}));
    keys.forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(out, k)) return;
      const a = aMap && aMap[k];
      const b = bMap && bMap[k];
      if (a && !b) {
        out[k] = clone(a);
      } else if (!a && b) {
        out[k] = clone(b);
      } else if (a && b) {
        out[k] = {
          count: Math.max(a.count || 0, b.count || 0),
          bestAccuracy: Math.max(a.bestAccuracy || 0, b.bestAccuracy || 0),
          legendary: Boolean(a.legendary || b.legendary),
          updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0)
        };
      }
    });
    return out;
  }

  function mergeMastery(aMap, bMap) {
    const out = {};
    const keys = Object.keys(aMap || {}).concat(Object.keys(bMap || {}));
    keys.forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(out, k)) return;
      const a = aMap && aMap[k];
      const b = bMap && bMap[k];
      if (a && !b) {
        out[k] = clone(a);
      } else if (!a && b) {
        out[k] = clone(b);
      } else if (a && b) {
        const lastWrong = Math.max(a.lastWrongAt || 0, b.lastWrongAt || 0);
        out[k] = {
          seen: Math.max(a.seen || 0, b.seen || 0),
          correct: Math.max(a.correct || 0, b.correct || 0),
          wrong: Math.max(a.wrong || 0, b.wrong || 0),
          lastWrongAt: lastWrong > 0 ? lastWrong : null,
          box: Math.max(a.box || 0, b.box || 0)
        };
      }
    });
    return out;
  }

  function mergeWrittenChars(aMap, bMap) {
    const out = {};
    const keys = Object.keys(aMap || {}).concat(Object.keys(bMap || {}));
    keys.forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(out, k)) return;
      const a = aMap && aMap[k];
      const b = bMap && bMap[k];
      if (a && !b) {
        out[k] = clone(a);
      } else if (!a && b) {
        out[k] = clone(b);
      } else if (a && b) {
        out[k] = {
          count: Math.max(a.count || 0, b.count || 0),
          bestScore: Math.max(a.bestScore || 0, b.bestScore || 0),
          lastAt: Math.max(a.lastAt || 0, b.lastAt || 0)
        };
      }
    });
    return out;
  }

  function composeRank(status) {
    const ranks = { exact: 4, reading_match: 3, self_passed: 2, close: 1, wrong: 0 };
    return ranks[status] || 0;
  }

  function mergeComposedSentences(aMap, bMap) {
    const out = {};
    const keys = Object.keys(aMap || {}).concat(Object.keys(bMap || {}));
    keys.forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(out, k)) return;
      const a = aMap && aMap[k];
      const b = bMap && bMap[k];
      if (a && !b) {
        out[k] = clone(a);
      } else if (!a && b) {
        out[k] = clone(b);
      } else if (a && b) {
        const newer = (b.updatedAt || 0) >= (a.updatedAt || 0) ? b : a;
        const bestStatus = composeRank(b.bestStatus) > composeRank(a.bestStatus) ? b.bestStatus : a.bestStatus;
        out[k] = {
          count: Math.max(a.count || 0, b.count || 0),
          passed: Boolean(a.passed || b.passed),
          bestStatus: bestStatus || 'wrong',
          lastInput: newer.lastInput || '',
          updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0)
        };
      }
    });
    return out;
  }

  function mergeExamHistory(aMap, bMap) {
    const out = {};
    const keys = Object.keys(aMap || {}).concat(Object.keys(bMap || {}));
    keys.forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(out, k)) return;
      const a = aMap && aMap[k];
      const b = bMap && bMap[k];
      if (a && !b) {
        out[k] = clone(a);
      } else if (!a && b) {
        out[k] = clone(b);
      } else if (a && b) {
        const newer = (b.lastTakenAt || 0) >= (a.lastTakenAt || 0) ? b : a;
        const bestEntry = (b.bestScore || 0) >= (a.bestScore || 0) ? b : a;
        out[k] = {
          examId: k,
          courseId: newer.courseId || a.courseId || b.courseId,
          attempts: Math.max(a.attempts || 0, b.attempts || 0),
          bestScore: Math.max(a.bestScore || 0, b.bestScore || 0),
          lastScore: newer.lastScore || 0,
          passed: Boolean(a.passed || b.passed),
          lastTakenAt: Math.max(a.lastTakenAt || 0, b.lastTakenAt || 0),
          elapsedSeconds: newer.elapsedSeconds || 0,
          bestBreakdown: bestEntry.bestBreakdown ? clone(bestEntry.bestBreakdown) : null
        };
      }
    });
    return out;
  }

  function mergeStates(localState, remoteState) {
    if (!remoteState || typeof remoteState !== 'object') {
      return clone(localState);
    }

    const a = localState || {};
    const b = remoteState || {};
    const aReset = (a.settings && a.settings.resetAt) || 0;
    const bReset = (b.settings && b.settings.resetAt) || 0;

    if (aReset > bReset && aReset >= (b.updatedAt || 0)) {
      return clone(a);
    }
    if (bReset > aReset && bReset >= (a.updatedAt || 0)) {
      return clone(b);
    }

    if (!Storage.hasMeaningfulProgress(a) && Storage.hasMeaningfulProgress(b)) {
      const adopted = clone(b);
      adopted.updatedAt = b.updatedAt || Date.now();
      return adopted;
    }

    const newer = (b.updatedAt || 0) >= (a.updatedAt || 0) ? b : a;

    const aStats = a.stats || {};
    const bStats = b.stats || {};
    const nStats = newer.stats || {};

    const mergedHistory = {};
    Object.keys(aStats.history || {}).forEach(function (d) {
      mergedHistory[d] = Math.max(mergedHistory[d] || 0, (aStats.history && aStats.history[d]) || 0);
    });
    Object.keys(bStats.history || {}).forEach(function (d) {
      mergedHistory[d] = Math.max(mergedHistory[d] || 0, (bStats.history && bStats.history[d]) || 0);
    });

    const aDate = aStats.lastStudyDate || null;
    const bDate = bStats.lastStudyDate || null;
    let lastStudyDate = null;
    let streak = 0;

    if (aDate && bDate) {
      if (aDate === bDate) {
        lastStudyDate = aDate;
        streak = Math.max(aStats.streak || 0, bStats.streak || 0);
      } else if (bDate > aDate) {
        lastStudyDate = bDate;
        streak = bStats.streak || 0;
      } else {
        lastStudyDate = aDate;
        streak = aStats.streak || 0;
      }
    } else if (aDate) {
      lastStudyDate = aDate;
      streak = aStats.streak || 0;
    } else if (bDate) {
      lastStudyDate = bDate;
      streak = bStats.streak || 0;
    }

    const aDaily = aStats.dailyDate || '';
    const bDaily = bStats.dailyDate || '';
    const dailyDate = aDaily >= bDaily ? (aDaily || null) : (bDaily || null);
    const dailyXp = dailyDate
      ? Math.max(mergedHistory[dailyDate] || 0, (dailyDate === aStats.dailyDate ? (aStats.dailyXp || 0) : 0), (dailyDate === bStats.dailyDate ? (bStats.dailyXp || 0) : 0))
      : (nStats.dailyXp || 0);

    const aProg = a.progress || {};
    const bProg = b.progress || {};

    const mergedSettings = clone(newer.settings || a.settings || {});
    mergedSettings.resetAt = Math.max(aReset, bReset);

    return {
      updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0) || Date.now(),
      activeCourse: newer.activeCourse === 'ja' ? 'ja' : 'zh',
      activeTab: a.activeTab || newer.activeTab || 'learn',
      settings: mergedSettings,
      stats: {
        totalXp: Math.max(aStats.totalXp || 0, bStats.totalXp || 0),
        streak: streak,
        lastStudyDate: lastStudyDate,
        dailyXp: dailyXp,
        dailyDate: dailyDate,
        lessonsCompleted: Math.max(aStats.lessonsCompleted || 0, bStats.lessonsCompleted || 0),
        history: mergedHistory
      },
      hearts: clone(newer.hearts || a.hearts || { count: 5, max: 5, lastLossAt: null }),
      progress: {
        zh: {
          completedLessons: mergeCompletedLessons(aProg.zh && aProg.zh.completedLessons, bProg.zh && bProg.zh.completedLessons),
          mastery: mergeMastery(aProg.zh && aProg.zh.mastery, bProg.zh && bProg.zh.mastery),
          writtenChars: mergeWrittenChars(aProg.zh && aProg.zh.writtenChars, bProg.zh && bProg.zh.writtenChars),
          composedSentences: mergeComposedSentences(aProg.zh && aProg.zh.composedSentences, bProg.zh && bProg.zh.composedSentences)
        },
        ja: {
          completedLessons: mergeCompletedLessons(aProg.ja && aProg.ja.completedLessons, bProg.ja && bProg.ja.completedLessons),
          mastery: mergeMastery(aProg.ja && aProg.ja.mastery, bProg.ja && bProg.ja.mastery),
          writtenChars: mergeWrittenChars(aProg.ja && aProg.ja.writtenChars, bProg.ja && bProg.ja.writtenChars),
          composedSentences: mergeComposedSentences(aProg.ja && aProg.ja.composedSentences, bProg.ja && bProg.ja.composedSentences)
        }
      },
      examHistory: mergeExamHistory(a.examHistory, b.examHistory)
    };
  }

  function buildPayload(user, stateObj) {
    return {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || '',
      updatedAt: stateObj.updatedAt,
      state: clone(stateObj)
    };
  }

  function pushStateNow(opts) {
    if (!db || !currentUser) return Promise.resolve(false);
    if (pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    hasDirtyPending = false;
    const forceOverwrite = Boolean(opts && opts.forceOverwrite);

    const s = Storage.getState();
    const stamp = Math.max(s.updatedAt || 0, Date.now());
    if (!s.updatedAt) {
      s.updatedAt = stamp;
      Storage.replaceState(s, { silent: true });
    }

    setStatus('syncing');
    notify({ type: 'syncing' });

    const docRef = db.collection('users').doc(currentUser.uid);

    if (forceOverwrite || typeof db.runTransaction !== 'function') {
      const payload = buildPayload(currentUser, s);
      const pushedDigest = stateDigest(s);
      return docRef.set(payload)
        .then(function () {
          lastAppliedRemoteAt = Math.max(lastAppliedRemoteAt, s.updatedAt || 0);
          lastPushedDigest = pushedDigest;
          lastAppliedRemoteDigest = pushedDigest;
          lastSyncAt = Date.now();
          setStatus('synced');
          notify({ type: 'synced' });
          return true;
        })
        .catch(function (err) {
          const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
          setStatus(offline ? 'offline' : 'error', err);
          notify({ type: 'error', error: err });
          return false;
        });
    }

    let writtenState = clone(s);
    let mergedFromRemote = false;

    return db.runTransaction(function (tx) {
      return tx.get(docRef).then(function (snap) {
        const localSnap = clone(Storage.getState());
        if (!localSnap.updatedAt) localSnap.updatedAt = stamp;
        const localDigest = stateDigest(localSnap);
        let toWrite = localSnap;
        if (snap && snap.exists && snap.data() && snap.data().state) {
          const remoteData = snap.data();
          const remoteState = remoteData.state;
          const merged = mergeStates(localSnap, remoteState);
          merged.updatedAt = Math.max(merged.updatedAt || 0, localSnap.updatedAt || 0, remoteData.updatedAt || 0, Date.now());
          mergedFromRemote = stateDigest(merged) !== localDigest;
          toWrite = merged;
        }
        writtenState = clone(toWrite);
        const payload = buildPayload(currentUser, toWrite);
        tx.set(docRef, payload);
        return payload;
      });
    })
      .then(function (payload) {
        lastAppliedRemoteAt = Math.max(lastAppliedRemoteAt, (payload && payload.updatedAt) || 0);
        lastPushedDigest = stateDigest(writtenState);
        lastAppliedRemoteDigest = lastPushedDigest;
        const currentLocal = Storage.getState();
        const postMerged = mergeStates(currentLocal, writtenState);
        postMerged.updatedAt = Math.max(postMerged.updatedAt || 0, writtenState.updatedAt || 0);
        if (stateDigest(postMerged) !== stateDigest(currentLocal)) {
          Storage.replaceState(postMerged, { silent: true });
          if (mergedFromRemote) notify({ type: 'remote_sync' });
        }
        lastSyncAt = Date.now();
        setStatus('synced');
        notify({ type: 'synced' });
        return true;
      })
      .catch(function (err) {
        const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
        setStatus(offline ? 'offline' : 'error', err);
        notify({ type: 'error', error: err });
        return false;
      });
  }

  function schedulePush(_state, opts) {
    if (!db || !currentUser) return;
    if (opts && opts.forceOverwrite) {
      pushStateNow({ forceOverwrite: true });
      return;
    }
    hasDirtyPending = true;
    if (pushTimer) clearTimeout(pushTimer);
    setStatus('syncing');
    pushTimer = setTimeout(function () {
      pushStateNow();
    }, 900);
  }

  function detachSnapshot() {
    if (typeof unsubscribeSnapshot === 'function') {
      unsubscribeSnapshot();
      unsubscribeSnapshot = null;
    }
  }

  function attachSnapshot(user) {
    detachSnapshot();
    const docRef = db.collection('users').doc(user.uid);
    unsubscribeSnapshot = docRef.onSnapshot(function (snap) {
      if (!snap.exists || (snap.metadata && snap.metadata.hasPendingWrites)) return;
      const data = snap.data();
      if (!data || !data.state) return;

      const remoteUpdatedAt = data.updatedAt || (data.state && data.state.updatedAt) || 0;
      const remoteDigest = stateDigest(data.state);
      if (remoteDigest && (remoteDigest === lastAppliedRemoteDigest || remoteDigest === lastPushedDigest)) {
        lastAppliedRemoteAt = Math.max(lastAppliedRemoteAt, remoteUpdatedAt);
        return;
      }
      lastAppliedRemoteDigest = remoteDigest;

      const localState = Storage.getState();
      const merged = mergeStates(localState, data.state);
      const localDigest = stateDigest(localState);
      const mergedDigest = stateDigest(merged);

      if (mergedDigest === localDigest && mergedDigest === remoteDigest) {
        lastAppliedRemoteAt = Math.max(lastAppliedRemoteAt, remoteUpdatedAt);
        return;
      }

      lastAppliedRemoteAt = Math.max(lastAppliedRemoteAt, remoteUpdatedAt);
      if (mergedDigest !== localDigest) {
        merged.updatedAt = Math.max(merged.updatedAt || 0, remoteUpdatedAt);
        Storage.replaceState(merged, { silent: true });
        lastSyncAt = Date.now();
        setStatus('synced');
        notify({ type: 'remote_sync' });
      }
      if (mergedDigest !== remoteDigest && !hasDirtyPending && mergedDigest !== lastPushedDigest) {
        schedulePush(merged);
      }
    }, function (err) {
      const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
      setStatus(offline ? 'offline' : 'error', err);
      notify({ type: 'error', error: err });
    });
  }

  function initialSyncAndSubscribe(user) {
    setStatus('syncing');
    notify({ type: 'syncing' });

    const docRef = db.collection('users').doc(user.uid);
    return docRef.get()
      .then(function (snap) {
        const localState = Storage.getState();
        if (snap.exists && snap.data() && snap.data().state) {
          const remoteData = snap.data();
          const remoteState = remoteData.state;
          const remoteStamp = remoteData.updatedAt || remoteState.updatedAt || 0;
          lastAppliedRemoteAt = Math.max(lastAppliedRemoteAt, remoteStamp);

          const merged = mergeStates(localState, remoteState);
          const localDigest = stateDigest(localState);
          const remoteDigest = stateDigest(remoteState);
          const mergedDigest = stateDigest(merged);
          lastAppliedRemoteDigest = remoteDigest;

          if (mergedDigest !== localDigest) {
            Storage.replaceState(merged, { silent: true });
          }
          if (mergedDigest !== remoteDigest) {
            return pushStateNow();
          }
          lastSyncAt = Date.now();
          setStatus('synced');
          notify({ type: 'synced' });
          return true;
        }
        return pushStateNow();
      })
      .then(function () {
        if (currentUser && currentUser.uid === user.uid) {
          attachSnapshot(user);
        }
      })
      .catch(function (err) {
        const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
        setStatus(offline ? 'offline' : 'error', err);
        notify({ type: 'error', error: err });
      });
  }

  function init(onChange) {
    onChangeCallback = typeof onChange === 'function' ? onChange : null;

    if (!isConfigured() || typeof firebase === 'undefined') {
      setStatus('unconfigured');
      notify({ type: 'unconfigured' });
      return false;
    }

    if (initialized) return true;
    initialized = true;

    try {
      const cfg = getConfig();
      if (!firebase.apps || !firebase.apps.length) {
        firebase.initializeApp(cfg);
      }
      auth = firebase.auth();
      db = firebase.firestore();

      auth.getRedirectResult().catch(function () {});
      Storage.setOnSave(schedulePush);

      auth.onAuthStateChanged(function (user) {
        if (user) {
          const prevOwner = getStoredOwnerUid();
          if (prevOwner && prevOwner !== user.uid && Storage.clearLocalForSignOut) {
            Storage.clearLocalForSignOut();
          }
          setStoredOwnerUid(user.uid);
          currentUser = {
            uid: user.uid,
            displayName: user.displayName || '',
            email: user.email || '',
            photoURL: user.photoURL || ''
          };
          notify({ type: 'auth_in', user: currentUser });
          initialSyncAndSubscribe(user);
        } else {
          detachSnapshot();
          if (pushTimer) {
            clearTimeout(pushTimer);
            pushTimer = null;
          }
          hasDirtyPending = false;
          currentUser = null;
          lastAppliedRemoteAt = 0;
          lastPushedDigest = '';
          lastAppliedRemoteDigest = '';
          setStatus('idle');
          notify({ type: 'auth_out' });
        }
      });

      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'hidden' && hasDirtyPending && currentUser) {
            pushStateNow();
          }
        });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('pagehide', function () {
          if (hasDirtyPending && currentUser) {
            pushStateNow();
          }
        });
      }

      return true;
    } catch (err) {
      setStatus('error', err);
      notify({ type: 'error', error: err });
      return false;
    }
  }

  function signInWithGoogle() {
    if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
      return Promise.resolve({ ok: false, reason: 'file_protocol' });
    }
    if (!isConfigured()) {
      return Promise.resolve({ ok: false, reason: 'unconfigured' });
    }
    if (!auth) {
      init(onChangeCallback);
    }
    if (!auth || typeof firebase === 'undefined') {
      return Promise.resolve({ ok: false, reason: 'sdk_missing' });
    }

    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    return auth.signInWithPopup(provider)
      .then(function (result) {
        return { ok: true, user: result && result.user ? result.user : currentUser };
      })
      .catch(function (err) {
        const code = err && err.code ? err.code : '';
        if (code === 'auth/popup-blocked') {
          return auth.signInWithRedirect(provider)
            .then(function () { return { ok: true, redirected: true }; })
            .catch(function (rErr) {
              if (typeof console !== 'undefined' && console.error) console.error('[Mangolingo Auth]', rErr);
              return { ok: false, reason: 'error', error: rErr };
            });
        }
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
          return { ok: false, reason: 'cancelled' };
        }
        if (typeof console !== 'undefined' && console.error) console.error('[Mangolingo Auth]', err);
        return { ok: false, reason: 'error', error: err };
      });
  }

  function signOut() {
    if (!auth) return Promise.resolve();
    const preFlush = (hasDirtyPending && currentUser) ? pushStateNow() : Promise.resolve();
    return preFlush.then(function () {
      detachSnapshot();
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
      }
      hasDirtyPending = false;
      lastPushedDigest = '';
      lastAppliedRemoteDigest = '';
      setStoredOwnerUid('');
      return auth.signOut().then(function () {
        if (Storage.clearLocalForSignOut) {
          Storage.clearLocalForSignOut();
        }
      });
    });
  }

  function syncNow() {
    if (!currentUser || !db) return Promise.resolve(false);
    return initialSyncAndSubscribe(currentUser);
  }

  return {
    init: init,
    isConfigured: isConfigured,
    getUser: function () { return currentUser; },
    getSyncStatus: function () { return syncStatus; },
    getLastSyncAt: function () { return lastSyncAt; },
    getLastError: function () { return lastError; },
    signInWithGoogle: signInWithGoogle,
    signOut: signOut,
    syncNow: syncNow,
    mergeStates: mergeStates
  };
})();
