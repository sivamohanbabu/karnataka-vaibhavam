/* ==========================================================================
   Karnataka Vaibhavam — Edge-TTS Friendly Kannada Audio Engine
   Voices: kn-IN-SapnaNeural (Female) & kn-IN-GaganNeural (Male)
   3-Tier fallback: AUDIO_MAP MP3 -> Live /api/tts -> Browser kn-IN Speech
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "karnataka_edge_tts_prefs_v1";
  const DEFAULT_PREFS = {
    voice: "kn-IN-SapnaNeural",
    rate: "+0%",
    pitch: "+0Hz",
    autoSpeak: true,
    stripLatinParens: true,
  };

  const VOICES = [
    { id: "kn-IN-SapnaNeural", label: "ಸಪ್ನಾ (Sapna · Female)", short: "Sapna" },
    { id: "kn-IN-GaganNeural", label: "ಗಗನ್ (Gagan · Male)", short: "Gagan" },
  ];

  const ABBREVIATIONS = [
    [/\bKA\b/g, "ಕರ್ನಾಟಕ"],
    [/\bUNESCO\b/g, "ಯುನೆಸ್ಕೋ"],
    [/\bLMS\b/g, "ಎಲ್ ಎಂ ಎಸ್"],
    [/\bTTS\b/g, "ಟಿಟಿಎಸ್"],
    [/\bGI\b/g, "ಭೌಗೋಳಿಕ ಸೂಚ್ಯಂಕ"],
    [/\bCE\b/g, "ಕ್ರಿಸ್ತ ಶಕ"],
    [/\s*&\s*/g, " ಮತ್ತು "],
    [/%/g, " ಶೇಕಡಾ "],
    [/\s*[—–]\s*/g, ", "],
  ];

  let prefs = (() => {
    try { return { ...DEFAULT_PREFS, ...(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")) }; }
    catch (_) { return { ...DEFAULT_PREFS }; }
  })();
  let serverOnline = null;
  let serverInfo = null;
  let currentAudio = null;
  let activeBtn = null;
  let listeners = new Set();
  const urlCache = new Map();

  function emit(ev) { listeners.forEach((fn) => { try { fn(ev); } catch (_) {} }); }

  function sanitizeForEdgeTTS(text) {
    let s = String(text || "");
    s = s.replace(/<[^>]+>/g, " ").replace(/https?:\/\/\S+/g, " ");
    s = s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+/gu, " ");
    if (prefs.stripLatinParens && /[\u0C80-\u0CFF]/.test(s)) {
      s = s.replace(/\(([A-Za-z0-9\s.,'’"\/_\-+=:;!?āīūēōṛṣṇṭḍḷṁḥśṅ]+)\)/g, " ");
    }
    for (const [re, rep] of ABBREVIATIONS) s = s.replace(re, rep);
    return s.replace(/[`*_~#>|\[\]]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function clearBtn() {
    if (activeBtn) { activeBtn.classList.remove("speaking"); activeBtn = null; }
  }

  function stop() {
    if (currentAudio) { try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (_) {} currentAudio = null; }
    if ("speechSynthesis" in window) try { window.speechSynthesis.cancel(); } catch (_) {}
    clearBtn();
    emit({ type: "stopped" });
  }

  function togglePause() {
    if (currentAudio) {
      if (currentAudio.paused) { currentAudio.play().catch(() => {}); emit({ type: "resumed" }); return false; }
      currentAudio.pause(); emit({ type: "paused" }); return true;
    }
    return false;
  }

  async function checkServerHealth(force = false) {
    if (!force && serverOnline !== null) return { online: serverOnline, info: serverInfo };
    if (location.protocol === "file:") { serverOnline = false; emit({ type: "health", online: false }); return { online: false }; }
    try {
      const r = await fetch("/api/health", { cache: "no-store" });
      if (r.ok) { const d = await r.json(); serverOnline = Boolean(d.ok); serverInfo = d; }
      else serverOnline = false;
    } catch (_) { serverOnline = false; }
    emit({ type: "health", online: serverOnline, info: serverInfo });
    return { online: serverOnline, info: serverInfo };
  }

  async function speak(text, opts = {}) {
    const clean = sanitizeForEdgeTTS(text);
    if (!clean) return { ok: false, reason: "empty" };
    stop();
    const voice = opts.voice || prefs.voice;
    const rate = opts.rate || prefs.rate;
    const pitch = opts.pitch || prefs.pitch;
    if (opts.triggerBtn) { activeBtn = opts.triggerBtn; activeBtn.classList.add("speaking"); }

    const bundled = typeof AUDIO_MAP !== "undefined" && voice === "kn-IN-SapnaNeural" && rate === "+0%" ? (AUDIO_MAP[String(text).trim()] || AUDIO_MAP[clean]) : null;
    if (bundled) {
      try {
        emit({ type: "playing", source: "bundled", voice });
        const a = new Audio(bundled);
        currentAudio = a;
        a.onended = () => { if (currentAudio === a) currentAudio = null; clearBtn(); emit({ type: "ended" }); };
        await a.play();
        return { ok: true, source: "bundled" };
      } catch (_) {}
    }

    const h = await checkServerHealth(false);
    if (h.online) {
      try {
        emit({ type: "loading", voice });
        const k = `${voice}|${rate}|${pitch}|${clean}`;
        let d = urlCache.get(k);
        if (!d) {
          const r = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: clean, voice, rate, pitch }),
          });
          d = await r.json();
          if (d && d.ok) urlCache.set(k, d);
        }
        if (d && d.ok && d.audio_url) {
          emit({ type: "playing", source: d.cached ? "edge-tts-cache" : "edge-tts-live", voice });
          const a = new Audio(d.audio_url);
          currentAudio = a;
          a.onended = () => { if (currentAudio === a) currentAudio = null; clearBtn(); emit({ type: "ended" }); };
          await a.play();
          return { ok: true, source: "edge-tts" };
        }
      } catch (_) {}
    }

    if ("speechSynthesis" in window) {
      const voices = window.speechSynthesis.getVoices() || [];
      const kn = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("kn"));
      if (kn) {
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = "kn-IN";
        u.voice = kn;
        u.onend = () => { clearBtn(); emit({ type: "ended" }); };
        window.speechSynthesis.speak(u);
        emit({ type: "playing", source: "browser-tts", voice });
        return { ok: true, source: "browser-tts" };
      }
    }
    clearBtn();
    emit({ type: "error", reason: "no-voice" });
    return { ok: false, reason: "no-voice" };
  }

  async function downloadMp3(text) {
    const clean = sanitizeForEdgeTTS(text);
    const bundled = typeof AUDIO_MAP !== "undefined" ? (AUDIO_MAP[String(text).trim()] || AUDIO_MAP[clean]) : null;
    if (bundled) {
      const a = document.createElement("a"); a.href = bundled; a.download = "karnataka-vaibhavam.mp3"; a.click();
      return { ok: true };
    }
    const h = await checkServerHealth(false);
    if (!h.online) return { ok: false, error: "Run server.py locally to export MP3." };
    const url = `/api/tts/stream?text=${encodeURIComponent(clean)}&voice=${encodeURIComponent(prefs.voice)}&rate=${encodeURIComponent(prefs.rate)}&download=1`;
    const a = document.createElement("a"); a.href = url; a.download = "karnataka-vaibhavam.mp3"; a.click();
    return { ok: true };
  }

  window.EdgeTTSPlayer = {
    VOICES,
    getPrefs: () => ({ ...prefs }),
    setPrefs: (p) => { prefs = { ...prefs, ...(p || {}) }; try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (_) {} return { ...prefs }; },
    sanitizeForEdgeTTS,
    checkServerHealth,
    getServerStatus: () => ({ online: serverOnline, info: serverInfo }),
    speak,
    stop,
    togglePause,
    downloadMp3,
    onState: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
  };
  setTimeout(() => checkServerHealth(true), 250);
})();
