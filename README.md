# Karnataka Vaibhavam (ಕರ್ನಾಟಕ ವೈಭವ)

An interactive **Karnataka Heritage, Palaces, Traditional Rangoli & Kannada Language Learning Portal** celebrating the timeless culture of **Old Mysuru, Uttara Karnataka, Karavali & Malnad/Kodagu**.

## Highlights

- **Palaces, Forts, Temples & Iconic Places (15 sites)** — Mysore Palace, Hampi Stone Chariot, Gol Gumbaz, Belur & Halebidu (UNESCO Hoysala), Bangalore Palace, Badami Caves, Pattadakal, Chitradurga Fort, Srirangapatna, Murudeshwar, Udupi Sri Krishna Matha, Jog Falls, Madikeri Fort & Vidhana Soudha.
- **4 Karnataka Regions & Dialects** — Old Mysuru, Uttara & Kalyana Karnataka, Karavali (Coastal), and Malnad & Kodagu with native dialect samples and audio.
- **History & Classical Legacy** — Kadambas (Halmidi 450 CE), Chalukyas, Rashtrakutas, Hoysalas, Vijayanagara, Wadiyars & Kannada's **8 Jnanpith Awards**.
- **Regional Cuisine (9 dishes)** — Mysore Pak, Bisi Bele Bath, Ragi Mudde, Neer Dosa, Jolada Rotti, Mangalorean Ghee Roast, Maddur Vada, Dharwad Peda & Davanagere Benne Dosa.
- **Festivals, Yakshagana & Crafts** — Mysuru Dasara, Ugadi, Kambala, Karaga, Sankranti, Yakshagana, Mysore Silk & Ilkal, Channapatna Toys, Bidriware & Dasa Sahitya.
- **Rangoli & Hase Chitra Studio** — Interactive dot-grid drawing canvas with step-by-step animation and PNG download.
- **Complete Kannada Learning Portal & 15-Day Corporate Spoken Kannada LMS** — 49-letter Aksharamala, Kagunita, everyday words, numbers (`೧`–`೧೦`), flashcards, 10-question quiz, finger tracing pad, and trilingual (EN/HI/KN) corporate course.
- **Multilingual Kannada Assistant with Memory & Edge-TTS** — Floating bottom-right chatbot supporting **12 UI languages** (incl. Urdu RTL), **4 regional Kannada dialects** with 1-click Edge-TTS playback (`kn-IN-SapnaNeural` & `kn-IN-GaganNeural`), **English → Kannada SOV grammar engine** (zero English leakage!), and optional live Gemini model integration.

## Run Locally

### Static mode (no build step)
```bash
python3 -m http.server 8081
```

### Full mode (with live Edge-TTS Kannada voices & optional Gemini AI)
```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python server.py --port 8081
```
Then visit `http://localhost:8081`.
