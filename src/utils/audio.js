// Offline-first Audio, Speech & Haptic Utilities for RescueAI
(function () {
  window.RescueAI = window.RescueAI || {};

  let audioCtx = null;
  let speechListener = null;

  function getAudioContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function setSpeechListener(cb) {
    speechListener = cb;
  }

  function playTone(kind = 'tap') {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (kind === 'sos') {
        [0, 0.22, 0.44].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(880, now + offset);
          osc.frequency.exponentialRampToValueAtTime(660, now + offset + 0.16);
          gain.gain.setValueAtTime(0.18, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.19);
        });
        return;
      }

      if (kind === 'hop') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.12);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
        return;
      }

      // Gentle WhatsApp-like warm confirmation chime
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(783.99, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (_) {
      // AudioContext may be blocked before gesture
    }
  }

  function speak(text, opts = {}) {
    const { enabled = true, lang = 'en-IN', rate = 0.95, tone = 'tap', silent = false } = opts;
    if (speechListener) {
      speechListener({ text, silent, timestamp: Date.now() });
    }
    if (silent || !enabled) return;

    playTone(tone);

    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = rate;
        utter.pitch = 1.02;

        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const preferred =
          voices.find((v) => v.lang && v.lang.toLowerCase().includes('te')) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().includes('en-in')) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
        if (preferred) utter.voice = preferred;

        window.speechSynthesis.speak(utter);
      }
    } catch (_) {
      // Speech synthesis fallback handled by visual caption banner
    }
  }

  function vibrate(pattern = [200, 100, 200]) {
    try {
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch (_) {}
  }

  window.RescueAI.audio = {
    speak,
    playTone,
    vibrate,
    setSpeechListener
  };
})();
