// Major Karnataka Festivals, Folk Arts & Living Crafts (sourced from karnatakatourism.org)
const EVENTS_DATA = [
  {
    id: "mysuru-dasara",
    name: "Mysuru Dasara (Nada Habba)",
    teluguName: "ಮೈಸೂರು ದಸರಾ (ನಾಡಹಬ್ಬ)",
    when: "September – October (10 Days)",
    region: "Old Mysuru",
    image: "assets/images/hero-mysore-palace.jpg",
    description: "Karnataka's 400-year-old 10-day State Festival tracing roots to the Vijayanagara Empire—culminating in the Jumboo Savari golden howdah elephant procession and 97,000-bulb Mysore Palace illumination.",
    highlights: ["Jumboo Savari Golden Howdah", "97,000-Bulb Palace Illumination", "Panjina Kavayathu Torchlight Parade", "Gombe Habba Doll Display"]
  },
  {
    id: "hampi-utsav",
    name: "Hampi Utsav (Vijaya Utsav)",
    teluguName: "ಹಂಪಿ ಉತ್ಸವ",
    when: "November – January (3 Days)",
    region: "Kalyana Karnataka",
    image: "assets/images/hampi-chariot.jpg",
    description: "Grand cultural revival held amid the UNESCO stone ruins of Vijayanagara featuring classical dance, Hindustani-Carnatic concerts, puppet shows, and luminous heritage showcases.",
    highlights: ["Vittala Temple Backdrop", "Jumboo Savari & Janapada Vahini", "Classical Music Nights", "Light & Sound Heritage Show"]
  },
  {
    id: "kambala",
    name: "Kambala Buffalo Race",
    teluguName: "ಕಂಬಳ ಜಾತ್ರೆ",
    when: "November – March",
    region: "Karavali",
    image: "assets/images/yakshagana.jpg",
    description: "Electrifying coastal harvest tradition of Dakshina Kannada and Udupi where decorated pairs of buffaloes race down parallel slushy paddy tracks celebrating agrarian gratitude.",
    highlights: ["Tulunadu Heritage", "Slushy Paddy Track Sprints", "Drums & Festive Crowds", "Agrarian Gratitude"]
  },
  {
    id: "rajyotsava",
    name: "Karnataka Rajyotsava",
    teluguName: "ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ",
    when: "November 1",
    region: "All Regions",
    image: "assets/images/vidhana-soudha.jpg",
    description: "State Formation Day commemorating the unification of Kannada-speaking regions in 1956, celebrated across the state with red-and-yellow flags, cultural parades, and Rajyotsava literary honors.",
    highlights: ["November 1 State Holiday", "Red & Yellow Kannada Flags", "Rajyotsava Awards", "Literary & Music Parades"]
  },
  {
    id: "karaga",
    name: "Bengaluru Karaga Shaktyotsava",
    teluguName: "ಬೆಂಗಳೂರು ಕರಗ ಉತ್ಸವ",
    when: "March – April (Chaitra Purnima)",
    region: "Old Mysuru (Bengaluru)",
    image: "assets/images/bangalore-palace.jpg",
    description: "Bengaluru's centuries-old nocturnal procession from Dharmaraya Swamy Temple honoring Goddess Draupadi—celebrating devotion, community courage, and interfaith harmony.",
    highlights: ["Midnight Floral Karaga", "Historic Pete Procession", "Centuries-Old Tradition", "Interfaith Harmony"]
  },
  {
    id: "ugadi-ka",
    name: "Ugadi — Kannada New Year (Bevu-Bella)",
    teluguName: "ಯುಗಾದಿ (ಬೇವು-ಬೆಲ್ಲ)",
    when: "March – April (Chaitra Masam)",
    region: "All Regions",
    image: "assets/images/karnataka-feast.jpg",
    description: "New Year welcoming spring with mango-leaf toranas, Bevu-Bella (neem & jaggery symbolizing life's bitter-sweet balance), Obbattu/Holige feasts, and Panchanga reading.",
    highlights: ["Bevu-Bella Sharing", "Sweet Obbattu / Holige", "Doorway Rangoli", "Panchanga Shravana"]
  },
  {
    id: "sankranti-ka",
    name: "Makara Sankranti (Ellu Bella)",
    teluguName: "ಮಕರ ಸಂಕ್ರಾಂತಿ (ಎಳ್ಳು ಬೆಲ್ಲ)",
    when: "January 14 – 15",
    region: "All Regions",
    image: "assets/images/hampi-chariot.jpg",
    description: "Harvest festival celebrated by exchanging Ellu Bella (sesame, jaggery, peanuts, coconut) with the timeless Kannada blessing: 'ಎಳ್ಳು ಬೆಲ್ಲ ತಿಂದು ಒಳ್ಳೆಯ ಮಾತನಾಡಿ'.",
    highlights: ["Ellu Bella Exchange", "Kicchu Haisodu Cattle Bonfires", "Sugarcane Harvest", "Doorway Rangoli"]
  }
];

