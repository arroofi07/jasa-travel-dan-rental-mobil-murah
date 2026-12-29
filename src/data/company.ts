export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://pocvidolatebowisata.com";

export const company = {
  name: "CV Idola Tebo Wisata",
  shortName: "Idola Tebo",
  legalName: "CV Idola Tebo Wisata",
  tagline: "Solusi Transportasi Masa Kini",
  description:
    "Travel Padang ke Sibolga, Medan, Palembang, Jambi, serta rute balik seperti travel Medan ke Padang dan travel Palembang ke Padang. Rental mobil, Hiace, paket wisata, dan ambulans door to door di Sumatera.",
  locale: "id_ID",
  language: "id-ID",
  phoneDisplay: "0813-7466-1216",
  phoneE164: "+6281374661216",
  whatsappPrimary: "6281374661216",
  email: "",
  foundingNote: "Melayani travel antarkota di Sumatera sampai tingkat kecamatan.",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61550987104330",
    instagram: "https://www.instagram.com/p/Cxqo44aA3C3/",
    youtube: "https://youtu.be/iD0MgPylb1g",
    tiktok: "https://vt.tiktok.com/ZSNjLqfU2/",
    googleReview: "https://g.page/r/CSbV9xv7gilIEBI/review",
  },
  geo: { latitude: -0.9148, longitude: 100.4596 },
  hours: "Mo-Su 00:00-23:59",
} as const;

export const admins = [
  { name: "Nomor utama", short: "Utama", phone: "0813-7466-1216", wa: "6281374661216", primary: true },
  { name: "Admin Amelia", short: "Amelia", phone: "0831-9384-2848", wa: "6283193842848", primary: false },
  { name: "Admin Aisyah", short: "Aisyah", phone: "0813-6346-0013", wa: "6281363460013", primary: false },
  { name: "Admin Khadijah", short: "Khadijah", phone: "0822-8922-3939", wa: "6282289223939", primary: false },
  { name: "Admin Fatimah", short: "Fatimah", phone: "0821-2182-9706", wa: "6282121829706", primary: false },
  { name: "Admin Siti", short: "Siti", phone: "0822-8922-3939", wa: "6282289223939", primary: false },
  { name: "Admin Fitria", short: "Fitria", phone: "0813-6613-8221", wa: "6281366138221", primary: false },
] as const;

export const offices = [
  {
    id: "padang",
    name: "Kantor Pusat Padang",
    street: "Jl. By Pass SP 4 Ketaping",
    locality: "Kota Padang",
    region: "Sumatera Barat",
    postal: "",
    country: "ID",
    note: "Ketaping, Kota Padang, Sumatera Barat",
    lat: -0.9148,
    lng: 100.4596,
  },
  {
    id: "muara-tebo",
    name: "Perwakilan Muara Tebo",
    street: "Jl. Lintas Muara Tebo Pal 3, sebelah rumah dinas Bupati Tebo",
    locality: "Muara Tebo",
    region: "Jambi",
    postal: "",
    country: "ID",
    note: "Pal 3, Muara Tebo, Jambi",
    lat: -1.4669,
    lng: 102.4361,
  },
  {
    id: "sibolga",
    name: "Titik Sibolga",
    street: "Jl. Horas, pintu keluar Pelabuhan Sambas, depan Hotel Karya Samudra",
    locality: "Sibolga",
    region: "Sumatera Utara",
    postal: "",
    country: "ID",
    note: "Pelabuhan Sambas, Sibolga, Sumatera Utara",
    lat: 1.7427,
    lng: 98.7792,
  },
] as const;

export const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/rute-travel", label: "Rute Travel" },
  { href: "/jasa-ambulance", label: "Ambulance" },
  { href: "/rental-mobil", label: "Rental Mobil" },
  { href: "/rental-hiace", label: "Hiace" },
  { href: "/rental-bus-pariwisata", label: "Bus" },
  { href: "/paket-wisata", label: "Wisata" },
  { href: "/kontak", label: "Kontak" },
] as const;

export const serviceHubs = [
  {
    href: "/rute-travel",
    slug: "rute-travel",
    title: "Rute Travel",
    summary: "Travel Padang ke Sibolga, Medan, Palembang, Jambi, dan rute balik di Sumatera.",
  },
  {
    href: "/jasa-ambulance",
    slug: "jasa-ambulance",
    title: "Jasa Ambulance",
    summary: "Ambulans Padang 24 jam untuk dalam kota, antar kota, dan antarprovinsi.",
  },
  {
    href: "/rental-mobil",
    slug: "rental-mobil",
    title: "Rental Mobil",
    summary: "Sewa Avanza, Calya, Innova, dan unit keluarga plus sopir.",
  },
  {
    href: "/rental-hiace",
    slug: "rental-hiace",
    title: "Rental Mobil Hiace",
    summary: "Sewa Hiace untuk keluarga besar, wisata, atau rombongan.",
  },
  {
    href: "/rental-bus-pariwisata",
    slug: "rental-bus-pariwisata",
    title: "Rental Bus Pariwisata",
    summary: "Bus pariwisata untuk keluarga, study tour, dan instansi.",
  },
  {
    href: "/rental-ambulance",
    slug: "rental-ambulance",
    title: "Rental Ambulance",
    summary: "Sewa ambulans untuk antar pasien dan perjalanan antar kota.",
  },
  {
    href: "/paket-wisata",
    slug: "paket-wisata",
    title: "Paket Wisata",
    summary: "Paket wisata Padang, Bukittinggi, dan destinasi Sumatera.",
  },
] as const;

