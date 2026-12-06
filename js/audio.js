window.LingoApp = window.LingoApp || {};

window.LingoApp.Audio = (function () {
  let audioCtx = null;
  let voices = [];
  let soundEnabled = true;

  function loadVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    voices = window.speechSynthesis.getVoices() || [];
  }

  function init(initialSoundOn) {
    if (typeof initialSoundOn === 'boolean') {
      soundEnabled = initialSoundOn;
    }
    loadVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }

  function setSoundEnabled(enabled) {
    soundEnabled = Boolean(enabled);
  }

  function getAudioContext() {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type, volume) {
    const ctx = getAudioContext();
    if (!ctx || !soundEnabled) return;
    try {
      const now = ctx.currentTime + (startOffset || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.12, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {
      // Ignore audio context errors in restricted environments
    }
  }

  function playTap() {
    playTone(520, 0, 0.055, 'sine', 0.06);
  }

  function playCorrect() {
    playTone(523.25, 0, 0.12, 'triangle', 0.14);      // C5
    playTone(659.25, 0.08, 0.14, 'triangle', 0.14);   // E5
    playTone(783.99, 0.16, 0.22, 'triangle', 0.16);   // G5
  }

  function playWrong() {
    playTone(240, 0, 0.14, 'sawtooth', 0.07);
    playTone(190, 0.11, 0.22, 'sawtooth', 0.07);
  }

  function playComplete() {
    playTone(523.25, 0, 0.13, 'triangle', 0.14);
    playTone(659.25, 0.1, 0.13, 'triangle', 0.14);
    playTone(783.99, 0.2, 0.15, 'triangle', 0.15);
    playTone(1046.5, 0.32, 0.36, 'triangle', 0.18);
  }

  function playLevelUp() {
    playTone(587.33, 0, 0.12, 'sine', 0.14);
    playTone(739.99, 0.1, 0.12, 'sine', 0.14);
    playTone(880.0, 0.2, 0.15, 'sine', 0.16);
    playTone(1174.66, 0.32, 0.38, 'sine', 0.18);
  }

  function pickVoice(lang, voiceList) {
    if (!voiceList && !voices.length) loadVoices();
    const list = voiceList || voices;
    const req = (lang || '').toLowerCase();
    const prefix = req.split('-')[0];
    const preferredRe = /google|tingting|meijia|kyoko|o-ren|siri|premium|enhanced/i;

    const exact = list.filter(function (v) {
      return (v.lang || '').toLowerCase() === req;
    });
    if (exact.length) {
      const preferred = exact.find(function (v) { return preferredRe.test(v.name || ''); });
      return preferred || exact[0];
    }

    if (prefix === 'zh' && req !== 'zh-hk') {
      const mandarinOnly = list.filter(function (v) {
        const tag = ((v.lang || '') + ' ' + (v.name || '')).toLowerCase();
        return /^zh/.test(tag) && !/zh[-_]hk|\byue\b|cantonese|sin[-_]?ji/.test(tag);
      });
      if (mandarinOnly.length) {
        const mainland = mandarinOnly.filter(function (v) {
          const vl = (v.lang || '').toLowerCase();
          return vl.indexOf('zh-cn') === 0 || vl.indexOf('zh-hans') === 0 || vl.indexOf('zh-sg') === 0;
        });
        const pool = mainland.length ? mainland : mandarinOnly;
        const prefM = pool.find(function (v) { return preferredRe.test(v.name || ''); });
        return prefM || pool[0];
      }
      return null;
    }

    const partial = list.filter(function (v) {
      return (v.lang || '').toLowerCase().indexOf(prefix) === 0;
    });
    const prefP = partial.find(function (v) { return preferredRe.test(v.name || ''); });
    return prefP || partial[0] || null;
  }

  function speak(text, lang, slow) {
    if (!text) return false;
    if (typeof window === 'undefined' || !window.speechSynthesis) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = lang || 'zh-CN';
      utter.rate = slow ? 0.68 : 0.96;
      utter.pitch = 1.0;
      const voice = pickVoice(utter.lang);
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      return false;
    }
  }

  return {
    init: init,
    speak: speak,
    setSoundEnabled: setSoundEnabled,
    playTap: playTap,
    playCorrect: playCorrect,
    playWrong: playWrong,
    playComplete: playComplete,
    playLevelUp: playLevelUp,
    pickVoice: pickVoice
  };
})();
