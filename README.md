# 🔄 Flip It!

A fun team-based party guessing game. One player holds the phone on their forehead (screen facing outward) while their teammates describe the phrase shown on screen. Tilt down for correct, tilt up to pass!

Works in any browser, installable on iOS and Android as a PWA — no app store needed.

## 🎮 How to Play

1. **Create teams** — 2–4 teams and team names
2. **Choose rounds per team** — default is 2 turns per team
3. **Set the timer** — 30 seconds, 1 minute, 2 minutes, or 3 minutes
4. **Configure each round** — pick categories and difficulty before each team plays
5. **Take turns by team** — one player from the active team guesses, teammates describe
6. **Guessed correctly?** Tilt the phone **down** ✅
7. **Want to skip?** Tilt the phone **up** ❌
8. **When time's up or the selected phrases run out** — see the round score, phrase list, and match scoreboard

Scores accumulate across rounds, the active team rotates automatically, and you can change categories/difficulty between rounds.

## 🧠 Difficulty Levels

| Level | Best for | Description |
|---|---|---|
| **Family Fun** | Kids and mixed-age groups | Easy phrases almost everyone knows |
| **Brain Burn** | Adults and confident players | Harder phrases that need better clues |
| **Genius Mode** | Trivia lovers | Expert-level and more obscure phrases |
| **Chaos Mix** | Maximum laughs | Random mix from all difficulty levels |
 
Each category has a balanced spread of difficulty levels.

## 📂 Categories

| | Category | | Category |
|---|---|---|---|
| 🐾 | Animals | 🎮 | Video Games |
| ⚽ | Sport | 📚 | Books & Stories |
| 🎵 | Music | 🦸 | Superheroes & Cartoons |
| 🎬 | Movies & TV | 🔬 | Science & Nature |
| 🍕 | Food & Drink | 💼 | Jobs & Professions |
| 🌍 | Geography | 🎉 | Holidays & Celebrations |
| 🏠 | Everyday Life | 🌊 | Travel & Adventure |
| 😂 | Funny & Silly | ⭐ | Famous People |
| 📜 | History | 🐉 | Myths & Legends |
| 💡 | Inventions & Technology | 🎨 | Art & Artists |
| 👗 | Fashion & Style | 🏷️ | Brands & Logos |
| 🚗 | Vehicles | 💬 | Sayings & Idioms |
| 📱 | Internet & Social Media | | |

**25 categories** with 100 phrases per difficulty — **300 per category and 7,500 unique phrases total**. Chaos Mix draws from all three difficulties.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Verify category and phrase uniqueness, counts, and round filtering (Node 22+)
npm test

# Preview production build locally
npm run preview
```

## 🌐 Deployment (GitHub Pages)

The app runs the phrase-bank checks and then deploys to GitHub Pages on every push to `main` via GitHub Actions.

**One-time setup** in your GitHub repo:
1. Go to **Settings → Pages**
2. Set **Source** to **GitHub Actions**
3. Push to `main` — the workflow handles the rest

Play at [sjuratov.github.io/flip-it](https://sjuratov.github.io/flip-it/).

**Installing on mobile:**
- **iOS**: Open in Safari → tap Share → **Add to Home Screen**
- **Android**: Open in Chrome → tap **Install** prompt (or menu → Install app)

Once installed, the app works **fully offline** — no internet needed after first visit.

## 🛠 Tech Stack

- **React 19** + **TypeScript** — UI and game logic
- **Vite** — fast dev server and bundler
- **PWA** (vite-plugin-pwa) — installable, offline-capable
- **Device Orientation API** — tilt detection on mobile
- Desktop fallback with ✓ / ✗ buttons

## ✨ Features

- 🌙☀️ Dark and light theme with system preference detection
- 📱 Installable as a PWA on iOS and Android
- 🔄 Tilt controls with iOS permission handling
- ⏱️ Configurable round timer
- 🧠 Difficulty selection: Family Fun, Brain Burn, Genius Mode, Chaos Mix
- 🏆 2–4 team match mode with cumulative scores and round history
- 🎯 Results screen with color-coded answers and category labels
- 🎲 Randomized phrases with no repeats across teams or rounds in the same match, even after a reload. If your selection runs out, change categories or difficulty. A new match starts with a fresh phrase pool.
- 💾 Theme and match state saved to localStorage

## 📁 Project Structure

```
src/
├── App.tsx                  # Screen state machine
├── types.ts                 # TypeScript interfaces
├── main.tsx                 # Entry point
├── data/                    # Category & phrase data (7,500 phrases)
├── hooks/
│   ├── useTheme.tsx         # Dark/light theme context
│   ├── useTilt.ts           # Device orientation tilt detection
│   └── useTimer.ts          # Countdown timer
├── screens/
│   ├── HomeScreen.tsx       # Landing page
│   ├── SetupScreen.tsx      # Category & timer selection
│   ├── ReadyScreen.tsx      # Countdown before round
│   ├── GameplayScreen.tsx   # Main game loop
│   ├── ResultsScreen.tsx    # Score & phrase review
│   └── ThemeToggle.tsx      # Dark/light mode toggle
└── styles/
    └── global.css           # Theme variables & base styles
```

## 📄 License

MIT
