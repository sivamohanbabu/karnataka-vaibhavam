// Major Karnataka Festivals, Cultural Events & Living Traditions
const EVENTS_DATA = [
  {
    id: "mysuru-dasara",
    name: "Mysuru Dasara (Nada Habba)",
    teluguName: "ಮೈಸೂರು ದಸರಾ (ನಾಡಹಬ್ಬ)",
    when: "September – October (10 Days)",
    region: "Old Mysuru",
    image: "assets/images/hero-mysore-palace.jpg",
    description: "Karnataka's official 10-day State Festival celebrating the triumph of Goddess Chamundeshwari over Mahishasura—climaxing in the regal Jumboo Savari elephant procession and glowing Mysore Palace.",
    highlights: ["Jumboo Savari Golden Howdah", "97,000-Bulb Palace Illumination", "Torchlight Parade (Panjina Kavayathu)", "Traditional Doll Display (Gombe Habba)"]
  },
  {
    id: "ugadi-ka",
    name: "Ugadi — Kannada New Year",
    teluguName: "ಯುಗಾದಿ (ಹೊಸ ವರ್ಷ)",
    when: "March – April (Chaitra Masam)",
    region: "All Regions",
    image: "assets/images/karnataka-feast.jpg",
    description: "Celebrated with mango-leaf toranas, oil baths, Bevu-Bella (neem & jaggery symbolizing life's joy and sorrow), sweet Obbattu/Holige feasts, and auspicious Panchanga reading.",
    highlights: ["Bevu-Bella Tradition", "Sweet Obbattu / Holige", "Doorway Rangoli", "Poetry & Family Gatherings"]
  },
  {
    id: "kambala",
    name: "Kambala Buffalo Race",
    teluguName: "ಕಂಬಳ ಜಾತ್ರೆ",
    when: "November – March",
    region: "Karavali",
    image: "assets/images/yakshagana.jpg",
    description: "Electrifying coastal harvest tradition of Tulunadu where sleek pairs of decorated buffaloes sprint down parallel slushy paddy tracks celebrating gratitude to nature and farmers.",
    highlights: ["Coastal Tulunadu Tradition", "Slushy Paddy Track Sprints", "Drums & Festive Crowds", "Agricultural Gratitude"]
  },
  {
    id: "karaga",
    name: "Bengaluru Karaga Shaktyotsava",
    teluguName: "ಬೆಂಗಳೂರು ಕರಗ ಉತ್ಸವ",
    when: "March – April (Chaitra Purnima)",
    region: "Old Mysuru (Bengaluru)",
    image: "assets/images/hero-mysore-palace.jpg",
    description: "Bengaluru's centuries-old nocturnal spiritual procession from Dharmaraya Swamy Temple honoring Goddess Draupadi—celebrating unity, courage, and living urban heritage.",
    highlights: ["Midnight Floral Karaga", "Historic Pete Procession", "Centuries-Old Guild Tradition", "Interfaith Harmony"]
  },
  {
    id: "sankranti-ka",
    name: "Makara Sankranti (Ellu Bella)",
    teluguName: "ಮಕರ ಸಂಕ್ರಾಂತಿ (ಎಳ್ಳು ಬೆಲ್ಲ)",
    when: "January 14 – 15",
    region: "All Regions",
    image: "assets/images/hampi-chariot.jpg",
    description: "Harvest festival filled with 'Ellu Bella'—a joyful exchange of sesame, jaggery, roasted peanuts, and coconut accompanied by 'ಎಳ್ಳು ಬೆಲ್ಲ ತಿಂದು ಒಳ್ಳೆಯ ಮಾತನಾಡಿ' (Eat sesame-jaggery and speak kind words!).",
    highlights: ["Ellu Bella Exchange", "Kicchu Haisodu Cattle Bonfires", "Sugarcane & Sweet Pongal", "Colorful Doorway Rangoli"]
  }
];

const CULTURAL_HIGHLIGHTS = [
  {
    id: "yakshagana",
    category: "Classical Dance-Drama",
    title: "Yakshagana Theater",
    teluguTitle: "ಯಕ್ಷಗಾನ",
    image: "assets/images/yakshagana.jpg",
    description: "High-energy coastal Karnataka dance-drama fusing vibrant crimson-gold costumes, towering ornate headgear, thunderous Chande drums, and spontaneous epic storytelling through the night.",
    tags: ["Karavali & Malnad", "Live Epic Theater", "Chande Drums"]
  },
  {
    id: "silk-ilkal",
    category: "Handloom Heritage",
    title: "Mysore Silk & Ilkal Sarees",
    teluguTitle: "ಮೈಸೂರು ರೇಷ್ಮೆ & ಇಳಕಲ್ ಸೀರೆ",
    image: "assets/images/hero-mysore-palace.jpg",
    description: "GI-tagged pure mulberry Mysore Silk enriched with real gold zari borders, alongside North Karnataka's famed Ilkal cotton-silk weaves finished with iconic 'tope teni' red pallus.",
    tags: ["GI Tagged Silk", "Gold Zari", "Ilkal Kasuti"]
  },
  {
    id: "channapatna",
    category: "Wooden Toy Craft",
    title: "Channapatna Lacquer Toys",
    teluguTitle: "ಚನ್ನಪಟ್ಟಣ ಗೊಂಬೆಗಳು",
    image: "assets/images/karnataka-feast.jpg",
    description: "Beloved eco-friendly wooden toys crafted in 'Gombegala Ooru' (Town of Toys) using smooth Aale mara softwood and vibrant natural vegetable dyes sealed with safe lacquer.",
    tags: ["GI Tagged Craft", "Eco-Friendly", "Vegetable Dyes"]
  },
  {
    id: "bidriware",
    category: "Metal Craft",
    title: "Bidriware Silver Inlay",
    teluguTitle: "ಬಿದ್ರಿಕಲೆ",
    image: "assets/images/gol-gumbaz.jpg",
    description: "Centuries-old Bidar metalwork art inlaying gleaming pure silver geometric and floral motifs onto blackened zinc-copper alloy surfaces crafted using Bidar fort's unique soil.",
    tags: ["GI Tagged", "Bidar Heritage", "Silver Inlay"]
  },
  {
    id: "dasa-music",
    category: "Classical Music",
    title: "Dasa Sahitya & Carnatic Roots",
    teluguTitle: "ದಾಸ ಸಾಹಿತ್ಯ & ಕರ್ನಾಟಕ ಸಂಗೀತ",
    image: "assets/images/belur-temple.jpg",
    description: "Karnataka gave Carnatic music its father, Sri Purandaradasa, whose soulful Kannada kritis and foundational Sarali Varisas continue to train classical musicians across the globe.",
    tags: ["Purandaradasa", "Kanakadasa", "Carnatic Foundation"]
  }
];
