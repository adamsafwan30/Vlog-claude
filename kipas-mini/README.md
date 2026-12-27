# Video affiliate: kipas mini turbo

Animasi 3D menegak 1080x1920, 30fps, suara BM. Struktur: hook, masalah, kenapa, penyelesaian, CTA.

- `src/script.json` – skrip dan pilihan suara
- `src/tts.py` – suara + masa setiap perkataan
- `src/audio.py` – muzik dan bunyi kesan (disintesis sendiri)
- `src/lib.js`, `src/scenes.js` – watak, produk, dunia, babak
- `./build.sh` – bina semula semuanya (`./build.sh render` untuk visual sahaja)

Perlu: `npm i`, Playwright + Chromium, ffmpeg, `pip install edge-tts numpy`.
