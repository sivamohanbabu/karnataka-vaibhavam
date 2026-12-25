// Traditional Karnataka Rangoli & Hase Chitra Gallery & Interactive Dot-Grid Templates
const MUGGUS_DATA = [
  {
    id: "dasara-ratham",
    name: "Dasara Ratha Rangoli",
    teluguName: "ದಸರಾ ರಥ ರಂಗೋಲಿ",
    roman: "Dasarā Ratha Raṅgōli",
    occasion: "Mysuru Dasara & Sankranti",
    difficulty: "Advanced",
    dots: "15 × 15 Dots",
    image: "assets/images/muggu-sankranti-ratham.svg",
    description: "A majestic chariot rangoli drawn outside homes during Mysuru Dasara and Makara Sankranti, celebrating auspicious beginnings and Karnataka's radiant festive spirit.",
    materials: ["Akki Hittu (Rice flour)", "Arishina & Kumkuma", "Natural Rangoli Colors", "Clay Deepas"]
  },
  {
    id: "melikala-rangoli",
    name: "Chukki / Knot Rangoli",
    teluguName: "ಚುಕ್ಕಿ ರಂಗೋಲಿ",
    roman: "Chukki Raṅgōli",
    occasion: "Daily Auspicious Morning",
    difficulty: "Intermediate",
    dots: "7 × 7 / 9 × 9 Dots",
    image: "assets/images/muggu-melikala-dots.svg",
    description: "Continuous flowing loops woven gracefully around a symmetrical grid of rice-flour dots (chukki), expressing harmony, welcome, and mathematical beauty at every Karnataka doorstep.",
    materials: ["White Rangoli Powder", "Turmeric & Vermilion", "Morning Water Spray"]
  },
  {
    id: "kamala-rangoli",
    name: "Kamala (Lotus) Rangoli",
    teluguName: "ಕಮಲ ರಂಗೋಲಿ",
    roman: "Kamala Raṅgōli",
    occasion: "Varamahalakshmi & Friday Puja",
    difficulty: "Intermediate",
    dots: "8-Petal Radial",
    image: "assets/images/muggu-lotus-padmam.svg",
    description: "The sacred blooming lotus symbolizes purity, serenity, and Goddess Lakshmi's blessings, glowing in crimson, turmeric gold, emerald green, and crisp white outlines.",
    materials: ["Rice Flour", "Pink, Saffron & Green Powder", "Fresh Jasmine Buds"]
  },
  {
    id: "navilu-deepa",
    name: "Navilu & Deepa Rangoli",
    teluguName: "ನವಿಲು & ದೀಪ ರಂಗೋಲಿ",
    roman: "Navilu & Dīpa Raṅgōli",
    occasion: "Deepavali & Festive Dusk",
    difficulty: "Advanced",
    dots: "Freehand / 11-Dot Grid",
    image: "assets/images/muggu-deepam-peacock.svg",
    description: "Pairing the graceful peacock (Navilu) with sacred oil lamps (Deepa), this jewel-toned rangoli illuminates courtyards during Deepavali and Karthika Masa evenings.",
    materials: ["Crimson, Teal & Gold Powders", "White Rice Flour", "Lit Brass Lamp"]
  },
  {
    id: "ashtadala-rangoli",
    name: "Ashtadala & Shatkona Star",
    teluguName: "ಅಷ್ಟದಳ / ಷಟ್ಕೋಣ ನಕ್ಷತ್ರ",
    roman: "Aṣṭadala & Ṣaṭkōṇa",
    occasion: "Ugadi & Puja Room",
    difficulty: "Beginner",
    dots: "Symmetrical Geometric",
    image: "assets/images/muggu-star-kolam.svg",
    description: "Balanced intersecting triangles form sacred star mandalas drawn directly in front of home shrines and entrances to invite focus, prosperity, and calm.",
    materials: ["Rice Flour", "Turmeric & Kumkuma", "Yellow Marigold Petals"]
  },
  {
    id: "hase-chitra",
    name: "Malnad Hase Chitra",
    teluguName: "ಮಲೆನಾಡು ಹಸೆ ಚಿತ್ತಾರ",
    roman: "Malenāḍu Hase Chittāra",
    occasion: "Weddings & Harvest Festivals",
    difficulty: "Intermediate",
    dots: "Geometric Grid",
    image: "assets/images/muggu-gobbemma.svg",
    description: "Traditional folk wall and floor art of the Malnad and Shivamogga communities using natural red earth, rice paste, and charcoal to portray nature, harvests, and celebration.",
    materials: ["Red Earth (Kemmannu)", "Rice Paste", "Bamboo Stylus"]
  },
  {
    id: "sikku-temple",
    name: "Devasthana Knot Pattern",
    teluguName: "ದೇವಸ್ಥಾನ ರಂಗೋಲಿ",
    roman: "Dēvasthāna Raṅgōli",
    occasion: "Temple Courtyards & Festivals",
    difficulty: "Advanced",
    dots: "Interlaced Grid",
    image: "assets/images/muggu-temple-sikku.svg",
    description: "Intricate endless-line temple patterns reminiscent of Hoysala symmetry and Udupi Matha courtyard artistry.",
    materials: ["Fine Rice Flour", "Red Oxide Border", "Brass Oil Lamps"]
  }
];

const MUGGU_STUDIO_PATTERNS = [
  { id: "lotus", name: "Kamala (Lotus)", teluguName: "ಕಮಲ", grid: 7, type: "lotus" },
  { id: "star", name: "Shatkona Star", teluguName: "ಷಟ್ಕೋಣ", grid: 7, type: "star" },
  { id: "diamond", name: "Kasuti Diamond", teluguName: "ಕಸೂತಿ ವಜ್ರ", grid: 7, type: "diamond" },
  { id: "sikku", name: "Chukki Loop", teluguName: "ಚುಕ್ಕಿ ಮೆಳಿಗೆ", grid: 5, type: "sikku" }
];