const CULTURAL_HIGHLIGHTS = [
  {
    id: "yakshagana",
    category: "Classical Dance-Drama",
    title: "Yakshagana Theater",
    teluguTitle: "ಯಕ್ಷಗಾನ",
    image: "assets/images/yakshagana.jpg",
    description: "Night-long coastal Karnataka theater fusing towering kirita headgear, crimson-gold costumes, thunderous Chande & Maddale drums, and improvised Ramayana/Mahabharata storytelling.",
    tags: ["Karavali & Malnad", "Bhagavatha Storytelling", "Chande Drums"]
  },
  {
    id: "dollu-kunitha",
    category: "Folk Drum Dance",
    title: "Dollu Kunitha",
    teluguTitle: "ಡೊಳ್ಳು ಕುಣಿತ",
    image: "assets/images/dollu-kunitha.jpg",
    description: "High-energy rhythmic drum dance of the Kuruba community featuring large decorated drums (dollu), lightning-fast synchronized formations, and devotional chants.",
    tags: ["Folk Energy", "Synchronized Drums", "State Festivals"]
  },
  {
    id: "kamsale",
    category: "Devotional Folk Art",
    title: "Kamsale Nrutya",
    teluguTitle: "ಕಂಸಾಳೆ ನೃತ್ಯ",
    image: "assets/images/dollu-kunitha.jpg",
    description: "Hypnotic bronze-cymbal folk dance honoring Lord Male Mahadeshwara in Old Mysuru and Chamarajanagar, famed for swift rhythmic precision and choral singing.",
    tags: ["Old Mysuru", "Bronze Cymbals", "Devotional"]
  },
  {
    id: "mysore-silk",
    category: "Handloom Heritage",
    title: "Mysore Silk, Ilkal & Kasuti",
    teluguTitle: "ಮೈಸೂರು ರೇಷ್ಮೆ, ಇಳಕಲ್ & ಕಸೂತಿ",
    image: "assets/images/mysore-pak.jpg",
    description: "GI-tagged pure mulberry Mysore Silk woven with real gold zari, North Karnataka's Ilkal sarees, and intricate Dharwad-Hubballi Kasuti embroidery.",
    tags: ["GI Tagged Silk", "Real Gold Zari", "Kasuti Stitch"]
  },
  {
    id: "channapatna",
    category: "Wooden Toy Craft",
    title: "Channapatna Toys & Bidriware",
    teluguTitle: "ಚನ್ನಪಟ್ಟಣ ಗೊಂಬೆಗಳು & ಬಿದ್ರಿಕಲೆ",
    image: "assets/images/gol-gumbaz.jpg",
    description: "Safe vegetable-dyed wooden lacquer toys from 'Toy Town' Channapatna alongside Bidar's centuries-old silver-inlaid blackened Bidriware metalwork.",
    tags: ["GI Tagged Crafts", "Eco-Friendly Wood", "Silver Inlay"]
  },
  {
    id: "dasa-sahitya",
    category: "Music & Literature",
    title: "Vachana & Dasa Sahitya",
    teluguTitle: "ವಚನ & ದಾಸ ಸಾಹಿತ್ಯ",
    image: "assets/images/belur-temple.jpg",
    description: "Basavanna & Akka Mahadevi's egalitarian 12th-century Vachanas and Purandaradasa & Kanakadasa's timeless Carnatic Devaranaamas that shaped Karnataka's spiritual soul.",
    tags: ["Basavanna", "Purandaradasa", "Kanakadasa"]
  }
];
