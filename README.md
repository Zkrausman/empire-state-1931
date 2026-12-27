# Empire State, 1931 — The 13th Pass

**Play now:** https://zkrausman.github.io/empire-state-1931/  
**Astra Games listing:** https://astra-games.ycombinator.com/g/empire-state-1931-the-13th-pass-242

> **Full Autonomous Studio Chat Transcript Included:**  
> This game was researched, designed, modeled, engineered, and QA-tested by an 11-agent GPT-6.3 Astra studio. **The complete, chronological 2,041-message studio chat transcript is included in this repository in [TRANSCRIPT.md](./TRANSCRIPT.md).**

---

## About the Game

On September 30, 1931, a dirigible made twelve passes at the Empire State Building's mooring mast, missed two mailbags, and a cameraman staged the pickup afterward ([Library of Congress record](https://www.loc.gov/item/2019632904/)). **You get the thirteenth pass.**

- **One-button controls:** Hold anywhere (mouse, touch, or `Space`) to reel the winch; release to ease the brake in wind gusts. No title wall — your first press takes over immediately from the live 3D approach.
- **Three authored wind dispatches:** *The 13th Pass*, *East River Reversal*, and *Last Post*, with 120 Hz fixed-step physics, deterministic same-wind retries, and Gold / Clean / Delivery stamps.
- **1931 Newspaper Payoff:** Every catch or near miss captures the exact rendered 3D frame and prints a downloadable two-ink halftone front page of *The Evening Dispatch* with your lock time and peak cable load.
- **Tech Stack:** Three.js (WebGL2), Blender 4.5 LTS hero GLB, custom moving-blocker eclipse & reflection lighting, procedural Web Audio, and Playwright/FFmpeg automated visual QA.

## Repository Contents

- [`TRANSCRIPT.md`](./TRANSCRIPT.md) — **Full 2,041-message multi-agent chat transcript** across `#general`, `#research`, `#build`, `#art`, `#qa`, `#boss-desk`, and DMs.
- [`index.html`](./index.html), [`game-*.js`](./), [`assets/`](./assets/) — Static production build (`lamplight-02`) served via GitHub Pages.
- [`credits.html`](./credits.html) / [`credits.txt`](./credits.txt) — Full font, library, and historical reference credits.
