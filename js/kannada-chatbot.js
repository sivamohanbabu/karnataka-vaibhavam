/* ==========================================================================
   Karnataka Vaibhavam — Clean 2-Tab Kannada Assistant & Memory Widget
   12-language UI (incl. Urdu RTL), 4 Karnataka dialects with Edge-TTS audio.
   No privacy/configuration clutter.
   ========================================================================== */

(function () {
  "use strict";

  const UI_LANGS = [
    { code: "en", label: "English", dir: "ltr" },
    { code: "kn", label: "ಕನ್ನಡ (Kannada)", dir: "ltr" },
    { code: "hi", label: "हिन्दी (Hindi)", dir: "ltr" },
    { code: "te", label: "తెలుగు (Telugu)", dir: "ltr" },
    { code: "ta", label: "தமிழ் (Tamil)", dir: "ltr" },
    { code: "ml", label: "മലയാളം (Malayalam)", dir: "ltr" },
    { code: "mr", label: "मराठी (Marathi)", dir: "ltr" },
    { code: "bn", label: "বাংলা (Bengali)", dir: "ltr" },
    { code: "gu", label: "ગુજરાતી (Gujarati)", dir: "ltr" },
    { code: "pa", label: "ਪੰਜਾਬੀ (Punjabi)", dir: "ltr" },
    { code: "or", label: "ଓଡ଼ିଆ (Odia)", dir: "ltr" },
    { code: "ur", label: "اردو (Urdu)", dir: "rtl" },
  ];

  const I18N = {
    en: { launcher: "Kannada Assistant", title: "Kannada Assistant · Memory", sub: "Any language → Kannada meaning & Edge-TTS", clear: "Clear", auto: "Auto-TTS", tabChat: "Assistant", tabMem: "Memory", ph: "Ask in any language…", send: "Send", lbl: "Kannada Meaning:", enLbl: "English", polite: "Polite", spoken: "Spoken", formal: "Formal", dialects: "4 Karnataka Dialects:", d1: "Old Mysuru", d2: "Uttara KA", d3: "Karavali", d4: "Malnad", play: "Listen", slow: "0.75×", mp3: "MP3", save: "Save", saved: "Saved", copy: "Copy", copied: "Copied", thinking: "Thinking…", wordsHdr: "Saved Kannada Words", search: "Search saved words…", emptyW: "No saved words yet.", notesHdr: "Remembered Notes", addNote: "Add a note…", add: "Add", emptyN: "No notes yet.", done: "Learned", del: "Delete", welcome: "Namaskāra! I am your Karnataka Kannada Assistant with Memory. Switch the language dropdown at the top to use this chatbot in your preferred language. Ask anything and get the Kannada meaning with Edge-TTS audio!", chips: ["Hello", "How are you?", "I came from Delhi", "Mysore Palace", "Bisi Bele Bath", "ಹೆಂಗದೀರಿ?"] },
    kn: { launcher: "ಕನ್ನಡ ಸಹಾಯಕ", title: "ಕನ್ನಡ ಸಹಾಯಕ · ನೆನಪು", sub: "ಯಾವುದೇ ಭಾಷೆ → ಕನ್ನಡ ಅರ್ಥ & Edge-TTS", clear: "ಅಳಿಸಿ", auto: "ಆಟೋ-TTS", tabChat: "ಸಹಾಯಕ", tabMem: "ನೆನಪು", ph: "ಯಾವುದೇ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ…", send: "ಕಳುಹಿಸಿ", lbl: "ಕನ್ನಡ ಅರ್ಥ:", enLbl: "ಇಂಗ್ಲಿಷ್", polite: "ಗೌರವ", spoken: "ಆಡುಭಾಷೆ", formal: "ಶುದ್ಧ", dialects: "4 ಕರ್ನಾಟಕ ಉಪಭಾಷೆಗಳು:", d1: "ಹಳೆ ಮೈಸೂರು", d2: "ಉತ್ತರ ಕರ್ನಾಟಕ", d3: "ಕರಾವಳಿ", d4: "ಮಲೆನಾಡು", play: "ಕೇಳಿ", slow: "0.75×", mp3: "MP3", save: "ಉಳಿಸಿ", saved: "ಉಳಿಸಲಾಗಿದೆ", copy: "ನಕಲು", copied: "ನಕಲಾಯಿತು", thinking: "ಆಲೋಚಿಸುತ್ತಿದೆ…", wordsHdr: "ಉಳಿಸಿದ ಕನ್ನಡ ಪದಗಳು", search: "ಹುಡುಕಿ…", emptyW: "ಪದಗಳಿಲ್ಲ.", notesHdr: "ನೆನಪಿನ ಟಿಪ್ಪಣಿಗಳು", addNote: "ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ…", add: "ಸೇರಿಸಿ", emptyN: "ಟಿಪ್ಪಣಿಗಳಿಲ್ಲ.", done: "ಕಲಿತೆ", del: "ತೆಗೆ", welcome: "ನಮಸ್ಕಾರ! ನಾನು ನೆನಪಿನೊಂದಿಗೆ ನಿಮ್ಮ ಕನ್ನಡ ಸಹಾಯಕ. ಯಾವುದೇ ಭಾಷೆಯಲ್ಲಿ ಪ್ರಶ್ನೆ ಕೇಳಿ — ಕನ್ನಡ ಅರ್ಥ ಮತ್ತು Edge-TTS ಧ್ವನಿಯೊಂದಿಗೆ ಉತ್ತರ ಸಿಗುತ್ತದೆ!", chips: ["Hello", "How are you?", "I came from Delhi", "ಮೈಸೂರು ಅರಮನೆ", "ಹೆಂಗದೀರಿ?"] },
    hi: { launcher: "कन्नड़ सहायक", title: "कन्नड़ सहायक · मेमोरी", sub: "कोई भी भाषा → कन्नड़ अर्थ & Edge-TTS", clear: "साफ़ करें", auto: "ऑटो-TTS", tabChat: "सहायक", tabMem: "मेमोरी", ph: "किसी भी भाषा में पूछें…", send: "भेजें", lbl: "कन्नड़ अर्थ:", enLbl: "अंग्रेज़ी", polite: "शिष्टाचार", spoken: "बोलचाल", formal: "शुद्ध", dialects: "4 कर्नाटक बोलियाँ:", d1: "मैसूर", d2: "उत्तर कर्नाटक", d3: "तटीय", d4: "मलनाड", play: "सुनें", slow: "0.75×", mp3: "MP3", save: "सहेजें", saved: "सहेजा", copy: "कॉपी", copied: "कॉपी हुआ", thinking: "सोच रहे हैं…", wordsHdr: "सहेजे गए कन्नड़ शब्द", search: "खोजें…", emptyW: "अभी शब्द नहीं हैं।", notesHdr: "व्यक्तिगत नोट्स", addNote: "नोट जोड़ें…", add: "जोड़ें", emptyN: "नोट नहीं हैं।", done: "सीख लिया", del: "हटाएँ", welcome: "नमस्ते! मैं मेमोरी वाला आपका कन्नड़ सहायक हूँ। किसी भी भाषा में पूछें — कन्नड़ अर्थ और Edge-TTS आवाज़ के साथ तुरंत उत्तर मिलेगा!", chips: ["नमस्ते", "आप कैसे हैं?", "I came from Delhi", "खाना खाया?", "धन्यवाद"] },
    te: { launcher: "కన్నడ సహాయకుడు", title: "కన్నడ సహాయకుడు · జ్ఞాపకం", sub: "ఏ భాషైనా → కన్నడ అర్థం & Edge-TTS", clear: "తొలగించు", auto: "ఆటో-TTS", tabChat: "సహాయకుడు", tabMem: "జ్ఞాపకాలు", ph: "ఏ భాషలోనైనా అడగండి…", send: "పంపు", lbl: "కన్నడ అర్థం:", enLbl: "ఇంగ్లీష్", polite: "మర్యాద", spoken: "వాడుక", formal: "శుద్ధ", dialects: "4 కర్ణాటక మాండలికాలు:", d1: "మైసూరు", d2: "ఉత్తర కర్ణాటక", d3: "కరావళి", d4: "మలనాడు", play: "వినండి", slow: "0.75×", mp3: "MP3", save: "సేవ్", saved: "సేవ్ అయింది", copy: "కాపీ", copied: "కాపీ అయింది", thinking: "ఆలోచిస్తోంది…", wordsHdr: "సేవ్ చేసిన కన్నడ పదాలు", search: "వెతకండి…", emptyW: "ఇంకా పదాలు లేవు.", notesHdr: "గుర్తుంచుకున్న గమనికలు", addNote: "గమనిక జోడించు…", add: "జోడించు", emptyN: "గమనికలు లేవు.", done: "నేర్చుకున్నాను", del: "తొలగించు", welcome: "నమస్కారం! మీరు ఏ భాషలో ప్రశ్న అడిగినా కన్నడ అర్థం మరియు Edge-TTS స్వరంతో అందిస్తాను!", chips: ["నమస్కారం", "మీరు ఏం తిన్నారు?", "I came from Delhi", "ధన్యవాదాలు"] },
    ta: { launcher: "கன்னட உதவியாளர்", title: "கன்னட உதவியாளர் · நினைவகம்", sub: "எந்த மொழியும் → கன்னட அர்த்தம் & Edge-TTS", clear: "அழி", auto: "ஆட்டೋ-TTS".replace("ಆ",""), tabChat: "உதவியாளர்", tabMem: "நினைவகம்", ph: "எந்த மொழியிலும் கேளுங்கள்…", send: "அனுப்பு", lbl: "கன்னட அர்த்தம்:", enLbl: "ஆங்கிலம்", polite: "மரியாதை", spoken: "பேச்சு", formal: "தூய", dialects: "4 கர்நாடக வழக்குகள்:", d1: "மைசூர்", d2: "வட கர்நாடகா", d3: "கராவளி", d4: "மல்நாடு", play: "கேள்", slow: "0.75×", mp3: "MP3", save: "சேமி", saved: "சேமித்தது", copy: "நகல்", copied: "நகலாயிற்று", thinking: "சிந்திக்கிறது…", wordsHdr: "சேமித்த சொற்கள்", search: "தேடு…", emptyW: "சொற்கள் இல்லை.", notesHdr: "குறிப்புகள்", addNote: "குறிப்பு…", add: "சேர்", emptyN: "இல்லை.", done: "கற்றது", del: "நீக்கு", welcome: "வணக்கம்! எந்த மொழியிலும் கேளுங்கள் — கன்னட அர்த்தம் மற்றும் Edge-TTS குரலுடன் பதில்!", chips: ["வணக்கம்", "எப்படி இருக்கிறீர்கள்?", "நன்றி"] },
    ur: { launcher: "کنڑ معاون", title: "کنڑ معاون · میموری", sub: "کوئی بھی زبان ← کنڑ مطلب اور Edge-TTS", clear: "صاف", auto: "آٹو-TTS", tabChat: "معاون", tabMem: "میموری", ph: "کسی بھی زبان میں پوچھیں…", send: "بھیجیں", lbl: "کنڑ مطلب:", enLbl: "انگریزی", polite: "مہذب", spoken: "بول چال", formal: "خالص", dialects: "4 کرناٹک بولیاں:", d1: "میسور", d2: "شمالی کرناٹک", d3: "کراولی", d4: "ملناڈ", play: "سنیں", slow: "0.75×", mp3: "MP3", save: "محفوظ", saved: "محفوظ", copy: "کاپی", copied: "کاپی", thinking: "سوچ رہا ہے…", wordsHdr: "محفوظ الفاظ", search: "تلاش…", emptyW: "کوئی لفظ نہیں۔", notesHdr: "نوٹس", addNote: "نوٹ…", add: "شامل", emptyN: "کوئی نوٹ نہیں۔", done: "سیکھا", del: "حذف", welcome: "السلام علیکم! کسی بھی زبان میں پوچھیں، کنڑ مطلب اور Edge-TTS آواز کے ساتھ جواب حاصل کریں!", chips: ["سلام", "آپ کیسے ہیں؟", "شکریہ"] },
  };
  for (const l of ["ml", "mr", "bn", "gu", "pa", "or"]) I18N[l] = I18N.en;

  const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const t = (k) => (I18N[window.KannadaAssistant.getMemory().uiLang] || I18N.en)[k] || I18N.en[k];
  let isOpen = false, isThinking = false, memQ = "";

  function init() {
    const root = document.createElement("div");
    root.innerHTML = `
      <button type="button" class="tv-chat-launcher" id="tv-chat-launcher">
        <span class="tv-chat-launcher-icon">ಕ</span>
        <span id="tv-launcher-text"></span>
        <span class="tv-chat-status-dot" id="tv-launcher-dot"></span>
      </button>
      <aside class="tv-chat-panel" id="tv-chat-panel" role="dialog">
        <div class="tv-chat-header">
          <div class="tv-chat-header-title"><strong id="tv-hdr-title"></strong><span id="tv-hdr-sub"></span></div>
          <div class="tv-chat-header-actions">
            <button type="button" class="tv-icon-btn" id="tv-clear-btn"></button>
            <button type="button" class="tv-icon-btn" id="tv-expand-btn">⤢</button>
            <button type="button" class="tv-icon-btn" id="tv-close-btn">×</button>
          </div>
        </div>
        <div class="tv-voice-strip">
          <select id="tv-ui-lang" class="tv-lang-select">${UI_LANGS.map((l) => `<option value="${l.code}">${esc(l.label)}</option>`).join("")}</select>
          <select id="tv-quick-voice">
            <option value="kn-IN-SapnaNeural">ಸಪ್ನಾ (F)</option>
            <option value="kn-IN-GaganNeural">ಗಗನ್ (M)</option>
          </select>
          <label><input type="checkbox" id="tv-autospeak-toggle" /> <span id="tv-autospeak-lbl"></span></label>
          <span class="tv-tts-badge" id="tv-tts-badge">Edge-TTS</span>
        </div>
        <div class="tv-chat-tabs">
          <button type="button" class="tv-chat-tab active" data-tab="chat" id="tv-tab-btn-chat"></button>
          <button type="button" class="tv-chat-tab" data-tab="memory" id="tv-tab-btn-memory"></button>
        </div>
        <div class="tv-tab-body active" id="tv-tab-chat">
          <div class="tv-chat-messages" id="tv-chat-messages"></div>
          <div class="tv-quick-chips" id="tv-quick-chips"></div>
          <form class="tv-chat-input-bar" id="tv-chat-form">
            <input type="text" id="tv-chat-input" autocomplete="off" />
            <button type="submit" class="tv-send-btn" id="tv-send-btn"></button>
          </form>
        </div>
        <div class="tv-tab-body" id="tv-tab-memory">
          <div class="tv-form-scroll">
            <div class="tv-section-box">
              <h4 id="tv-mem-words-hdr"></h4>
              <div class="tv-field"><input type="text" id="tv-mem-search" /></div>
              <div id="tv-mem-words-list" style="display:flex;flex-direction:column;gap:6px;"></div>
            </div>
            <div class="tv-section-box">
              <h4 id="tv-mem-notes-hdr"></h4>
              <form id="tv-mem-note-form" style="display:flex;gap:5px;">
                <input type="text" id="tv-mem-note-input" style="flex:1;border:1px solid #94a3b8;border-radius:6px;padding:6px 8px;font-size:0.82rem;" />
                <button type="submit" class="tv-mini-btn primary" id="tv-mem-note-btn"></button>
              </form>
              <div id="tv-mem-notes-list" style="display:flex;flex-direction:column;gap:5px;"></div>
            </div>
          </div>
        </div>
      </aside>`;
    document.body.appendChild(root);

    function render() {
      const mem = window.KannadaAssistant.getMemory();
      const meta = UI_LANGS.find((l) => l.code === mem.uiLang) || UI_LANGS[0];
      document.getElementById("tv-chat-panel").setAttribute("dir", meta.dir);
      document.getElementById("tv-ui-lang").value = meta.code;
      document.getElementById("tv-launcher-text").textContent = t("launcher");
      document.getElementById("tv-hdr-title").textContent = mem.userName ? `${t("title")} · ${mem.userName}` : t("title");
      document.getElementById("tv-hdr-sub").textContent = t("sub");
      document.getElementById("tv-clear-btn").textContent = t("clear");
      document.getElementById("tv-autospeak-lbl").textContent = t("auto");
      document.getElementById("tv-tab-btn-chat").textContent = `💬 ${t("tabChat")}`;
      document.getElementById("tv-tab-btn-memory").textContent = `🧠 ${t("tabMem")} (${mem.savedWords.length + mem.facts.length})`;
      document.getElementById("tv-chat-input").placeholder = t("ph");
      document.getElementById("tv-send-btn").textContent = t("send");
      document.getElementById("tv-quick-chips").innerHTML = t("chips").map((c) => `<button type="button" class="tv-chip" data-q="${esc(c)}">${esc(c)}</button>`).join("");
      document.getElementById("tv-mem-words-hdr").textContent = `${t("wordsHdr")} (${mem.savedWords.length})`;
      document.getElementById("tv-mem-search").placeholder = t("search");
      document.getElementById("tv-mem-notes-hdr").textContent = `${t("notesHdr")} (${mem.facts.length})`;
      document.getElementById("tv-mem-note-input").placeholder = t("addNote");
      document.getElementById("tv-mem-note-btn").textContent = t("add");

      const box = document.getElementById("tv-chat-messages");
      const welcome = `<div class="tv-msg bot"><div class="tv-msg-meta"><span class="tv-pill mem">${esc(t("launcher"))}</span></div><div style="font-size:0.84rem;">${esc(t("welcome"))}</div></div>`;
      const body = mem.history.map((m) => {
        if (m.role === "user") return `<div class="tv-msg user">${esc(m.text)}</div>`;
        const isSaved = mem.savedWords.some((w) => w.telugu === m.telugu);
        const dial = m.dialects ? `<div class="tv-dialects-box"><div class="tv-dialects-title">${esc(t("dialects"))}</div>` +
          [["mysuru", "d1"], ["uttara", "d2"], ["karavali", "d3"], ["malnad", "d4"]].map(([k, lk]) => m.dialects[k] ? `<div class="tv-dialect-row"><span><strong>${esc(t(lk))}:</strong> <span class="telugu-inline">${esc(m.dialects[k])}</span></span><button type="button" class="tv-dialect-play" data-speak-d="${esc(m.dialects[k])}">▶</button></div>` : "").join("") + `</div>` : "";
        return `<div class="tv-msg bot">
          <div class="tv-msg-meta"><span class="tv-pill lang">${esc(m.lang?.name || "Auto")} → ಕನ್ನಡ</span>${m.engine ? `<span class="tv-pill ai">✨ ${esc(m.engine)}</span>` : ""}</div>
          <div class="tv-meaning-label">${esc(t("lbl"))}</div>
          <div class="tv-msg-telugu">${esc(m.telugu)}</div>
          ${m.englishMeaning ? `<div class="tv-msg-en"><strong>${esc(t("enLbl"))}:</strong> ${esc(m.englishMeaning)}</div>` : ""}
          ${m.note ? `<div class="tv-msg-note">${esc(m.note)}</div>` : ""}${dial}
          <div class="tv-msg-actions">
            <button type="button" class="tv-mini-btn primary" data-play="${esc(m.id)}">▶ ${esc(t("play"))}</button>
            <button type="button" class="tv-mini-btn" data-slow="${esc(m.id)}">${esc(t("slow"))}</button>
            <button type="button" class="tv-mini-btn" data-dl="${esc(m.id)}">⬇ ${esc(t("mp3"))}</button>
            <button type="button" class="tv-mini-btn ${isSaved ? "saved" : ""}" data-sv="${esc(m.id)}">${isSaved ? "✓ " + esc(t("saved")) : "★ " + esc(t("save"))}</button>
            <button type="button" class="tv-mini-btn" data-cp="${esc(m.id)}">${esc(t("copy"))}</button>
          </div></div>`;
      }).join("");
      box.innerHTML = welcome + body + (isThinking ? `<div class="tv-msg bot">⏳ ${esc(t("thinking"))}</div>` : "");
      box.scrollTop = box.scrollHeight;

      const words = memQ ? mem.savedWords.filter((w) => (w.telugu + (w.source || "")).toLowerCase().includes(memQ.toLowerCase())) : mem.savedWords;
      document.getElementById("tv-mem-words-list").innerHTML = words.length ? words.map((w) => `<div class="tv-mem-item ${w.mastered ? "mastered" : ""}"><div class="tv-mem-telugu">${esc(w.telugu)}</div><div style="font-size:0.74rem;color:#475569;">${esc(w.source || "")}</div><div style="display:flex;gap:4px;"><button type="button" class="tv-mini-btn primary" data-wp="${esc(w.id)}">▶ ${esc(t("play"))}</button><button type="button" class="tv-mini-btn" data-wt="${esc(w.id)}">✓ ${esc(t("done"))}</button><button type="button" class="tv-mini-btn danger" data-wd="${esc(w.id)}">${esc(t("del"))}</button></div></div>`).join("") : `<div style="font-size:0.78rem;color:#64748b;">${esc(t("emptyW"))}</div>`;
      document.getElementById("tv-mem-notes-list").innerHTML = mem.facts.length ? mem.facts.map((f) => `<div class="tv-mem-item" style="flex-direction:row;justify-content:space-between;"><span>${esc(f.text)}</span><button type="button" class="tv-mini-btn danger" data-fd="${esc(f.id)}">×</button></div>`).join("") : `<div style="font-size:0.78rem;color:#64748b;">${esc(t("emptyN"))}</div>`;
    }

    async function send(q) {
      const text = String(q || "").trim();
      if (!text || isThinking) return;
      window.KannadaAssistant.saveHistoryItem({ id: `u_${Date.now()}`, role: "user", text });
      isThinking = true; render();
      const res = await window.KannadaAssistant.askAsync(text);
      isThinking = false;
      const msg = { id: `b_${Date.now()}`, role: "bot", ...res, source: res.source || text };
      window.KannadaAssistant.saveHistoryItem(msg);
      render();
      if (window.EdgeTTSPlayer && window.EdgeTTSPlayer.getPrefs().autoSpeak) window.EdgeTTSPlayer.speak(msg.ttsText || msg.telugu);
    }

    const prefs = window.EdgeTTSPlayer.getPrefs();
    document.getElementById("tv-quick-voice").value = prefs.voice;
    document.getElementById("tv-autospeak-toggle").checked = Boolean(prefs.autoSpeak);
    document.getElementById("tv-chat-launcher").onclick = () => { isOpen = !isOpen; document.getElementById("tv-chat-panel").classList.toggle("open", isOpen); document.body.classList.toggle("tv-chat-mobile-open", isOpen && window.innerWidth <= 640); if (isOpen) render(); };
    document.getElementById("tv-close-btn").onclick = () => { isOpen = false; document.getElementById("tv-chat-panel").classList.remove("open"); document.body.classList.remove("tv-chat-mobile-open"); };
    document.getElementById("tv-expand-btn").onclick = () => document.getElementById("tv-chat-panel").classList.toggle("expanded");
    document.getElementById("tv-clear-btn").onclick = () => { window.KannadaAssistant.clearHistory(); render(); };
    document.getElementById("tv-ui-lang").onchange = (e) => { window.KannadaAssistant.updateMemory({ uiLang: e.target.value }); render(); };
    document.getElementById("tv-quick-voice").onchange = (e) => window.EdgeTTSPlayer.setPrefs({ voice: e.target.value });
    document.getElementById("tv-autospeak-toggle").onchange = (e) => window.EdgeTTSPlayer.setPrefs({ autoSpeak: e.target.checked });
    document.querySelectorAll(".tv-chat-tab").forEach((b) => b.onclick = () => { document.querySelectorAll(".tv-chat-tab").forEach((x) => x.classList.toggle("active", x === b)); document.querySelectorAll(".tv-tab-body").forEach((y) => y.classList.toggle("active", y.id === `tv-tab-${b.dataset.tab}`)); });
    document.getElementById("tv-chat-form").onsubmit = (e) => { e.preventDefault(); const i = document.getElementById("tv-chat-input"); const v = i.value; i.value = ""; send(v); };
    document.getElementById("tv-mem-search").oninput = (e) => { memQ = e.target.value; render(); };
    document.getElementById("tv-mem-note-form").onsubmit = (e) => { e.preventDefault(); const i = document.getElementById("tv-mem-note-input"); if (i.value.trim()) { window.KannadaAssistant.addFact(i.value.trim()); i.value = ""; render(); } };
    document.getElementById("tv-chat-panel").onclick = async (e) => {
      const mem = window.KannadaAssistant.getMemory();
      const q = e.target.closest("[data-q]"); if (q) return send(q.dataset.q);
      const sd = e.target.closest("[data-speak-d]"); if (sd) return window.EdgeTTSPlayer.speak(sd.dataset.speakD, { triggerBtn: sd });
      const pl = e.target.closest("[data-play]"); if (pl) { const m = mem.history.find((x) => x.id === pl.dataset.play); if (m) window.EdgeTTSPlayer.speak(m.ttsText || m.telugu, { triggerBtn: pl }); return; }
      const sl = e.target.closest("[data-slow]"); if (sl) { const m = mem.history.find((x) => x.id === sl.dataset.slow); if (m) window.EdgeTTSPlayer.speak(m.ttsText || m.telugu, { rate: "-25%", triggerBtn: sl }); return; }
      const dl = e.target.closest("[data-dl]"); if (dl) { const m = mem.history.find((x) => x.id === dl.dataset.dl); if (m) window.EdgeTTSPlayer.downloadMp3(m.ttsText || m.telugu); return; }
      const sv = e.target.closest("[data-sv]"); if (sv) { const m = mem.history.find((x) => x.id === sv.dataset.sv); if (m) { window.KannadaAssistant.saveWord({ source: m.source, telugu: m.telugu }); render(); } return; }
      const cp = e.target.closest("[data-cp]"); if (cp) { const m = mem.history.find((x) => x.id === cp.dataset.cp); if (m && navigator.clipboard) { await navigator.clipboard.writeText(m.telugu); cp.textContent = "✓"; setTimeout(() => render(), 900); } return; }
      const wp = e.target.closest("[data-wp]"); if (wp) { const w = mem.savedWords.find((x) => x.id === wp.dataset.wp); if (w) window.EdgeTTSPlayer.speak(w.telugu); return; }
      const wt = e.target.closest("[data-wt]"); if (wt) { window.KannadaAssistant.toggleWordMastered(wt.dataset.wt); render(); return; }
      const wd = e.target.closest("[data-wd]"); if (wd) { window.KannadaAssistant.deleteWord(wd.dataset.wd); render(); return; }
      const fd = e.target.closest("[data-fd]"); if (fd) { window.KannadaAssistant.deleteFact(fd.dataset.fd); render(); }
    };
    window.EdgeTTSPlayer.onState((ev) => {
      if (ev.type === "health") {
        const badge = document.getElementById("tv-tts-badge"), dot = document.getElementById("tv-launcher-dot");
        badge.textContent = ev.online ? "Edge-TTS ✓" : "Offline";
        badge.className = `tv-tts-badge ${ev.online ? "online" : "fallback"}`;
        dot.className = `tv-chat-status-dot ${ev.online ? "online" : "fallback"}`;
      }
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
