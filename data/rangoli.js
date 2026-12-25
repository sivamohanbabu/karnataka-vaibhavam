// Traditional Karnataka Rangoli, Kasuti & Malnad Hase Chitra Gallery & Interactive Dot-Grid Templates
const MUGGUS_DATA = [
  {
    id: "dasara-ratha",
    name: "Mysuru Dasara Ratha Rangoli",
    teluguName: "ಮೈಸೂರು ದಸರಾ ರಥ ರಂಗೋಲಿ",
    roman: "Maisūru Dasarā Ratha Raṅgōli",
    occasion: "Mysuru Dasara & Makara Sankranti",
    difficulty: "Advanced",
    dots: "15 × 15 Dots",
    image: "assets/images/rangoli-dasara-ratha.svg",
    description: "Inspired by the royal golden chariot and Jumboo Savari processions of Mysuru Dasara, framed in Karnataka crimson, turmeric gold, and emerald accents.",
    materials: ["Akki Hittu (Rice flour)", "Arishina & Kumkuma", "Natural Colors", "Clay Deepas"]
  },
  {
    id: "chukki-knot",
    name: "Chukki Knot Rangoli",
    teluguName: "ಚುಕ್ಕಿ ರಂಗೋಲಿ",
    roman: "Chukki Raṅgōli",
    occasion: "Daily Auspicious Morning",
    difficulty: "Intermediate",
    dots: "7 × 7 / 9 × 9 Dots",
    image: "assets/images/rangoli-chukki-knot.svg",
    description: "Continuous symmetric loops woven around a 7×7 dot matrix drawn fresh every dawn across Bengaluru, Mysuru, and Dharwad doorsteps.",
    materials: ["White Rangoli Powder", "Turmeric & Vermilion", "Morning Water Spray"]
  },
  {
    id: "kamala-lotus",
    name: "Kamala (Lotus) Rangoli",
    teluguName: "ಕಮಲ ರಂಗೋಲಿ",
    roman: "Kamala Raṅgōli",
    occasion: "Varamahalakshmi & Friday Puja",
    difficulty: "Intermediate",
    dots: "12-Petal Radial",
    image: "assets/images/rangoli-kamala-lotus.svg",
    description: "Sacred blooming lotus celebrating purity and prosperity during Varamahalakshmi Vrata and festive Fridays across Karnataka homes.",
    materials: ["Rice Flour", "Crimson, Gold & Emerald Powder", "Fresh Jasmine Buds"]
  },
  {
    id: "navilu-deepa",
    name: "Navilu & Deepa Rangoli",
    teluguName: "ನವಿಲು & ದೀಪ ರಂಗೋಲಿ",
    roman: "Navilu & Dīpa Raṅgōli",
    occasion: "Deepavali & Karthika Masa",
    difficulty: "Advanced",
    dots: "Radial Peacock Grid",
    image: "assets/images/rangoli-navilu-deepa.svg",
    description: "Graceful peacock-plume motifs embracing a glowing brass oil lamp for Deepavali and Karthika evenings.",
    materials: ["Turmeric Gold & Emerald", "Rice Flour", "Lit Brass Lamp"]
  },
  {
    id: "shatkona-star",
    name: "Shatkona Star Rangoli",
    teluguName: "ಷಟ್ಕೋಣ ನಕ್ಷತ್ರ ರಂಗೋಲಿ",
    roman: "Ṣaṭkōṇa Nakṣatra Raṅgōli",
    occasion: "Ugadi & Puja Altar",
    difficulty: "Beginner",
    dots: "Symmetrical Hexagram",
    image: "assets/images/rangoli-shatkona.svg",
    description: "Balanced intersecting triangles forming a radiant six-pointed mandala placed in front of home shrines on Ugadi morning.",
    materials: ["Rice Flour", "Arishina & Kumkuma", "Marigold Petals"]
  },
  {
    id: "malnad-hase-chitra",
    name: "Malnad Hase Chitra",
    teluguName: "ಮಲೆನಾಡು ಹಸೆ ಚಿತ್ತಾರ",
    roman: "Malenāḍu Hase Chittāra",
    occasion: "Weddings & Harvest Festivals",
    difficulty: "Intermediate",
    dots: "Geometric Wall & Floor Art",
    image: "assets/images/rangoli-hase-chitra.svg",
    description: "Authentic Malnad and Shivamogga folk art painted with red earth (Kemmannu) and white rice paste depicting harvests, shrines, and community celebrations.",
    materials: ["Red Earth (Kemmannu)", "Rice Paste", "Bamboo Stylus"]
  },
  {
    id: "hoysala-star",
    name: "Hoysala Star-Plan Rangoli",
    teluguName: "ಹೊಯ್ಸಳ ನಕ್ಷತ್ರ ರಂಗೋಲಿ",
    roman: "Hoysaḷa Nakṣatra Raṅgōli",
    occasion: "Temple Courtyards & Hampi Utsav",
    difficulty: "Advanced",
    dots: "16-Pointed Star Geometry",
    image: "assets/images/rangoli-hoysala-star.svg",
    description: "Inspired directly by the stellate star-shaped jagati platforms of the UNESCO Hoysala temples at Belur, Halebidu, and Somanathapura.",
    materials: ["Fine Rice Flour", "Red Oxide Border", "Brass Lamps"]
  }
];

const MUGGU_STUDIO_PATTERNS = [
  { id: "lotus", name: "Kamala (Lotus)", teluguName: "ಕಮಲ", grid: 7, type: "lotus" },
  { id: "star", name: "Shatkona Star", teluguName: "ಷಟ್ಕೋಣ", grid: 7, type: "star" },
  { id: "diamond", name: "Kasuti Diamond", teluguName: "ಕಸೂತಿ ವಜ್ರ", grid: 7, type: "diamond" },
  { id: "sikku", name: "Chukki Loop", teluguName: "ಚುಕ್ಕಿ ಮೆಳಿಗೆ", grid: 5, type: "sikku" }
];
