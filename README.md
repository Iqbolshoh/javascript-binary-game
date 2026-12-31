# 🔢 JS Binary Game

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES5-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)
![No build step](https://img.shields.io/badge/build-not_needed-lightgrey?style=flat-square)
![Languages](https://img.shields.io/badge/UI-UZ%20%7C%20RU%20%7C%20EN-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**JS Binary Game** teaches **binary numbers by playing**. A target number appears in big yellow digits and a row of bits sits under it, each one labelled with its value: 128, 64, 32, 16, 8, 4, 2, 1. **Switch bits on until they add up to the target.** The current value is shown in decimal and in hex while you play, the clock gives you 60 seconds, and every number you build scores a point. Eight levels go from 4 bits to 8 bits and end with an endless rush. It is plain **HTML, CSS and JavaScript**: no framework, no build step, no server code, and it even runs straight from disk.

▶️ **Play it live:** [itfast.uz/games/binary](https://itfast.uz/games/binary)

![Building 9 from 8 + 1: the sum equals the target](./screenshots/correct.png)

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Play](#-how-to-play)
- [Binary in One Minute](#-binary-in-one-minute)
- [Levels and Scoring](#-levels-and-scoring)
- [Getting Started](#-getting-started)
- [Addresses](#-addresses)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## ✨ Features

- 💡 **Flip bits to build numbers**: click a bit (or press its number key) to switch it between 0 and 1.
- 🔁 **Decimal and hex side by side**: the current value is shown as a number and as `0x…`, so hex clicks too.
- 🚨 **Instant feedback**: the current value turns red when you overshoot the target; hitting it scores a point and brings the next number.
- ⏱ **Timed rounds**: 60 seconds per level with a shrinking progress bar.
- 🎚 **Eight levels**: 4, 5, 6, 7 and 8 bits, grouped into two stages, plus an endless rush on the last level.
- ⭐ **Stars and records**: finish with 20+ / 8+ / under 8 seconds left for ⭐⭐⭐ / ⭐⭐ / ⭐; your best score is saved.
- 🗣 **Three interface languages**: Uzbek (default, in the new Latin alphabet with ö, ğ, ş, ç), Russian and English, switched in the top bar.
- ⌨️ **Keyboard play**: keys `1`…`8` toggle bits from the right (`1` is the 1s bit).
- 📱 **Works on phones**: the bit row fits a 390 px screen, big tap targets.
- 🔒 **Private**: progress stays in the browser (`localStorage`); nothing is sent anywhere.
- 🔊 **Extras**: Web Audio sound effects with a mute button, fullscreen mode, Back/Forward navigation between levels.
- ⚡ **Zero dependencies**: open `index.html` and start counting.

## 📸 Screenshots

All screenshots come from real rounds played in the browser.

| 🗂 Level board (Uzbek UI) | 🚦 Start of a level |
| :---: | :---: |
| ![Level board](./screenshots/levels.png) | ![Start of level 1](./screenshots/start.png) |
| 💡 **Flipping bits: halfway to the target** | 🔁 **Decimal and hex view (8 bits, English UI)** |
| ![Flipping bits](./screenshots/flipping.png) | ![171 = 0xAB](./screenshots/hex-decimal.png) |
| ✅ **Correct: the sum equals the target** | ❌ **Wrong: over the target, the value turns red** |
| ![Correct answer](./screenshots/correct.png) | ![Over the target](./screenshots/wrong.png) |
| ⭐ **Level complete** | ⏰ **Time's up** |
| ![Level complete](./screenshots/level-complete.png) | ![Time is up](./screenshots/time-up.png) |
| 🏆 **New record in the endless rush** | 🇷🇺 **Russian UI** |
| ![New record in the endless rush](./screenshots/endless-result.png) | ![Russian level board](./screenshots/levels-ru.png) |
| 🇬🇧 **English UI** | |
| ![English level board](./screenshots/levels-en.png) | |

### 📱 Mobile (390 px)

| Level board | Playing 8 bits | Level complete |
| :---: | :---: | :---: |
| <img src="./screenshots/mobile-levels.png" alt="Mobile: level board" width="240"> | <img src="./screenshots/mobile-play.png" alt="Mobile: playing" width="240"> | <img src="./screenshots/mobile-win.png" alt="Mobile: level complete" width="240"> |

## 🕹 How to Play

1. 🔀 Pick the interface language with **UZ / RU / EN** in the top bar.
2. 📋 Choose a level, or press **Continue** to open the next one. The 60-second clock starts at once.
3. 👀 Read the target number in the dark card.
4. 💡 Switch bits on: each bit's value is written above it. Click or tap a bit, or press `1`…`8` on the keyboard.
5. 🧮 Watch **Current value** and **hex** change. If the value turns red you went over; switch a bit off or press **Clear**.
6. ✅ When the value equals the target you score a point and a new number appears.
7. 🏁 Build all the numbers of the level before the time runs out. The result window offers **Next level**, **Try again** and **Lesson list**.

## 🧠 Binary in One Minute

Each bit is a power of two. A bit that is on adds its value; a bit that is off adds nothing.

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | Decimal | Hex |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 4 + 1 = **5** | `0x5` |
| 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 16 + 8 + 4 + 2 = **30** | `0x1E` |
| 1 | 0 | 1 | 0 | 1 | 0 | 1 | 1 | 128 + 32 + 8 + 2 + 1 = **171** | `0xAB` |

Tip: start from the biggest bit that still fits, then fill the rest with smaller ones.

## 🎯 Levels and Scoring

| Level | Bits | Numbers to build | Largest target |
| --- | --- | --- | --- |
| 1 | 4 | 5 | 15 |
| 2 | 4 | 8 | 15 |
| 3 | 5 | 6 | 31 |
| 4 | 5 | 10 | 31 |
| 5 | 6 | 8 | 63 |
| 6 | 7 | 8 | 127 |
| 7 | 8 | 8 | 255 |
| 8 | 8 | endless rush | 255 |

| Rule | Value |
| --- | --- |
| Time | 60 seconds per level |
| Score | one point per number built |
| ⭐⭐⭐ / ⭐⭐ / ⭐ | level finished with 20+ / 8+ / less than 8 seconds left |
| Unlocking | finishing a level opens the next one |
| Stages | 1: 4–5 bit basics (levels 1–4), 2: 6–8 bit master (levels 5–8) |
| Record | the best score of any round, shown on the level board |

## 🚀 Getting Started

Open `index.html` in a browser. It works straight from disk (`file://`).

Or serve the folder with any static server:

```sh
git clone https://github.com/Iqbolshoh/javascript-binary-game.git
cd javascript-binary-game
python3 -m http.server 8000
# open http://127.0.0.1:8000/
```

It runs as is on GitHub Pages or any static host. The only external request is the optional font stylesheet (Inter, JetBrains Mono from fonts.bunny.net).

`i18n/*.json` are the source of the interface strings. The bundle `js/i18n.js` is generated from them, so the page also works from `file://`, where `fetch()` is blocked:

```sh
python3 tools/build_i18n.py          # rebuild js/i18n.js after editing i18n/*.json
python3 tools/build_i18n.py --check  # fail if the bundle is out of date
```

## 🔗 Addresses

| Address | Opens |
| --- | --- |
| `index.html` | the level board |
| `?level=3` | level 3 straight away (`#3` and `?lesson=3` work too) |
| `?lang=ru` | the interface in Russian (`uz`, `ru`, `en`) |

The browser's Back and Forward buttons move between the level board and levels.

## 🗂 Project Structure

```
javascript-binary-game/
├── index.html        # top bar (exit, title, UZ/RU/EN, sound, fullscreen) + game stage
├── css/
│   └── style.css     # colour tokens, top bar, level board, bits, result window
├── js/
│   ├── core.js       # shared helpers: t(), el(), storage, icons, stars, sounds, modal, level board, routing
│   ├── binary.js     # levels, bit row, targets, timer, scoring
│   └── i18n.js       # generated from i18n/*.json
├── i18n/             # uz.json, ru.json, en.json interface strings
├── tools/
│   └── build_i18n.py # bundles i18n/*.json into js/i18n.js
└── screenshots/      # pictures used in this README
```

Saved data (`localStorage`): `itf_games_binary_levels` (unlocked level, stars), `itf_games_binary_best`, `itf_games_last_level_binary`, `itf_games_sound_enabled`, `itf_games_lang`.

## 🛠 Tech Stack

- 🧱 **HTML5**: one page with a top bar and a live game stage.
- 🎨 **CSS3**: custom properties, flexbox and grid, responsive layout for desktop and phones.
- ⚙️ **Vanilla JavaScript**: no framework; bitwise operators for the game logic, Web Audio for sounds, the History API for routing, `localStorage` for progress.
- 🖼 **SVG**: icons from [Lucide](https://lucide.dev) (ISC).
- 🐍 **Python 3**: one small script that bundles the JSON strings.

Part of the IT House games at [itfast.uz/games](https://itfast.uz/games).

## 🤝 Contributing

Ideas and fixes are welcome: a binary-to-decimal reverse mode, octal, two's complement, a two-player duel.

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. 🔧 After editing `i18n/*.json`, rebuild the bundle with `python3 tools/build_i18n.py`.
4. 📬 Commit, push and open a pull request.

## 📄 License

MIT, see [LICENSE](LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
