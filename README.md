# 🔢 Binary Code Game

A small browser game that teaches **how computers count in binary**. Switch bits on until their place values add up to the target number — before the clock runs out. Every correct answer shows the number in binary, decimal and hexadecimal at once.

Plain **HTML, CSS and JavaScript** — no build step, no framework, no server.

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Levels-8-purple.svg?style=for-the-badge" alt="8 levels">
  <img src="https://img.shields.io/badge/Languages-UZ%20%7C%20RU%20%7C%20EN-blue.svg?style=for-the-badge" alt="UZ, RU, EN">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Play](#-how-to-play)
- [How Binary Works](#-how-binary-works)
- [Levels](#-levels)
- [Stars](#-stars)
- [Getting Started](#️-getting-started)
- [Links](#-links)
- [Languages](#-languages)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- 💡 **Learn by doing** — each bit card shows its place value (1, 2, 4, 8, …); flip it between 0 and 1.
- 🎯 **Live feedback** — the current value and its **hexadecimal** form update with every click.
- ⏱ **60 seconds per level** with a progress bar, score and bit count on screen.
- 🏆 **8 levels in two stages** — from 4 bits up to 8 bits, then an endless rush to beat your record.
- ⭐ **1–3 stars** by time left, level unlocking and a best score.
- ⌨️ **Keyboard play** — keys `1`–`8` flip the bits, counted from the right.
- 🔊 Sound effects with a mute switch, fullscreen mode.
- 🗣 **Uzbek, Russian and English** interface.
- 🔒 **Private** — progress is kept in `localStorage`, nothing is sent anywhere.

## 👀 Screenshots

| Level board | Level 7 — building 222 with 8 bits |
| :---: | :---: |
| ![Level board](./screenshots/levels.png) | ![Level 7](./screenshots/level-7.png) |

| Level completed — three stars | Mobile |
| :---: | :---: |
| ![Result window](./screenshots/result.png) | <img src="./screenshots/mobile.png" alt="Mobile view" width="260"> |

## 🕹 How to Play

1. Open the game and press **Continue** (or pick an unlocked level).
2. The dark card shows the **number to build**.
3. Click the bit cards (or press `1`–`8`) to switch bits on. Their values are added up as **Current value**.
4. When the current value equals the target, you score a point and a new number appears.
5. Find the required count of numbers within **60 seconds** to finish the level. **Clear** resets all bits.

## 🧮 How Binary Works

Every bit is worth twice the bit to its right. A number is the sum of the bits that are switched on:

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | = |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | **222** |

`128 + 64 + 16 + 8 + 4 + 2 = 222` → binary `11011110`, hexadecimal `0xDE`.

Tip: start from the **largest** bit that still fits, subtract it, and repeat.

## 🏆 Levels

| Stage | Level | Bits | Numbers to find |
| --- | :-: | :-: | :-: |
| 1 · 4–5 bit basics | 1 | 4 | 5 |
| | 2 | 4 | 8 |
| | 3 | 5 | 6 |
| | 4 | 5 | 10 |
| 2 · 6–8 bit master | 5 | 6 | 8 |
| | 6 | 7 | 8 |
| | 7 | 8 | 8 |
| | 8 | 8 | endless rush — beat your record |

## ⭐ Stars

| Time left when the level is done | Stars |
| --- | :-: |
| 20 seconds or more | ⭐⭐⭐ |
| 8–19 seconds | ⭐⭐ |
| less than 8 seconds | ⭐ |

## 🛠️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/js-binary-game.git
cd js-binary-game
```

### 2️⃣ Run it

Open `index.html` in a browser — double-click works, no server needed.

Or serve the folder with any static web server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

Any static host works the same way (GitHub Pages, Netlify, nginx, …). Fonts (Inter, JetBrains Mono) come from fonts.bunny.net and fall back to system fonts offline.

## 🔗 Links

| Address | Opens |
| --- | --- |
| `index.html` | the level board |
| `?level=8` (or `#8`) | level 8 directly |
| `?lang=uz` / `ru` / `en` | the interface in that language (default `uz`, remembered) |

## 🗣 Languages

Uzbek (default), Russian and English — switch with the **UZ / RU / EN** buttons in the top bar.

The strings live in `i18n/*.json` (the source of truth). `js/i18n.js` is generated from them so the game also works from `file://`:

```bash
python3 tools/build_i18n.py          # regenerate js/i18n.js after editing i18n/*.json
python3 tools/build_i18n.py --check  # exits non-zero if the bundle is stale
```

## 📂 Project Structure

```
js-binary-game/
├── index.html           # Page shell: top bar (exit link, title, language, sound, fullscreen)
├── css/
│   └── style.css        # Design tokens, buttons, top bar and the game's gm-* styles
├── js/
│   ├── core.js          # Shared helpers: strings, DOM builder, storage, icons, sound, routing, result modal, level board
│   ├── binary.js        # The game: levels and BinaryGame, plus the boot code
│   └── i18n.js          # Generated bundle of i18n/*.json
├── i18n/
│   ├── uz.json          # Uzbek strings (default)
│   ├── ru.json          # Russian strings
│   └── en.json          # English strings
├── tools/
│   └── build_i18n.py    # Rebuilds js/i18n.js (--check verifies it)
├── screenshots/         # Pictures used in this README
├── LICENSE
└── README.md
```

Progress, stars, the best score, the sound setting and the language are kept in `localStorage` (keys prefixed `itf_games_`).

## 🤝 Contributing

Contributions are welcome! A few ideas:

- a reverse mode: read the bits, type the decimal number;
- a hexadecimal level (build `0xA7`);
- 16-bit levels for experts.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. After editing `i18n/*.json`, run `python3 tools/build_i18n.py`.
4. Commit, push and open a pull request.

## 📜 License

[MIT](LICENSE) © 2026 Iqbolshoh. Part of the IT House games at [itfast.uz/games](https://itfast.uz/games). Icons: [Lucide](https://lucide.dev) (ISC), inlined as SVG.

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
