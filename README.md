# CV Idola Tebo Wisata

Situs travel, rental mobil, Hiace, bus, wisata, dan ambulance untuk CV Idola Tebo Wisata. Dibangun dengan Next.js App Router, halaman di-prerender, dan metadata SEO per rute.

## Menjalankan

```bash
bun dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Deploy Dokploy

Aplikasi ini disiapkan sebagai image Docker production.

1. Push repo ke Git yang terhubung ke Dokploy.
2. Buat Application baru.
3. Build type: `Dockerfile`.
4. Docker File: `Dockerfile`.
5. Docker Context Path: `.`
6. Docker Build Stage: kosongkan, agar memakai stage `runner`.
7. Environment / Build arguments:
   - `NEXT_PUBLIC_SITE_URL=https://beritatransport.com`
8. Domain: `beritatransport.com`, container port `3000`.
9. Aktifkan HTTPS, lalu redirect `www.beritatransport.com` ke `https://beritatransport.com`.
10. Deploy.

Container mendengarkan `0.0.0.0:3000`. Image memakai Bun untuk memasang dependensi, lalu Node.js 22 untuk `next build` dan menjalankan server. Build menghasilkan sekitar 1.373 halaman, jadi VPS sebaiknya punya RAM cukup untuk `next build`.

Uji lokal jika Docker tersedia:

```bash
docker build -t idola-tebo --build-arg NEXT_PUBLIC_SITE_URL=https://beritatransport.com .
docker run --rm -p 3000:3000 idola-tebo
```

## SEO

- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`
- Setiap rute travel punya title, description, canonical, FAQ, dan JSON-LD sendiri
- Domain kanonik default: `https://beritatransport.com`
- Domain kanonik juga bisa diatur lewat `NEXT_PUBLIC_SITE_URL`

Setelah deploy, verifikasi `https://beritatransport.com` di Google Search Console lalu kirim `https://beritatransport.com/sitemap.xml`.
