# Movies

Project web berbasis Nuxt untuk aplikasi katalog film. Saat ini project masih berupa fondasi awal: halaman utama menampilkan contoh "Hello World", sedangkan fitur katalog film belum diimplementasikan.

## Teknologi

- **Nuxt 4** — framework aplikasi Vue dengan routing berbasis file, rendering server, dan dukungan static generation.
- **Vue 3** — library untuk membangun antarmuka menggunakan Single-File Components.
- **TypeScript** — dukungan tipe pada kode aplikasi dan konfigurasi.
- **Tailwind CSS 3** — utility-first CSS; diaktifkan melalui modul `@nuxtjs/tailwindcss` dan stylesheet global `app/assets/css/main.css`.
- **Pinia** dan **VueUse** — dependency untuk state management dan composables.
- **Nuxt Image** — modul optimasi gambar.
- **Zod** — library validasi skema.

Pinia, VueUse, Nuxt Image, dan Zod sudah tercantum sebagai dependency; belum tentu semuanya digunakan oleh fitur aplikasi saat ini.

## Persyaratan

- Node.js
- pnpm (direkomendasikan; dapat diaktifkan via `corepack enable` atau dipasang global)

## Menjalankan project

Dari direktori project, pasang dependency lalu jalankan server development:

```bash
pnpm install
pnpm dev

pnpm dev       # Jalankan server development
pnpm build     # Build untuk production
pnpm preview   # Preview hasil build production secara lokal
pnpm generate  # Generate versi statis

pnpm build
pnpm preview
```

app/
app.vue # Root Vue app
pages/
index.vue # Halaman utama
assets/
css/
main.css # Entry stylesheet global Tailwind
nuxt.config.ts # Konfigurasi Nuxt dan modul