export const featuredRouteSlugs = [
  "padang-sibolga",
  "padang-jambi",
  "padang-medan",
  "padang-lubuk-linggau",
  "padang-muara-tebo",
  "padang-muara-bungo",
  "padang-palembang",
  "padang-pekanbaru",
] as const;

export const featuredReturnRouteSlugs = [
  "sibolga-padang",
  "jambi-padang",
  "medan-padang",
  "lubuk-linggau-padang",
  "muara-tebo-padang",
  "muara-bungo-padang",
  "palembang-padang",
  "pekanbaru-padang",
] as const;

export const homeFaqs = [
  {
    q: "Berapa harga travel Padang ke Sibolga?",
    a: "Tarif Padang ke Sibolga Rp210.000 per penumpang. Carter satu mobil Rp1.750.000. Perjalanan sekitar 476 km atau 12 jam. Berangkat 10.00, 17.00, dan 20.00 WIB. Konfirmasi tarif terbaru ke admin sebelum berangkat.",
  },
  {
    q: "Berapa harga travel Padang ke Jambi?",
    a: "Tarif Padang ke Jambi Rp300.000 per penumpang, berangkat sore pukul 17.00 WIB. Konfirmasi tarif terbaru ke admin sebelum berangkat.",
  },
  {
    q: "Berapa harga travel Medan ke Padang?",
    a: "Tarif travel Medan ke Padang Rp400.000 per penumpang. Rute balik Padang ke Medan tersedia. Konfirmasi jam berangkat dan kursi ke admin sebelum berangkat.",
  },
  {
    q: "Berapa harga travel Padang ke Palembang?",
    a: "Tarif travel Padang ke Palembang Rp480.000 per penumpang, berangkat sekali sehari pukul 17.00 WIB. Rute balik Palembang ke Padang juga dilayani. Konfirmasi tarif terbaru ke admin.",
  },
  {
    q: "Berapa harga travel Palembang ke Padang?",
    a: "Tarif travel Palembang ke Padang Rp480.000 per penumpang. Rute balik Padang ke Palembang tersedia. Konfirmasi jam berangkat dan kursi ke admin sebelum berangkat.",
  },
  {
    q: "Travel berangkat dari mana?",
    a: "Kantor pusat di Jl. By Pass SP 4 Ketaping, Padang. Perwakilan Muara Tebo di Jl. Lintas Muara Tebo Pal 3, sebelah rumah dinas Bupati Tebo. Beberapa trayek Sibolga menyebut Jl. Horas, Pelabuhan Sambas.",
  },
  {
    q: "Bagaimana cara memesan?",
    a: "Isi formulir di situs atau chat WhatsApp. Kirim trayek, tanggal, jumlah penumpang, titik jemput, dan tujuan. Admin mengonfirmasi kursi, jadwal, dan tarif.",
  },
  {
    q: "Apakah bisa dijemput di rumah?",
    a: "Bisa. Layanan door to door. Sampaikan alamat jemput dan tujuan akhir. Penjemputan juga dilayani di bandara BIM, stasiun, terminal, pelabuhan, hotel, dan rumah di sepanjang lintas.",
  },
  {
    q: "Ada rental mobil dan Hiace?",
    a: "Ada. Pilihan Avanza, Calya, Innova Reborn, dan Hiace. Daftar 2023: rental plus sopir 15 jam Rp450.000 dalam kota dan Rp500.000 luar kota, belum termasuk BBM.",
  },
  {
    q: "Apakah menerima kiriman paket?",
    a: "Ya. CV Idola Tebo Wisata menerima pengiriman paket dan dokumen mengikuti trayek travel.",
  },
  {
    q: "Ada layanan ambulans?",
    a: "Ada. Ambulans Padang 24 jam untuk dalam kota, antar kota, antarprovinsi, hingga luar Pulau Sumatera. Tarif dikonfirmasi admin.",
  },
  {
    q: "Nomor mana yang bisa dihubungi?",
    a: "Nomor utama 0813-7466-1216. Nomor alternatif lain apabila salah satu admin slow respon: Amelia 0831-9384-2848, Aisyah 0813-6346-0013, Khadijah 0822-8922-3939, Fatimah 0821-2182-9706, Siti 0822-8922-3939, dan Fitria 0813-6613-8221.",
  },
] as const;
