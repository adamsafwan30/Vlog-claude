# Video affiliate 9:16 (2D, suara Shahrul)
| id | produk | status |
|---|---|---|
| galaksi | projektor galaksi | siap dengan gambar produk sebenar (ayat "pancar bintang" disenyapkan: listing tunjuk projektor slaid) |
| earbud | Soundcore R60i NC (ganti Baseus Bowie 30) | siap edit, gambar rasmi soundcore; ayat nama produk dijana semula dan disambung (`videos/earbud/sambung.py`) |
| amru | Perfume Sejadah AMRU | siap edit |
| gamesir | GameSir Nova 2 Lite | siap edit |
| soarfly | power bank SOARFLY | siap edit; kapasiti tak disebut (tajuk listing 100000mAh, gambar 10000mAh) |
| suratcinta | Surat Cinta Dari Tuhan | siap edit |
| kmtf05 | KEELAT Mini Turbo Fan KMTF05 | siap edit; angka 130000Pa dalam listing tak disebut (sedutan tak boleh lebih tekanan atmosfera) |
| timi3c | MEOKO TIMI3C trimmer bulu hidung | siap edit |
| kci03 | KEELAT KCI03 pam tayar | siap edit |
| clearwash2 | ServAuto ClearWash, cerita lucu + tips (versi kedua; versi pertama dalam `cermin-kereta/`) | siap edit, diluluskan |
| wipera | Wiper NAKAMICHI NRD10, versi A (kenapa kau perlu beli) | siap edit |
| wiperb | Wiper NAKAMICHI NRD10, versi B (mula dengan masalah) | siap edit |
| lipas | Ubat lipas kereta Rapid Killer, gaya kacip | siap edit |
| kuaci | Kuaci Viral tanpa kulit, gaya kacip | siap edit |
| kathwi | Wangian kereta KATHWI Mountain Forest, gaya review | siap edit |
| niumo | Set pengecas NIUMO X9, gaya review | siap edit |
| dompet | Dompet nipis LABER LEE, gaya educate | siap edit |
| magnesium | Nature's Key Magnesium, gaya educate | siap edit |
| blanco | Blanco Fragrance Discovery Set | siap edit |
| jam | GOOJODOQ jam pintar 1.39" | siap edit |
| kipas | kipas turbo mini | digugurkan: dah ada video `kipas-mini-2d` |
| charger | charger 120W + kabel 4-dalam-1 | dibatalkan: listing tak dijumpai |

- `npm i`, kemudian `./build.sh <id>`. `./build.sh <id> render` kalau audio dah ada.
- `./semak.sh <id>`: bina dan semak (bingkai hitam/beku, kelantangan, transkrip).
- `src/potong_listing.py`: potong gambar produk daripada gambar listing penjual.
- Gambar produk: letak `videos/<id>/produk.png` (atau `.jpg`); kad kosong terus diganti.
- `kipas` dan `charger`: `timing.json` cuma anggaran. Jana suara dari `skrip.txt`, simpan `suara.mp3`, tulis `kata.txt` (format sama macam video lain).
- Tiada harga disebut. "120W" dan "kabel 4-dalam-1" datang dari nama produk, belum disahkan pada halaman produk.

## Thumbnail

`node thumbnail/jana.mjs [id ...]` (perlu `NODE_PATH=$(npm root -g)`) hasilkan `thumbnail/<id>.jpg`, 1080x1920. Tajuk, gambar dan susunan setiap satu ada dalam `thumbnail/thumb.js`. Teks dan produk duduk dalam y 240-1680 supaya tak terpotong bila grid profil papar 3:4.

**Video baru: thumbnail mesti ada dalam video.** Tambah `<id>` dalam `thumb.js` dan gambar produk dalam `thumbnail/gambar/`; `build.sh` jana thumbnail dan jadikannya 0.5 saat pertama video (audio dan tempoh tak berubah). Tanpa reka bentuk thumbnail, bina akan berhenti. Lapan video pertama kekal dengan thumbnail berasingan (`"thumbnail":"asing"` dalam `info.json`).

Video baru: `videos/<id>/babak.txt` (nama babak + bilangan perkataan) dan `ganti.txt` (ejaan paparan), kemudian `python3 src/ambil.py <id> <hasil.json>`. Lakonan kongsi dalam `src/lakon.js`. Watak lawak (lipas, hamster, gigi, kabin kereta) dalam `src/haiwan.js`, rajah (senarai semak, dompet, makanan, anatomi) dalam `src/rajah.js`; dua-dua hanya import `lib.js`/`benda.js` supaya boleh dipakai dalam thumbnail.

Dua gaya untuk video baru: **educate** (informatif dengan tips) dan **cerita** (cerita rekaan pendek yang lucu sikit, santai, boleh ada tips; contoh `clearwash2`). Panjang: pendek sikit daripada 60 saat `clearwash2`. Gaya kacip dan hook "kenapa anda perlu beli produk ni" tak dipakai lagi; video lama kekal.

Suara dari luar (CapCut atau rakaman): `python3 src/jajar.py <id> <audio>` ganti langkah `ambil.py`; masa perkataan dicari sendiri (diuji pada 4 suara sedia ada: purata beza 0.05 hingga 0.08 saat).
