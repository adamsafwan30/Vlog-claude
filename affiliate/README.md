# Video affiliate 9:16 (2D, suara Shahrul)
| id | produk | status |
|---|---|---|
| galaksi | projektor galaksi | siap dengan gambar produk sebenar (ayat "pancar bintang" disenyapkan: listing tunjuk projektor slaid) |
| earbud | Soundcore R60i NC (ganti Baseus Bowie 30) | siap edit, gambar rasmi soundcore; ayat nama produk dijana semula dan disambung (`videos/earbud/sambung.py`) |
| kipas | kipas turbo mini | digugurkan: dah ada video `kipas-mini-2d` |
| charger | charger 120W + kabel 4-dalam-1 | dibatalkan: listing tak dijumpai |

- `npm i`, kemudian `./build.sh <id>`. `./build.sh <id> render` kalau audio dah ada.
- Gambar produk: letak `videos/<id>/produk.png` (atau `.jpg`); kad kosong terus diganti.
- `kipas` dan `charger`: `timing.json` cuma anggaran. Jana suara dari `skrip.txt`, simpan `suara.mp3`, tulis `kata.txt` (format sama macam video lain).
- Tiada harga disebut. "120W" dan "kabel 4-dalam-1" datang dari nama produk, belum disahkan pada halaman produk.
