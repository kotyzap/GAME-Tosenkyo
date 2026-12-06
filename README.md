<p align="center">
  <img src="docs/img/plus10.jpg" alt="Tōsenkyō: the fan lands against the makura on a red carpet in a tea house, +10 points" width="100%">
</p>

<h1 align="center">Tōsenkyō Fan Toss · 投扇興</h1>

<p align="center">
  <b>The geisha fan game</b> · a 3D game in your browser<br>
  Toss the open fan. Knock the chō off the makura.
</p>

<p align="center">
  <a href="https://tosenkyo.4xs.dev"><img src="https://img.shields.io/badge/遊_Play_now-tosenkyo.4xs.dev-b5201e?style=for-the-badge&labelColor=2a1d17" alt="Play now"></a>
  <a href="https://kotyzap.github.io/GAME-Tosenkyo/"><img src="https://img.shields.io/badge/Website-GitHub_Pages-2a1d17?style=for-the-badge" alt="Website"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/price-free-2ea44f" alt="Free">
  <img src="https://img.shields.io/badge/install-none-2ea44f" alt="No install">
  <img src="https://img.shields.io/badge/platform-phone_·_tablet_·_desktop-blue" alt="Phone, tablet, desktop">
  <img src="https://img.shields.io/badge/three.js_+_cannon--es-3D_physics-000000?logo=threedotjs&logoColor=white" alt="three.js and cannon-es">
  <img src="https://img.shields.io/badge/Cloudflare_Workers-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers">
</p>

---

## The parlour game

Tōsenkyō (“the fun of throwing a fan”) is an Edo-period game still played in the ozashiki of Asakusa, Tokyo. Geisha
and guests kneel across from each other and toss an open folding fan (*ōgi*) underhand at the *chō*, a little
“butterfly” ornament standing on a wooden box, the *makura*. How fan, chō and makura come to rest decides the score.
The real game names 54 patterns after chapters of the Tale of Genji; this one keeps it simple.

<p align="center">
  <img src="docs/img/sunset.jpg" alt="Sunset: the fan rests on top of the makura" width="420">
  &nbsp;
  <img src="docs/img/plus5.jpg" alt="The chō rests on the fan" width="380">
</p>

## How to play

Drag upward from the fan and let go. A longer drag is a stronger throw, and the direction of the drag aims it.
Everything after that is real-time 3D physics: the fan flutters, hits and slides, and no two throws are the same.
Ten throws per game.

Pick a place, a **Kyoto tea house**, a veranda below **Mount Fuji** or an **Okinawa** inlet, and a time of day:
morning, day, sunset or night. Each place has its own music loop.

## Scoring

| | |
|---|---|
| Fan comes to rest on the makura, chō down | **+10** |
| Chō comes to rest on the fan | **+5** |
| Chō knocked down | **+1** |
| Clean miss | **0** |
| Hit the box, chō stays up | **−1** |
| Makura knocked over | **−2** |

After ten throws, sign your score with **three letters** for the world top 10. No account, no e-mail. The Worker
refuses results the game cannot produce.

## How it's made

- One plain `index.html` with **three.js** for the scene and **cannon-es** for the physics of fan, chō and makura.
- Fan whoosh, paper and wood knocks, the chō's bells and the geisha's applause are synthesized in the browser.
  Japanese lines with English subtitles.
- Light theme by default, with a Day / Night switch.
- Hosted on **Cloudflare**: static assets, a small **Worker** and a **D1** database for the world score.

## About this repository

This repo holds the public website for Tōsenkyō (the `docs/` folder, served on
[GitHub Pages](https://kotyzap.github.io/GAME-Tosenkyo/)) in English, [Czech](https://kotyzap.github.io/GAME-Tosenkyo/cs/) and [Japanese](https://kotyzap.github.io/GAME-Tosenkyo/ja/). The game's source code is not published here.
Found a bug or have an idea? [Open an issue](../../issues).

More from the same tea house: [Konpira Fune Fune](https://github.com/kotyzap/GAME-Konpira) ·
[Daruma Otoshi](https://github.com/kotyzap/GAME-Daruma-Otoshi) · [Tora Tora](https://github.com/kotyzap/GAME-Tora-Tora)

## Support

If she made you smile (or swear), you can buy her a cup of tea:

<a href="https://ko-fi.com/pavelk"><img src="https://img.shields.io/badge/Ko--fi-Buy_her_a_tea-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Support on Ko-fi"></a>

---

<p align="center">
  © 2026 Pavel Kotyza &lt;kotyza@gmail.com&gt; · <a href="https://4xs.dev">4xs.dev</a> · All rights reserved
</p>
