# CV Idola Tebo Wisata

Situs travel, rental mobil, Hiace, bus, wisata, dan ambulance untuk CV Idola Tebo Wisata. Dibangun dengan Next.js App Router, halaman di-prerender, dan metadata SEO per rute.

## Menjalankan

```bash
bun dev
```

Buka [http://localhost:3000](http://localhost:3000).

## SEO

- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`
- Setiap rute travel punya title, description, canonical, FAQ, dan JSON-LD sendiri
- Domain kanonik diatur lewat `NEXT_PUBLIC_SITE_URL`

Setelah deploy, verifikasi domain di Google Search Console lalu kirim sitemap.
