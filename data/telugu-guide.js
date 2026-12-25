// Comprehensive Global Kannada Learning Guide: About, Grammar, Kagunita, Conversations, Everyday Sets & Etiquette
const TELUGU_GUIDE = {
  globalStats: [
    { value: "65M+", label: "Total Speakers Worldwide" },
    { value: "450 CE", label: "Halmidi Inscription" },
    { value: "2008", label: "Classical Language Status" },
    { value: "8", label: "Jnanpith Awards" }
  ],
  overviewCards: [
    {
      title: "Language Family & Roots",
      telugu: "ದ್ರಾವಿಡ ಭಾಷಾ ಕುಟುಂಬ",
      body: "Kannada is one of India's oldest Dravidian classical languages, cherished across Karnataka and vibrant global communities in the USA, UK, Gulf, Singapore, and Australia."
    },
    {
      title: "8 Jnanpith Literary Laurels",
      telugu: "ಕನ್ನಡ ಸಾಹಿತ್ಯ ವೈಭವ",
      body: "From Kavirajamarga (850 CE) and Basavanna's 12th-century Vachanas to Kuvempu, Bendre, Karanth, and Girish Karnad, Kannada holds a towering tally of 8 Jnanpith Awards."
    },
    {
      title: "Graceful Rounded Script",
      telugu: "ಕನ್ನಡ ಲಿಪಿ (Abugida)",
      body: "Written left-to-right in a flowing rounded Brahmic script designed for palm-leaf manuscripts, where every consonant carries an inherent 'a' modified by Kagunita marks."
    },
    {
      title: "Warm Respect in Grammar",
      telugu: "ಗೌರವ & ಸಂಸ್ಕೃತಿ",
      body: "Kannada distinguishes informal 'ನೀನು' (nīnu) from respectful 'ನೀವು' (nīvu). Adding '-ಅವರೇ' or '-ಅಣ್ಣ / -ಅಕ್ಕ' turns everyday speech instantly courteous and heartfelt."
    }
  ],
  sovExample: {
    english: "I eat a mango.",
    telugu: "ನಾನು ಮಾವಿನ ಹಣ್ಣು ತಿನ್ನುತ್ತೇನೆ.",
    roman: "Nānu māvina haṇṇu tinnuttēne.",
    parts: [
      { role: "Subject", te: "ನಾನು", roman: "Nānu", en: "I" },
      { role: "Object", te: "ಮಾವಿನ ಹಣ್ಣು", roman: "māvina haṇṇu", en: "mango fruit" },
      { role: "Verb (always last)", te: "ತಿನ್ನುತ್ತೇನೆ", roman: "tinnuttēne", en: "eat" }
    ]
  },
  pronunciationTips: [
    { title: "Short vs Long Vowels", example: "ಕರೆ (kare = call) vs ಕಾರ (kāra = spice)", tip: "Holding vowel length doubles meaning clarity. Notice pairs ಅ/ಆ, ಇ/ಈ, ಉ/ಊ, ಎ/ಏ, ಒ/ಓ.", speak: "ಅಮ್ಮ, ಆನೆ" },
    { title: "Dental vs Retroflex Consonants", example: "ತ (ta — teeth) vs ಟ (ṭa — curled roof)", tip: "Kannada cleanly separates soft dental ತ/ದ from retroflex ಟ/ಡ.", speak: "ತಾಯಿ, ಟೊಮೇಟೊ" },
    { title: "Aspirated Stops", example: "ಕ (ka) vs ಖ (kha) • ಪ (pa) vs ಫ (pha)", tip: "Aspirated consonants release a gentle puff of air.", speak: "ಕನ್ನಡ, ಖಡ್ಗ" },
    { title: "Pure Phonetic Reading", example: "Speak what you see", tip: "Once you master Kannada Swaragalu and Vyanjanagalu, reading signs and books across Karnataka feels effortless.", speak: "ಕನ್ನಡ ಕಲಿಯುವುದು ತುಂಬಾ ಸುಲಭ." }
  ],
  etiquette: [
    { term: "ನಮಸ್ಕಾರ (Namaskāra)", note: "Fold palms near the chest — respectful for any age, region, or occasion." },
    { term: "ನೀವು (Nīvu)", note: "Always use 'ನೀವು' with elders, colleagues, clients, and new acquaintances." },
    { term: "ಸರ್ / ಮೇಡಂ / -ಅವರೇ", note: "Courteous titles showing warmth and dignity across Mysuru, Bengaluru, and North Karnataka." },
    { term: "Kinship Address", note: "Address locals warmly as ಅಣ್ಣ (older brother), ಅಕ್ಕ (older sister), or ಅಮ್ಮ (mother)." },
    { term: "Ellu Bella Spirit", note: "Speak sweetly and warmly: 'ಎಳ್ಳು ಬೆಲ್ಲ ತಿಂದು ಒಳ್ಳೆಯ ಮಾತನಾಡಿ'." },
    { term: "Homes & Shrines", note: "Remove footwear before entering traditional Karnataka homes and temples." }
  ],
  gunintaluMarks: [
    { sign: "", markName: "Talakaṭṭu", teluguName: "ತಲೆಕಟ್ಟು", vowel: "a", suffix: "" },
    { sign: "ಾ", markName: "Iḷi", teluguName: "ಇಳಿ", vowel: "ā", suffix: "ಾ" },
    { sign: "ಿ", markName: "Guḍisu", teluguName: "ಗುಡಿಸು", vowel: "i", suffix: "ಿ" },
    { sign: "ೀ", markName: "Guḍisina Dīrgha", teluguName: "ಗುಡಿಸಿನ ದೀರ್ಘ", vowel: "ī", suffix: "ೀ" },
    { sign: "ು", markName: "Kommu", teluguName: "ಕೊಂಬು", vowel: "u", suffix: "ು" },
    { sign: "ೂ", markName: "Kombina Iḷi", teluguName: "ಕೊಂಬಿನ ಇಳಿ", vowel: "ū", suffix: "ೂ" },
    { sign: "ೆ", markName: "Etva", teluguName: "ಎತ್ವ", vowel: "e", suffix: "ೆ" },
    { sign: "ೇ", markName: "Ētva Dīrgha", teluguName: "ಏತ್ವ", vowel: "ē", suffix: "ೇ" },
    { sign: "ೈ", markName: "Aitva", teluguName: "ಐತ್ವ", vowel: "ai", suffix: "ೈ" },
    { sign: "ೊ", markName: "Otva", teluguName: "ಒತ್ವ", vowel: "o", suffix: "ೊ" },
    { sign: "ೋ", markName: "Ōtva Dīrgha", teluguName: "ಓತ್ವ", vowel: "ō", suffix: "ೋ" },
    { sign: "ೌ", markName: "Autva", teluguName: "ಔತ್ವ", vowel: "au", suffix: "ೌ" }
  ],
  postpositions: [
    { te: "-ಅಲ್ಲಿ (-alli)", en: "In / Inside", example: "ಬೆಂಗಳೂರಿನಲ್ಲಿ (In Bengaluru)" },
    { te: "-ಮೇಲೆ (-mēle)", en: "On / Above", example: "ಮೇಜಿನ ಮೇಲೆ (On the table)" },
    { te: "-ಗೆ (-ge)", en: "To / For", example: "ಮೈಸೂರಿಗೆ (To Mysuru)" },
    { te: "-ಇಂದ (-inda)", en: "From", example: "ಮನೆಯಿಂದ (From home)" },
    { te: "-ಜೊತೆ (-jote)", en: "With", example: "ಗೆಳೆಯರ ಜೊತೆ (With friends)" },
    { te: "-ಹತ್ತಿರ (-hattira)", en: "Near / At", example: "ಅರಮನೆ ಹತ್ತಿರ (Near the palace)" }
  ],
  everydaySets: [
    { title: "Family (ಕುಟುಂಬ)", items: [{ te: "ಅಮ್ಮ", roman: "Amma", en: "Mother" }, { te: "ಅಪ್ಪ", roman: "Appa", en: "Father" }, { te: "ಅಣ್ಣ", roman: "Aṇṇa", en: "Older Brother" }, { te: "ಅಕ್ಕ", roman: "Akka", en: "Older Sister" }, { te: "ತಮ್ಮ", roman: "Tamma", en: "Younger Brother" }, { te: "ತಂಗಿ", roman: "Taṅgi", en: "Younger Sister" }] },
    { title: "Colors (ಬಣ್ಣಗಳು)", items: [{ te: "ಬಿಳಿ", roman: "Biḷi", en: "White" }, { te: "ಕಪ್ಪು", roman: "Kappu", en: "Black" }, { te: "ಕೆಂಪು", roman: "Kempu", en: "Red" }, { te: "ಹಳದಿ", roman: "Haḷadi", en: "Yellow" }, { te: "ಹಸಿರು", roman: "Hasiru", en: "Green" }, { te: "ನೀಲಿ", roman: "Nīli", en: "Blue" }] },
    { title: "Days (ವಾರಗಳು)", items: [{ te: "ಭಾನುವಾರ", roman: "Bhānuvāra", en: "Sunday" }, { te: "ಸೋಮವಾರ", roman: "Sōmavāra", en: "Monday" }, { te: "ಮಂಗಳವಾರ", roman: "Maṅgaḷavāra", en: "Tuesday" }, { te: "ಬುಧವಾರ", roman: "Budhavāra", en: "Wednesday" }, { te: "ಗುರುವಾರ", roman: "Guruvāra", en: "Thursday" }, { te: "ಶುಕ್ರವಾರ", roman: "Śukravāra", en: "Friday" }, { te: "ಶನಿವಾರ", roman: "Śanivāra", en: "Saturday" }] },
    { title: "Time & Verbs (ಸಮಯ & ಕ್ರಿಯೆ)", items: [{ te: "ಇವತ್ತು", roman: "Ivattu", en: "Today" }, { te: "ನಾಳೆ", roman: "Nāḷe", en: "Tomorrow" }, { te: "ನಿನ್ನೆ", roman: "Ninne", en: "Yesterday" }, { te: "ಈಗ", roman: "Īga", en: "Now" }, { te: "ಬನ್ನಿ", roman: "Banni", en: "Please come" }, { te: "ನೋಡಿ", roman: "Nōḍi", en: "Please look" }, { te: "ಹೇಳಿ", roman: "Hēḷi", en: "Please tell" }, { te: "ಅರ್ಥವಾಯಿತು", roman: "Arthavāyitu", en: "I understood" }] }
  ],
  conversations: [
    {
      title: "First Introduction",
      situation: "Meeting colleagues or hosts across Karnataka",
      lines: [
        { speaker: "A", te: "ನಮಸ್ಕಾರ! ನನ್ನ ಹೆಸರು ಅರುಣ್. ನಿಮ್ಮ ಹೆಸರೇನು?", roman: "Namaskāra! Nanna hesaru Aruṇ. Nimma hesarēnu?", en: "Hello! My name is Arun. What is your name?" },
        { speaker: "B", te: "ನಮಸ್ಕಾರ ಅರುಣ್ ಅವರೇ! ನನ್ನ ಹೆಸರು ಕಾವ್ಯ.", roman: "Namaskāra Aruṇ avarē! Nanna hesaru Kāvya.", en: "Hello Arun! My name is Kavya." },
        { speaker: "A", te: "ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿದ್ದು ತುಂಬಾ ಸಂತೋಷ.", roman: "Nimmannu bhēṭiyāgiddu tumbā santōṣa.", en: "Very happy to meet you." }
      ]
    },
    {
      title: "Ordering Karnataka Food",
      situation: "At a Darshini or traditional home meal",
      lines: [
        { speaker: "Guest", te: "ದಯವಿಟ್ಟು ಒಂದು ಬಿಸಿ ಬೇಳೆ ಬಾತ್ ಮತ್ತು ಫಿಲ್ಟರ್ ಕಾಫಿ ಕೊಡಿ.", roman: "Dayaviṭṭu ondu bisi bēḷe bāt mattu philṭar kāphi koḍi.", en: "Please give one Bisi Bele Bath and filter coffee." },
        { speaker: "Host", te: "ಊಟ ತುಂಬಾ ರುಚಿಯಾಗಿದೆಯಾ?", roman: "Ūṭa tumbā ruchiyāgideyā?", en: "Is the food delicious?" },
        { speaker: "Guest", te: "ಹೌದು, ಸಖತ್ತಾಗಿದೆ! ಧನ್ಯವಾದಗಳು!", roman: "Haudu, sakhattāgide! Dhanyavādagaḷu!", en: "Yes, it is awesome! Thank you!" }
      ]
    },
    {
      title: "Learning Kannada Politely",
      situation: "Practicing with native speakers",
      lines: [
        { speaker: "Learner", te: "ನಾನು ಕನ್ನಡ ಕಲಿಯುತ್ತಿದ್ದೇನೆ.", roman: "Nānu Kannaḍa kaliyuttiddēne.", en: "I am learning Kannada." },
        { speaker: "Learner", te: "ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ನಿಧಾನವಾಗಿ ಹೇಳಿ.", roman: "Dayaviṭṭu svalpa nidhānavāgi hēḷi.", en: "Please speak a little slowly." },
        { speaker: "Learner", te: "ಇದಕ್ಕೆ ಕನ್ನಡದಲ್ಲಿ ಏನು ಅಂತಾರೆ?", roman: "Idakke Kannaḍadalli ēnu antāre?", en: "What is this called in Kannada?" }
      ]
    }
  ]
};
