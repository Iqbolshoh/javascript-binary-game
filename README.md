# Binary Code Game

A small browser game that teaches how computers count in binary: switch bits
on until their place values add up to the target number before the clock runs
out. This is the standalone version of the game at
[itfast.uz/games/binary](https://itfast.uz/games/binary) — plain HTML, CSS and
JavaScript, no build step, no framework, no server.

## How it plays

- Each bit card shows its place value (1, 2, 4, 8, ...). Click a card (or press
  the number key `1`–`8`, counted from the right) to flip it between 0 and 1.
- The dark card shows the target, your current sum and its hexadecimal form.
- When the sum equals the target you score a point and get a new number.
- Every level lasts 60 seconds. Finish the required count to earn up to three
  stars (by time left) and unlock the next level.

| Level | Bits | Numbers to find |
|------:|-----:|----------------:|
| 1 | 4 | 5 |
| 2 | 4 | 8 |
| 3 | 5 | 6 |
| 4 | 5 | 10 |
| 5 | 6 | 8 |
| 6 | 7 | 8 |
| 7 | 8 | 8 |
| 8 | 8 | endless rush (beat your record) |

Progress, stars, the best score, the sound setting and the language are kept in
`localStorage` (keys prefixed `itf_games_`).

## Run it

Open `index.html` in a browser (double-click works, no server needed), or
serve the folder with any static web server:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

Any static host works the same way (GitHub Pages, Netlify, nginx, ...).

Open a level directly with `?level=N` (or `#N`), e.g. `?level=8`, and pick the
language with `?lang=uz|ru|en`.

## Structure

```
index.html        page shell: top bar (exit link, title, language, sound, fullscreen)
css/style.css     design tokens, buttons, top bar and the game's gm-* styles
js/core.js        shared helpers: strings, DOM builder, storage, icons, sound,
                  routing, result modal, "how to play", level board
js/binary.js      the game: levels and BinaryGame, plus the boot code
js/i18n.js        generated bundle of i18n/*.json (loaded as a script, works from file://)
tools/build_i18n.py  rebuilds js/i18n.js; --check fails if it is stale
i18n/uz.json      Uzbek strings (default)
i18n/ru.json      Russian strings
i18n/en.json      English strings
```

## Languages

Uzbek (default), Russian and English. Switch with the UZ / RU / EN buttons in
the top bar; the choice is remembered. Icons are inline
[Lucide](https://lucide.dev) SVGs; fonts (Inter, JetBrains Mono) come from
fonts.bunny.net and fall back to system fonts offline.

## Credits

Part of IT House (itfast.uz) games — <https://itfast.uz/games>.

## License

[MIT](LICENSE) © 2026 Iqbolshoh

## Editing the strings

The strings live in `i18n/*.json` (the source of truth). After editing them,
run `python3 tools/build_i18n.py` to regenerate `js/i18n.js`;
`python3 tools/build_i18n.py --check` exits non-zero if the bundle is stale.
