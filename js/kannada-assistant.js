/* ==========================================================================
   Karnataka Vaibhavam — Multilingual Kannada Assistant & Memory Engine
   NO RAG. Pure assistant + persistent memory + 4 regional Kannada dialects
   (Old Mysuru, Uttara Karnataka, Karavali, Malnad/Kodagu)
   + English -> Kannada SOV Grammar Engine + Phonetic Transliterator (0 English leak!)
   ========================================================================== */

(function () {
  "use strict";

  const MEMORY_KEY = "kannada_assistant_memory_v1";
  const DEFAULT_MEMORY = {
    uiLang: "en",
    userName: "",
    preferredRegister: "polite",
    facts: [],
    savedWords: [],
    history: [],
    lastContext: null,
  };

  let memory = (() => {
    try {
      const p = JSON.parse(localStorage.getItem(MEMORY_KEY) || "null");
      return p ? { ...DEFAULT_MEMORY, ...p, facts: Array.isArray(p.facts) ? p.facts : [], savedWords: Array.isArray(p.savedWords) ? p.savedWords : [], history: Array.isArray(p.history) ? p.history.slice(-40) : [] } : structuredClone(DEFAULT_MEMORY);
    } catch (_) { return { ...DEFAULT_MEMORY, facts: [], savedWords: [], history: [] }; }
  })();

  function saveMemory() {
    try { memory.history = memory.history.slice(-40); localStorage.setItem(MEMORY_KEY, JSON.stringify(memory)); } catch (_) {}
  }

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFKC").replace(/[.,!?;:"'()\[\]{}<>\/\\|@#$%^*+=_~`।॥—–·•]/g, " ").replace(/\s+/g, " ").trim();
  }

  const REGIONAL_DIALECTS = [
    { region: "Old Mysuru Kannada", keys: ["ಸಖತ್ತಾಗಿದೆ", "sakhattagide", "sakath", "ಸಖತ್"], kn: "ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!", en: "It is awesome!", dialects: { mysuru: "ಸಖತ್ತಾಗಿದೆ!", uttara: "ಭಾರಿ ಐತಿ!", karavali: "ಭಾರಿ ಲಾಯಕ್ ಉಂಡು!", malnad: "ಭಾರಿ ಚಂದ!" }, note: "Iconic Mysuru/Bengaluru expression of delight." },
    { region: "Uttara Karnataka Kannada", keys: ["ಹೆಂಗದೀರಿ", "hengadiri", "hengidi"], kn: "ನೀವು ಹೇಗಿದ್ದೀರಾ?", en: "How are you?", dialects: { mysuru: "ಹೇಗಿದ್ದೀರಾ?", uttara: "ಹೆಂಗದೀರಿ?", karavali: "ಎಂಚ ಉಲ್ಲರ್?", malnad: "ಎಂತಾ ಸಮಾಚಾರ?" }, note: "Warm North Karnataka greeting." },
    { region: "Uttara Karnataka Kannada", keys: ["ಭಾರಿ ಐತಿ", "bhari aiti", "ಐತಿ"], kn: "ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ / ಇದೆ", en: "It is super / very good!", dialects: { mysuru: "ಸಖತ್ತಾಗಿದೆ!", uttara: "ಭಾರಿ ಐತಿ!", karavali: "ಭಾರಿ ಲಾಯಕ್ ಉಂಡು!", malnad: "ಭಾರಿ ಚಂದ!" }, note: "'ಐತಿ' means 'is' across Uttara Karnataka." },
    { region: "Karavali", keys: ["ಎಂಚ ಉಲ್ಲರ್", "encha ullar", "ಲಾಯಕ್"], kn: "ಹೇಗಿದ್ದೀರಾ? / ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ", en: "How are you? / Very nice!", dialects: { mysuru: "ಹೇಗಿದ್ದೀರಾ?", uttara: "ಹೆಂಗದೀರಿ?", karavali: "ಎಂಚ ಉಲ್ಲರ್?", malnad: "ಎಂತಾ ಸಮಾಚಾರ?" }, note: "Popular coastal Tulunadu greeting." },
    { region: "Malnad Kannada", keys: ["ಎಂತಾ ಸಮಾಚಾರ", "enta samachara", "ಭಾರಿ ಚಂದ"], kn: "ಏನು ವಿಶೇಷ? / ತುಂಬಾ ಸುಂದರ!", en: "What's the news? / Very lovely!", dialects: { mysuru: "ಏನು ವಿಶೇಷ?", uttara: "ಏನೈತಿ ವಿಶೇಷ?", karavali: "ಎಂಚ ಸಮಾಚಾರ?", malnad: "ಎಂತಾ ಸಮಾಚಾರ?" }, note: "Friendly Malnad/Kodagu cadence." },
  ];

  const PHRASES = [
    { match: ["hello", "hi", "hey", "namaste", "namaskara", "namaskaram", "vanakkam", "salam", "नमस्ते", "వணக்கம்", "నమస్కారం", "നമസ്കാരം", "নমস্কার", "سلام", "ನಮಸ್ಕಾರ"], polite: "ನಮಸ್ಕಾರ!", spoken: "ನಮಸ್ಕಾರ!", formal: "ನಮಸ್ಕಾರಗಳು! ತಮಗೆ ಶುಭವಾಗಲಿ.", roman: "Namaskāra!", en: "Hello / Respectful greeting", dialects: { mysuru: "ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಾ?", uttara: "ನಮಸ್ಕಾರ್ರೀ, ಹೆಂಗದೀರಿ?", karavali: "ನಮಸ್ಕಾರ, ಎಂಚ ಉಲ್ಲರ್?", malnad: "ನಮಸ್ಕಾರ, ಚೆನ್ನಾಗಿದ್ದೀರಾ?" }, note: "Universal respectful Kannada greeting." },
    { match: ["good morning", "suprabhat", "सुप्रभात", "ಶುಭೋದಯ"], polite: "ಶುಭೋದಯ!", spoken: "ಶುಭೋದಯ!", formal: "ಶುಭೋದಯ. ಈ ದಿನ ತಮಗೆ ಶುಭಪ್ರದವಾಗಲಿ.", roman: "Śubhōdaya!", en: "Good morning", note: "Warm morning greeting." },
    { match: ["good night", "shubh ratri", "शुभ रात्रि", "ಶುಭ ರಾತ್ರಿ"], polite: "ಶುಭ ರಾತ್ರಿ!", spoken: "ಶುಭ ರಾತ್ರಿ!", formal: "ಶುಭ ರಾತ್ರಿ. ಸುಖನಿದ್ರೆ ಬರಲಿ.", roman: "Śubha rātri!", en: "Good night", note: "Peaceful night wish." },
    { match: ["how are you", "kaise ho", "aap kaise hain", "eppadi irukeenga", "ela unnaru", "कैसे हो", "आप कैसे हैं", "ఎలా ఉన్నారు", "எப்படி இருக்கிறீர்கள்", "آپ کیسے ہیں", "ಹೇಗಿದ್ದೀರಾ"], polite: "ನೀವು ಹೇಗಿದ್ದೀರಾ?", spoken: "ಹೇಗಿದ್ದೀಯಾ?", formal: "ತಾವು ಕ್ಷೇಮವಾಗಿರುವಿರಾ?", roman: "Nīvu hēgiddīrā?", en: "How are you?", dialects: { mysuru: "ಹೇಗಿದ್ದೀರಾ?", uttara: "ಹೆಂಗದೀರಿ?", karavali: "ಎಂಚ ಉಲ್ಲರ್?", malnad: "ಎಂತಾ ಸಮಾಚಾರ?" }, note: "Polite 'ನೀವು' + 'ಹೇಗಿದ್ದೀರಾ?'." },
    { match: ["i am fine", "i am good", "main theek hoon", "मैं ठीक हूँ", "నేను బాగున్నాను", "ಚೆನ್ನಾಗಿದ್ದೇನೆ"], polite: "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದಗಳು!", spoken: "ನಾನು ಚೆನ್ನಾಗಿದ್ದೀನಿ!", formal: "ನಾನು ಕ್ಷೇಮವಾಗಿದ್ದೇನೆ.", roman: "Nānu chennāgiddēne!", en: "I am fine / doing well", note: "Gender-neutral first person." },
    { match: ["thank you", "thanks", "dhanyavaad", "shukriya", "nandri", "धन्यवाद", "ధన్యవాదాలు", "நன்றி", "شکریہ", "ಧನ್ಯವಾದಗಳು"], polite: "ತುಂಬಾ ಧನ್ಯವಾದಗಳು!", spoken: "ಧನ್ಯವಾದಗಳು!", formal: "ತಮಗೆ ಹೃತ್ಪೂರ್ವಕ ಧನ್ಯವಾದಗಳು.", roman: "Tumbā dhanyavādagaḷu!", en: "Thank you very much", note: "Warm gratitude expression." },
    { match: ["sorry", "excuse me", "maaf kijiye", "माफ़ कीजिए", "క్షమించండి", "மன்னிக்கவும்", "ಕ್ಷಮಿಸಿ"], polite: "ದಯವಿಟ್ಟು ಕ್ಷಮಿಸಿ.", spoken: "ಕ್ಷಮಿಸಿ!", formal: "ದಯಮಾಡಿ ಮನ್ನಿಸಿರಿ.", roman: "Dayaviṭṭu kṣamisi.", en: "Sorry / Excuse me", note: "Polite apology or attention getter." },
    { match: ["what you had", "what did you have", "what did you eat", "आपने क्या खाया", "మీరు ఏం తిన్నారు", "என்ன சாப்பிட்டீர்கள்", "ಏನು ತಿಂದಿರಿ"], polite: "ನೀವು ಏನು ತಿಂದಿರಿ? / ಏನು ಊಟ ಮಾಡಿದ್ರಿ?", spoken: "ಏನ್ ತಿಂದೆ?", formal: "ತಾವು ಏನನ್ನು ಭೋಜನ ಮಾಡಿದಿರಿ?", roman: "Nīvu ēnu tindiri?", en: "What did you eat / have?", dialects: { mysuru: "ಏನು ಊಟ ಮಾಡಿದ್ರಿ?", uttara: "ಏನು ಉಂಡ್ರಿ?", karavali: "ಏನು ಒಣಸ್ ಮಾಡಿದ್ರಿ?", malnad: "ಎಂತಾ ಊಟ ಮಾಡಿದ್ರಿ?" }, note: "Natural Kannada way to ask what someone ate." },
    { match: ["did you eat", "have you eaten", "had lunch", "had breakfast", "खाना खाया", "తిన్నారా", "tinnara", "uta ayta", "ಊಟ ಆಯ್ತಾ"], polite: "ನೀವು ಊಟ ಮಾಡಿದ್ರಾ? ಊಟ ಆಯ್ತಾ?", spoken: "ಊಟ ಆಯ್ತಾ?", formal: "ತಾವು ಭೋಜನ ಮಾಡಿದಿರಾ?", roman: "Ūṭa āytā?", en: "Did you eat / have your meal?", dialects: { mysuru: "ಊಟ ಆಯ್ತಾ?", uttara: "ಉಂಡ್ರಾ?", karavali: "ವನಸ್ ಆಯ್ತಾ?", malnad: "ಊಟ ಆಯ್ತಾ?" }, note: "Warmest everyday Kannada check-in." },
    { match: ["what are you doing", "क्या कर रहे हो", "em chestunnavu", "ಏನು ಮಾಡುತ್ತಿದ್ದೀರಾ"], polite: "ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಾ?", spoken: "ಏನ್ ಮಾಡ್ತಿದ್ದೀಯಾ?", formal: "ತಾವು ಏನು ಮಾಡುತ್ತಿರುವಿರಿ?", roman: "Nīvu ēnu māḍuttiddīrā?", en: "What are you doing?", note: "Everyday conversation." },
    { match: ["water", "give me water", "paani", "पानी", "నీళ్ళు", "தண்ணீர்", "ನೀರು"], polite: "ದಯವಿಟ್ಟು ಕುಡಿಯುವ ನೀರು ಕೊಡಿ.", spoken: "ಸ್ವಲ್ಪ ನೀರು ಕೊಡು.", formal: "ದಯವಿಟ್ಟು ಪಾನೀಯ ಜಲವನ್ನು ನೀಡಿರಿ.", roman: "Dayaviṭṭu nīru koḍi.", en: "Please give water", note: "ನೀರು = water." },
    { match: ["food", "i am hungry", "khana", "खाना", "భోజనం", "உணவு", "ಊಟ"], polite: "ನನಗೆ ಹಸಿವಾಗಿದೆ. ಊಟ ಬೇಕು.", spoken: "ಹಸಿವಾಗಿದೆ, ಊಟ ಮಾಡೋಣ.", formal: "ನನಗೆ ಕ್ಷುಧೆಯಾಗಿದೆ.", roman: "Nanage hasivāgide.", en: "I am hungry / Food", note: "ಹಸಿವು = hunger; ಊಟ = meal." },
    { match: ["yes", "haan", "हाँ", "అవును", "ஆம்", "ಹೌದು"], polite: "ಹೌದು!", spoken: "ಹೌದು!", formal: "ಹೌದು, ನಿಜ.", roman: "Haudu!", en: "Yes", note: "Affirmative reply." },
    { match: ["no", "nahi", "नहीं", "కాదు", "இல்லை", "ಇಲ್ಲ"], polite: "ಇಲ್ಲ / ಅಲ್ಲ.", spoken: "ಇಲ್ಲ.", formal: "ಅದು ಅಲ್ಲ.", roman: "Illa / Alla.", en: "No", note: "ಇಲ್ಲ = not there; ಅಲ್ಲ = not that." },
    { match: ["bye", "goodbye", "see you later", "फिर मिलेंगे", "మళ్ళీ కలుద్దాం", "ಮತ್ತೆ ಸಿಗೋಣ"], polite: "ಮತ್ತೆ ಸಿಗೋಣ!", spoken: "ಬರ್ತೀನಿ, ಮತ್ತೆ ಸಿಗೋಣ!", formal: "ಪುನಃ ಭೇಟಿಯಾಗೋಣ.", roman: "Matte sigōṇa!", en: "See you again / Bye", note: "Warm Kannada farewell." },
  ];

  const WORD_DICT = {
    i: "ನಾನು", me: "ನನಗೆ", my: "ನನ್ನ", we: "ನಾವು", our: "ನಮ್ಮ", you: "ನೀವು", your: "ನಿಮ್ಮ",
    he: "ಅವರು", she: "ಅವರು", they: "ಅವರು", this: "ಇದು", that: "ಅದು", here: "ಇಲ್ಲಿ", there: "ಅಲ್ಲಿ",
    what: "ಏನು", where: "ಎಲ್ಲಿ", when: "ಯಾವಾಗ", why: "ಯಾಕೆ", who: "ಯಾರು", how: "ಹೇಗೆ",
    from: "ಇಂದ", to: "ಗೆ", in: "ಅಲ್ಲಿ", on: "ಮೇಲೆ", at: "ಹತ್ತಿರ", with: "ಜೊತೆ", about: "ಬಗ್ಗೆ",
    for: "ಗಾಗಿ", and: "ಮತ್ತು", or: "ಅಥವಾ", but: "ಆದರೆ", very: "ತುಂಬಾ", good: "ಒಳ್ಳೆಯ", bad: "ಕೆಟ್ಟ",
    beautiful: "ಸುಂದರ", happy: "ಸಂತೋಷ", water: "ನೀರು", food: "ಊಟ", rice: "ಅನ್ನ", coffee: "ಕಾಫಿ",
    tea: "ಚಹಾ", milk: "ಹಾಲು", home: "ಮನೆ", house: "ಮನೆ", office: "ಆಫೀಸು", temple: "ದೇವಸ್ಥಾನ",
    palace: "ಅರಮನೆ", fort: "ಕೋಟೆ", city: "ನಗರ", village: "ಊರು", friend: "ಗೆಳೆಯ", mother: "ಅಮ್ಮ",
    father: "ಅಪ್ಪ", language: "ಭಾಷೆ", kannada: "ಕನ್ನಡ", telugu: "ತೆಲುಗು", hindi: "ಹಿಂದಿ", english: "ಇಂಗ್ಲಿಷ್",
    india: "ಭಾರತ", karnataka: "ಕರ್ನಾಟಕ", bengaluru: "ಬೆಂಗಳೂರು", bangalore: "ಬೆಂಗಳೂರು", mysuru: "ಮೈಸೂರು",
    mysore: "ಮೈಸೂರು", delhi: "ದೆಹಲಿ", mumbai: "ಮುಂಬೈ", hyderabad: "ಹೈದರಾಬಾದ್", chennai: "ಚೆನ್ನೈ",
    hampi: "ಹಂಪಿ", belur: "ಬೇಲೂರು", udupi: "ಉಡುಪಿ", mangalore: "ಮಂಗಳೂರು", mangaluru: "ಮಂಗಳೂರು",
    hubballi: "ಹುಬ್ಬಳ್ಳಿ", dharwad: "ಧಾರವಾಡ", vijayapura: "ವಿಜಯಪುರ", badami: "ಬಾದಾಮಿ",
    came: "ಬಂದಿದ್ದೇನೆ", went: "ಹೋದೆ", going: "ಹೋಗುತ್ತಿದ್ದೇನೆ", ate: "ತಿಂದೆ", had: "ತಿಂದಿರಿ",
    drank: "ಕುಡಿದೆ", yesterday: "ನಿನ್ನೆ", today: "ಇವತ್ತು", tomorrow: "ನಾಳೆ", now: "ಈಗ", time: "ಸಮಯ",
    morning: "ಬೆಳಿಗ್ಗೆ", evening: "ಸಂಜೆ", night: "ರಾತ್ರಿ", love: "ಪ್ರೀತಿ", like: "ಇಷ್ಟ", want: "ಬೇಕು",
    need: "ಅವಶ್ಯಕತೆ", know: "ಗೊತ್ತು", learn: "ಕಲಿಯುತ್ತಿದ್ದೇನೆ", speak: "ಮಾತನಾಡುತ್ತೇನೆ",
    work: "ಕೆಲಸ", money: "ಹಣ", book: "ಪುಸ್ತಕ", peace: "ಶಾಂತಿ", health: "ಆರೋಗ್ಯ", festival: "ಹಬ್ಬ",
    google: "ಗೂಗಲ್", microsoft: "మైಕ್ರೋಸಾಫ್ಟ್".replace("మై", "ಮೈ"), seattle: "ಸಿಯಾಟಲ್",
  };

  const LETTERS_KN = { a:"ಎ", b:"ಬಿ", c:"ಸಿ", d:"ಡಿ", e:"ಇ", f:"ಎಫ್", g:"ಜಿ", h:"ಎಚ್", i:"ಐ", j:"ಜೆ", k:"ಕೆ", l:"ಎಲ್", m:"ಎಂ", n:"ಎನ್", o:"ಓ", p:"ಪಿ", q:"ಕ್ಯೂ", r:"ಆರ್", s:"ಎಸ್", t:"ಟಿ", u:"ಯು", v:"ವಿ", w:"ಡಬ್ಲ್ಯು", x:"ಎಕ್ಸ್", y:"ವೈ", z:"ಝೆಡ್" };
  const CONS_KN = [["sh","ಶ"],["ch","ಚ"],["kh","ಖ"],["gh","ಘ"],["th","ಥ"],["dh","ಧ"],["ph","ಫ"],["bh","ಭ"],["b","ಬ"],["c","ಕ"],["d","ಡ"],["f","ಫ"],["g","ಗ"],["h","ಹ"],["j","ಜ"],["k","ಕ"],["l","ಲ"],["m","ಮ"],["n","ನ"],["p","ಪ"],["r","ರ"],["s","ಸ"],["t","ಟ"],["v","ವ"],["w","ವ"],["y","ಯ"],["z","ಜ"]];
  const VI_KN = [["aa","ಆ"],["ee","ಈ"],["oo","ಊ"],["ai","ಐ"],["au","ಔ"],["a","ಅ"],["e","ಎ"],["i","ಇ"],["o","ಒ"],["u","ಉ"]];
  const VS_KN = [["aa","ಾ"],["ee","ೀ"],["oo","ೂ"],["ai","ೈ"],["au","ೌ"],["a","ಾ"],["e","ೆ"],["i","ಿ"],["o","ೊ"],["u","ು"]];

  function enToKnScript(raw) {
    const w = String(raw || "").toLowerCase().replace(/[^a-z]/g, "");
    if (!w) return raw;
    if (w.length === 1 && LETTERS_KN[w]) return LETTERS_KN[w];
    let i = 0, out = "", prevC = false;
    while (i < w.length) {
      let mv = null;
      for (const [p, k] of (prevC ? VS_KN : VI_KN)) {
        if (w.startsWith(p, i)) { mv = { p, k: (prevC && p === "a" && i + 1 < w.length) ? "" : k }; break; }
      }
      if (mv) { out += mv.k; i += mv.p.length; prevC = false; continue; }
      let mc = null;
      for (const [p, k] of CONS_KN) { if (w.startsWith(p, i)) { mc = { p, k }; break; } }
      if (mc) { out += (prevC ? "್" : "") + mc.k; i += mc.p.length; prevC = true; continue; }
      i += 1;
    }
    if (prevC && w.length > 2) out += "್";
    return out || raw;
  }

  function trPhraseKn(str) {
    const n = norm(str).replace(/^(the|a|an)\s+/, "");
    if (WORD_DICT[n]) return WORD_DICT[n];
    return n.split(/\s+/).filter(Boolean).map((w) => WORD_DICT[w] || (/^[a-z]+$/.test(w) ? enToKnScript(w) : w)).join(" ");
  }

  function detectLang(text) {
    const s = String(text || "").trim();
    if (/[\u0C80-\u0CFF]/.test(s)) return { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" };
    if (/[\u0900-\u097F]/.test(s)) return { code: "hi", name: "Hindi", native: "हिन्दी" };
    if (/[\u0C00-\u0C7F]/.test(s)) return { code: "te", name: "Telugu", native: "తెలుగు" };
    if (/[\u0B80-\u0BFF]/.test(s)) return { code: "ta", name: "Tamil", native: "தமிழ்" };
    if (/[\u0D00-\u0D7F]/.test(s)) return { code: "ml", name: "Malayalam", native: "മലയാളം" };
    if (/[\u0980-\u09FF]/.test(s)) return { code: "bn", name: "Bengali", native: "বাংলা" };
    if (/[\u0600-\u06FF]/.test(s)) return { code: "ur", name: "Urdu", native: "اردو" };
    return { code: "en", name: "English", native: "English" };
  }

  function sovTranslateKn(raw) {
    const c = String(raw || "").trim().replace(/[.!?]+$/, "");
    let m;
    if ((m = c.match(/^(i|we|he|she|they)\s+(?:came|am|is|are)\s+from\s+(.+)$/i))) {
      const s = m[1].toLowerCase();
      const subj = s === "i" ? "ನಾನು" : s === "we" ? "మేము".replace("మేము", "ನಾವು") : s === "she" ? "ಅವರು" : s === "he" ? "ಅವರು" : "ಅವರು";
      const verb = s === "i" ? "ಬಂದಿದ್ದೇನೆ" : s === "we" ? "ಬಂದಿದ್ದೇವೆ" : "ಬಂದಿದ್ದಾರೆ";
      const pl = trPhraseKn(m[2]);
      return {
        source: c, lang: detectLang(c), matched: "grammar-sov",
        telugu: `${subj} ${pl} ಇಂದ ${verb}.`,
        englishMeaning: c,
        polite: `${subj} ${pl} ಇಂದ ${verb}.`,
        spoken: `${subj} ${pl} ಇಂದ ಬಂದೆ.`,
        formal: `${subj} ${pl} ನಗರದಿಂದ ಆಗಮಿಸಿದ್ದೇನೆ.`,
        dialects: {
          mysuru: `${subj} ${pl} ಇಂದ ${verb}.`,
          uttara: `${subj} ${pl} ನಿಂದ ಬಂದೀನಿ.`,
          karavali: `${subj} ${pl} ಇಂದ ಬೈದೆ.`,
          malnad: `${subj} ${pl} ಇಂದ ${verb}.`,
        },
        note: "True Kannada SOV word order (zero English leak).",
        breakdown: [{ source: m[1], telugu: subj }, { source: m[2], telugu: pl }, { source: "from", telugu: "ಇಂದ" }, { source: "came", telugu: verb }],
      };
    }
    if ((m = c.match(/^(i|we)\s+(?:went to|am going to)\s+(.+)$/i))) {
      const subj = m[1].toLowerCase() === "i" ? "ನಾನು" : "ನಾವು";
      const isPast = /went/i.test(c);
      const v = isPast ? (subj === "ನಾನು" ? "ಹೋದೆ" : "ಹೋದೆವು") : (subj === "ನಾನು" ? "ಹೋಗುತ್ತಿದ್ದೇನೆ" : "ಹೋಗುತ್ತಿದ್ದೇವೆ");
      const pl = trPhraseKn(m[2]);
      return { source: c, lang: detectLang(c), matched: "grammar-sov", telugu: `${subj} ${pl} ಗೆ ${v}.`, englishMeaning: c, polite: `${subj} ${pl} ಗೆ ${v}.`, spoken: `${subj} ${pl} ಗೆ ಹೋಗ್ತೀನಿ.`, formal: `${subj} ${pl} ನಗರಕ್ಕೆ ತೆರಳುತ್ತಿದ್ದೇನೆ.`, note: "Kannada SOV destination (-ಗೆ).", breakdown: [] };
    }
    if ((m = c.match(/^where\s+is\s+(.+)$/i))) {
      const pl = trPhraseKn(m[1]);
      return { source: c, lang: detectLang(c), matched: "grammar-sov", telugu: `${pl} ಎಲ್ಲಿದೆ?`, englishMeaning: c, polite: `${pl} ಎಲ್ಲಿದೆ?`, spoken: `${pl} ಎಲ್ಲಿದೆ?`, formal: `${pl} ಎಲ್ಲಿ ಇದೆ?`, note: "Place + ಎಲ್ಲಿದೆ?", breakdown: [] };
    }
    if ((m = c.match(/^(i|we)\s+(?:love|like|want)\s+(.+)$/i))) {
      const d = m[1].toLowerCase() === "i" ? "ನನಗೆ" : "ನಮಗೆ";
      const v = /want/i.test(c) ? "ಬೇಕು" : "ತುಂಬಾ ಇಷ್ಟ";
      const obj = trPhraseKn(m[2]);
      return { source: c, lang: detectLang(c), matched: "grammar-sov", telugu: `${d} ${obj} ${v}.`, englishMeaning: c, polite: `${d} ${obj} ${v}.`, spoken: `${d} ${obj} ${v}.`, formal: `${d} ${obj} ${v}.`, note: "Dative Kannada construction.", breakdown: [] };
    }
    return null;
  }

  function lookupPortal(nq) {
    const pools = [
      typeof PALACES_DATA !== "undefined" ? PALACES_DATA : [],
      typeof FOOD_DATA !== "undefined" ? FOOD_DATA : [],
      typeof EVENTS_DATA !== "undefined" ? EVENTS_DATA : [],
      typeof CULTURAL_HIGHLIGHTS !== "undefined" ? CULTURAL_HIGHLIGHTS : [],
      typeof MUGGUS_DATA !== "undefined" ? MUGGUS_DATA : [],
    ];
    for (const pool of pools) {
      for (const item of pool) {
        const label = item.name || item.title || "";
        const nl = norm(label);
        if (nl && (nq === nl || (nq.length >= 5 && nl.includes(nq)))) {
          const kn = item.teluguName || item.teluguTitle || label;
          return { telugu: kn, spoken: kn, formal: kn, englishMeaning: label, roman: item.roman || "", note: item.description || item.summary || "" };
        }
      }
    }
    return null;
  }

  function ask(rawInput) {
    const input = String(rawInput || "").trim();
    const nq = norm(input);
    const lang = detectLang(input);

    // Memory commands
    const nm = input.match(/(?:my name is|call me)\s+([A-Za-z][A-Za-z\s]{1,22})/i);
    if (nm) {
      const name = nm[1].trim();
      memory.userName = name;
      memory.facts.unshift({ id: `f_${Date.now()}`, text: `Name: ${name}` });
      saveMemory();
      return { type: "memory", source: input, lang, telugu: `ನಮಸ್ಕಾರ ${name} ಅವರೇ! ನಿಮ್ಮ ಹೆಸರನ್ನು ನನ್ನ ನೆನಪಿನಲ್ಲಿ ಇಟ್ಟುಕೊಂಡಿದ್ದೇನೆ.`, englishMeaning: `Hello ${name}! I remembered your name.`, polite: `ನಮಸ್ಕಾರ ${name} ಅವರೇ!`, spoken: `ನಮಸ್ಕಾರ ${name}!`, formal: `ನಮಸ್ಕಾರಗಳು ${name} ಅವರೇ.`, note: "Saved to local Memory.", breakdown: [] };
    }
    const rm = input.match(/^(?:remember(?:\s+that)?)\s+(.{3,})$/i);
    if (rm) {
      memory.facts.unshift({ id: `f_${Date.now()}`, text: rm[1].trim() });
      saveMemory();
      return { type: "memory", source: input, lang, telugu: "ಸರಿ! ನಾನು ಇದನ್ನು ನೆನಪಿನಲ್ಲಿ ಇಟ್ಟುಕೊಂಡಿದ್ದೇನೆ.", englishMeaning: "Saved to memory!", note: `Saved: ${rm[1].trim()}`, breakdown: [] };
    }

    // 4 Regional dialects
    for (const d of REGIONAL_DIALECTS) {
      if (d.keys.some((k) => nq.includes(norm(k)))) {
        return { type: "meaning", source: input, lang: { code: "kn", name: d.region, native: d.region }, matched: "dialect", telugu: d.kn, englishMeaning: d.en, polite: d.kn, spoken: d.dialects.mysuru, formal: d.kn, dialects: d.dialects, note: d.note, breakdown: [] };
      }
    }

    // Phrasebook
    const EXACT = new Set(["hi", "hey", "yes", "no", "water", "food"]);
    for (const p of PHRASES) {
      if (p.match.some((m) => { const nm2 = norm(m); return nq === nm2 || (!EXACT.has(nm2) && nm2.length >= 4 && nq.includes(nm2)); })) {
        return { type: "meaning", source: input, lang, matched: "phrase", telugu: p.polite, englishMeaning: p.en, polite: p.polite, spoken: p.spoken, formal: p.formal, dialects: p.dialects || null, roman: p.roman, note: p.note, breakdown: [] };
      }
    }

    // English -> Kannada SOV
    const sov = sovTranslateKn(input);
    if (sov) return { type: "meaning", ...sov };

    // Portal data lookup
    const pHit = lookupPortal(nq);
    if (pHit) return { type: "meaning", source: input, lang, matched: "portal", ...pHit, breakdown: [] };

    // Direct Kannada
    if (lang.code === "kn") {
      return { type: "meaning", source: input, lang, matched: "kannada", telugu: input, englishMeaning: "", polite: input, spoken: input, formal: input, note: "Ready for Kannada Edge-TTS playback.", breakdown: [] };
    }

    // Single English dictionary letter (A-Z)
    if (nq.length === 1 && LETTERS_KN[nq]) {
      return { type: "meaning", source: input, lang, matched: "letter", telugu: LETTERS_KN[nq], englishMeaning: input.toUpperCase(), polite: LETTERS_KN[nq], spoken: LETTERS_KN[nq], formal: LETTERS_KN[nq], note: "English letter in Kannada script.", breakdown: [{ source: input.toUpperCase(), telugu: LETTERS_KN[nq] }] };
    }

    // Word-by-word + Phonetic transliterator (ZERO English leakage)
    const parts = nq.split(" ").filter((w) => w && !["the", "is", "are", "a", "an"].includes(w));
    const breakdown = parts.map((w) => ({ source: w, telugu: WORD_DICT[w] || (/^[a-z]+$/.test(w) ? enToKnScript(w) : w) }));
    const assembled = breakdown.map((b) => b.telugu).join(" ");
    return { type: "meaning", source: input, lang, matched: "dictionary", telugu: assembled || input, englishMeaning: lang.code === "en" ? input : "", polite: assembled, spoken: assembled, formal: assembled, note: "100% Kannada script conversion.", breakdown };
  }

  async function askAsync(rawInput) {
    const local = ask(rawInput);
    if (local.type === "memory") return local;
    if (typeof fetch !== "undefined" && location.protocol !== "file:") {
      try {
        const r = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: rawInput, ui_lang: memory.uiLang, register: memory.preferredRegister }),
        });
        if (r.ok) {
          const j = await r.json();
          if (j && j.ok && j.data && j.data.kannada) {
            const d = j.data;
            return {
              type: "meaning", engine: j.model, source: rawInput,
              lang: { code: "auto", name: d.detected_lang || local.lang.name, native: d.detected_lang || local.lang.native },
              telugu: d.kannada, ttsText: d.edge_tts_text || d.kannada, englishMeaning: d.english_meaning || "",
              polite: d.polite, spoken: d.spoken, formal: d.formal,
              dialects: d.dialects, roman: d.roman, note: d.note,
              breakdown: (d.word_breakdown || []).map((b) => ({ source: b.source, telugu: b.kannada })),
            };
          }
        }
      } catch (_) {}
    }
    return local;
  }

  window.KannadaAssistant = {
    getMemory: () => memory,
    updateMemory: (p) => { memory = { ...memory, ...p }; saveMemory(); },
    addFact: (t) => { memory.facts.unshift({ id: `f_${Date.now()}`, text: t }); saveMemory(); },
    deleteFact: (id) => { memory.facts = memory.facts.filter((x) => x.id !== id); saveMemory(); },
    saveWord: (w) => { if (!memory.savedWords.some((x) => x.telugu === w.telugu)) { memory.savedWords.unshift({ id: `w_${Date.now()}`, ...w, mastered: false }); saveMemory(); } },
    toggleWordMastered: (id) => { const w = memory.savedWords.find((x) => x.id === id); if (w) { w.mastered = !w.mastered; saveMemory(); } },
    deleteWord: (id) => { memory.savedWords = memory.savedWords.filter((x) => x.id !== id); saveMemory(); },
    clearHistory: () => { memory.history = []; saveMemory(); },
    saveHistoryItem: (item) => { memory.history.push(item); saveMemory(); },
    ask,
    askAsync,
  };
})();
