# Bajet & Pelan Renovasi Rumah

Aplikasi web yang boleh dipasang pada Android. Data disimpan dalam Google Sheets dan Google Drive melalui Apps Script.

## Terbitkan di GitHub Pages

1. Cipta repositori baharu di GitHub, contohnya `bajet-renovasi`. Akaun percuma memerlukan repositori **Public** untuk GitHub Pages.
2. Pilih **Add file > Upload files**, muat naik semua fail dalam folder ini, kemudian **Commit changes**. `index.html` mesti berada di aras paling atas, bukan dalam subfolder.
3. Buka **Settings > Pages**. Di bawah **Source**, pilih **Deploy from a branch**, kemudian `main` dan `/ (root)`, dan tekan **Save**.
4. Tunggu beberapa minit. Alamatnya ialah `https://NAMA-ANDA.github.io/bajet-renovasi/`.

## Pasang pada Android

1. Buka alamat itu dalam **Chrome**.
2. Tekan **Pasang Aplikasi**, atau menu Chrome (tiga titik) > **Add to Home screen / Install app**.

## Penting

- URL Apps Script berada dalam `index.html`. Sesiapa yang memilikinya boleh membaca dan mengubah data bajet.
- Jangan muat naik `Code.gs` ke sini.
- Internet diperlukan untuk memuatkan dan menyimpan data.
- Untuk mengemas kini aplikasi, muat naik fail baharu. Aplikasi mengambilnya apabila dibuka semula. Rupa lama boleh dipulihkan melalui sejarah commit. `app.css` hanya mengandungi gaya yang digunakan sekarang, jadi kelas Tailwind baharu perlu dijana semula.
- `rumah3d.html` ialah paparan 3D rumah (menu **Rumah 3D**). Ia memerlukan `three.min.js` dan `cahaya.json` (cahaya yang dikira siap), dan tidak membaca atau mengubah data bajet.
