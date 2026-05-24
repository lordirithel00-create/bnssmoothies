AMC PWA files + PWA icons/screenshots (tanpa aset aplikasi)

Isi paket ini hanya file yang berhubungan dengan PWA:
- manifest.webmanifest
- service-worker.js
- pwa-features.js
- promo.json
- _headers
- _redirects
- favicon.png
- apple-touch-icon.png
- icons/amc-logo-v2.png
- icons/amc-splash-logo-v2.jpg
- icons/amc-pwa-192-v2.jpg
- icons/amc-pwa-512-v2.jpg
- icons/amc-pwa-maskable-512-v2.jpg
- apple-touch-icon.png
- icons/amc-favicon-v2.png
- screenshots/mobile-home.png
- screenshots/desktop-home.png
- .well-known/web-app-origin-association
- widgets/*

Tidak ada banner, logo layanan, QRIS mapping, atau aset aplikasi lain di paket ini.
Aset aplikasi milik kamu tetap gunakan folder/file kamu sendiri.

Cara pakai:
1. Extract ZIP.
2. Gabungkan isi folder ini ke root Netlify kamu, bersama index.html dan aset aplikasi kamu.
3. Pastikan index.html punya tag berikut di <head>:
   <link rel="manifest" href="/manifest.webmanifest">
   <meta name="theme-color" content="#0284c7">
   <link rel="icon" href="/icons/amc-favicon-v2.png" type="image/png">
   <link rel="apple-touch-icon" href="/apple-touch-icon.png" type="image/png">
4. Tambahkan sebelum </body> jika belum ada:
   <script src="/pwa-features.js" defer></script>
5. Deploy ulang.
6. Clear service worker/cache lama sebelum cek di PWABuilder.

URL yang perlu tidak 404:
/manifest.webmanifest
/service-worker.js
/favicon.png
/apple-touch-icon.png
/icons/amc-logo-v2.png
/icons/amc-splash-logo-v2.jpg
/icons/amc-pwa-192-v2.jpg
/icons/amc-pwa-512-v2.jpg
/icons/amc-pwa-maskable-512-v2.jpg
/apple-touch-icon.png
/icons/amc-favicon-v2.png
/screenshots/mobile-home.png
/screenshots/desktop-home.png
