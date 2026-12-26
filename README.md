# 🔄 Flip It!

A fun team-based party guessing game. One player holds the phone on their forehead (screen facing outward) while their teammates describe the phrase shown on screen. Tilt down for correct, tilt up to pass!

Works in any browser, installable on iOS and Android as a PWA — no app store needed.

## 🎮 How to Play

1. **Create teams** — 2–4 teams and team names
2. **Choose rounds per team** — default is 2 turns per team
3. **Set the timer** — 30 seconds, 1 minute, 2 minutes, or 3 minutes
4. **Configure each round** — pick categories and difficulty before each team plays
5. **Take turns by team** — one player from the active team guesses, teammates describe. Choose tilt or play with buttons.
6. **Guessed correctly?** Tilt the phone **down** or press **Correct** ✅
7. **Want to skip?** Tilt the phone **up** or press **Pass** ❌. Return the phone to its starting position before the next tilt.
8. **When time's up or the selected phrases run out** — see the round score, phrase list, and match scoreboard

Scores accumulate across rounds, the active team rotates automatically, and you can change categories/difficulty between rounds. If you reopen a round before its deadline, play resumes with the remaining time and saved answers. Reopening after the deadline takes you to results.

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
# Install the locked dependencies (Node.js 24 or 26)
npm ci --ignore-scripts

# Start development server
npm run dev

# Build for production
npm run build

# Run unit tests and the catalog checks
npm test

# Preview production build locally
npm run preview
```

Run `npm run lint` and `npm run audit:prod` before opening a pull request. Install test browsers with `npm exec -- playwright install chromium webkit` (add `--with-deps` on Linux), then run `npm run test:e2e`. The browser suite builds and serves the production PWA.

The current lockfile has no known production advisories. Full `npm audit` still reports four moderate development dependency findings through `vite-plugin-pwa` → `workbox-build` → `glob` → `minimatch`. This chain is used to build the precache, not shipped as npm packages to players. The build processes repository-owned assets rather than accepting user-supplied patterns. Track compatible upstream fixes; a forced downgrade is not required to pass the production audit.

## 🌐 Deployment (GitHub Pages)

Pull requests to `main` run **Build & test**, **Browser E2E**, and **Production audit**. A merge to `main` triggers GitHub Pages deployment after the production audit, unit tests, and build pass. Keep release candidates in a pull request until the device sign-off below is recorded.

**One-time setup** in your GitHub repo:
1. Go to **Settings → Pages**
2. Set **Source** to **GitHub Actions**
3. Require the three PR checks on `main`; use the **Deploy to GitHub Pages** workflow on `main` to redeploy if needed.

Play at [sjuratov.github.io/flip-it](https://sjuratov.github.io/flip-it/).

For temporary device testing, run `npm run build:preview` from the candidate branch and publish `dist-preview/` to the root of `sjuratov/flip-it-preview`'s `main` branch, retaining `.nojekyll` there. Enable Pages on that repository for testing, then disable it after verifying the production release. The preview has separate save keys and a separate service-worker scope. Do not publish the preview build to production.

**Installing on mobile:**
- **iOS**: Open in Safari → tap Share → **Add to Home Screen**
- **Android**: Open in Chrome → tap **Install** prompt (or menu → Install app)

Once the app has finished caching after an online visit, it can start and play matches offline on that device. Match state and theme stay in the browser; no account is required. If storage is unavailable, play still works, but changes may not survive closing or reloading the page. If a saved match is invalid, the app explains why it couldn't restore it and starts at the home screen.

### GA sign-off

Before merging a release, serve the candidate production build on a trusted HTTPS test origin. Record the browser and OS versions and check the following on physical devices:

| Surface | Required checks |
|---|---|
| iPhone Safari and an installed Home Screen copy | Allow and deny motion permission; verify tilt direction, holding and returning to neutral, and button-only play. |
| Android Chrome and an installed copy | Verify tilt and buttons, install and cold-launch offline after caching, and resume after lock or switching apps. |
| Desktop keyboard and mobile zoom | Play a complete match without tilt; verify visible focus, handoff, wrapping, contrast in both themes, and 200% text size. In Safari, use Option-Tab or enable tabbing to all webpage controls. |
| Mixed-age playtest | Sample each difficulty across multiple categories. Flag unfamiliar Family Fun clues and alternate answers that would count for two different entries. |
| Existing install updating to the candidate | On the test origin, first install the current release and complete a round. Switch the same origin to the candidate, reopen, verify the saved scores and no repeated clues, then retry offline. Also interrupt a candidate round and verify time and answers recover without extra scoring. |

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
- 💾 Theme, match state, and in-progress answers saved locally when browser storage is available

## 📁 Project Structure

```
src/
├── App.tsx                  # Screen state machine
├── types.ts                 # TypeScript interfaces
├── main.tsx                 # Entry point
├── data/                    # Category & phrase data (7,500 phrases)
├── gameplay/                # Tilt gate, round transitions & saved-match validation
├── hooks/
│   ├── useTheme.tsx         # Dark/light theme context
│   ├── useTilt.ts           # Device orientation tilt detection
│   └── useTimer.ts          # Countdown timer
├── screens/
│   ├── HomeScreen.tsx       # Landing page
│   ├── SetupScreen.tsx      # Match teams, round count & timer
│   ├── RoundSetupScreen.tsx # Category search & difficulty
│   ├── ReadyScreen.tsx      # Countdown before round
│   ├── GameplayScreen.tsx   # Main game loop
│   ├── ResultsScreen.tsx    # Score & phrase review
│   └── ThemeToggle.tsx      # Dark/light mode toggle
└── styles/
    └── global.css           # Theme variables & base styles
```

## 📄 License

MIT
