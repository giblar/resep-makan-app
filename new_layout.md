# 🍳 Prompt: Recreate Layout & Color Accent - Website Resep Makanan

## 🎯 Tujuan Utama
Buat ulang (redesign) website resep makanan dengan layout yang **menarik, modern, dan tidak terlihat seperti hasil AI generik**. Fokus pada pengalaman visual yang hangat, manusiawi, dan membuat user betah berlama-lama.

---

## 🎨 Arah Desain & Estetika

### Kesan yang Harus Ditimbulkan
- **Handcrafted / artisanal** — seperti dibuat oleh desainer manusia, bukan template AI
- **Hangat & mengundang** — nuansa dapur rumahan, bukan korporat dingin
- **Playful tapi tetap elegan** — hindari kesan kaku atau terlalu minimalis steril
- **Organik** — gunakan bentuk lengkung, asimetri terkontrol, dan tekstur halus

### Hindari (Anti-AI Look)
- ❌ Layout grid kaku yang terlalu simetris sempurna
- ❌ Gradien ungu-biru ala "AI startup"
- ❌ Card polos tanpa karakter
- ❌ Whitespace berlebihan yang terasa kosong
- ❌ Font default sistem (Inter, Roboto tanpa variasi)
- ❌ Ilustrasi flat vektor generik

---

## 🎨 Palet Warna & Aksen

### Warna Dasar
- **Background**: Krem hangat / off-white (`#FAF6F0`, `#FDF8F3`) — bukan putih murni
- **Surface/Card**: Putih gading dengan sedikit warm tint (`#FFFCF8`)

### Aksen Utama (pilih 1 sebagai primary)
- **Terracotta / Bata**: `#C75B39` atau `#D2691E`
- **Oranye kunyit**: `#E8892B`
- **Hijau daun zaitun**: `#6B8E23` / `#7A9B5E`

### Aksen Sekunder
- **Kuning mustard**: `#E3B23C`
- **Merah cabai lembut**: `#B83A2E`
- **Cokelat kayu manis**: `#8B5E3C`

### Aturan Warna
- Gunakan **maksimal 3 warna dominan** + 1 netral
- Aksen warna **konsisten** di tombol, hover, underline, ikon
- Gunakan **subtle color blocking** di section tertentu (bukan full flat)
- Tambahkan **gradient lembut** (dari krem ke peach) hanya di hero, bukan di mana-mana

---

## 📐 Layout yang Direkomendasikan

### Hero Section
- Split layout asimetris (60/40 atau 55/45) — teks kiri, gambar makanan besar kanan
- Gambar makanan **overlap keluar container** sedikit untuk kesan dinamis
- Tambahkan **dekorasi organik**: blob shape, daun, atau garis tangan (hand-drawn scribble)
- Heading besar dengan **mixed typography** (serif + sans)

### Section Resep
- **Masonry grid** atau **bento grid** — bukan grid seragam 3 kolom biasa
- Variasi ukuran card (1 besar + 2 kecil, dst.)
- Card dengan **sudut membulat tidak seragam** (border-radius berbeda per sisi terasa handmade)
- Hover: card **lift + rotate sedikit** (±1-2deg) + shadow melembut

### Navigasi
- Sticky navbar dengan **background transparan → solid saat scroll**
- Active state pakai **underline animasi** (bukan block)
- Mobile: bottom nav atau drawer dengan animasi slide smooth

### Section Kategori
- Chip/tag berbentuk **pill dengan ikon emoji atau SVG custom**
- Horizontal scroll dengan **snap scroll** halus

---

## ✨ Animasi & Interaksi (Prioritas Tinggi)

### Prinsip Animasi
- **Smooth & natural** — easing: `cubic-bezier(0.22, 1, 0.36, 1)` (easeOutQuint)
- Durasi: 200-400ms untuk micro, 500-800ms untuk reveal
- **Tidak berlebihan** — animasi mendukung konten, bukan mengalihkan
- Hormati `prefers-reduced-motion`

### Animasi Wajib
1. **Scroll reveal** — elemen muncul dengan fade + slide up + slight scale
2. **Parallax subtle** di hero (gambar makanan bergerak lebih lambat)
3. **Hover card** — lift, shadow, dan gambar zoom halus (scale 1.05)
4. **Micro-interaction tombol** — ripple, scale down saat click, magnetic hover
5. **Navbar** — shrink + blur backdrop saat scroll
6. **Loading shimmer** untuk skeleton card
7. **Page transition** — fade/slide antar halaman
8. **Counter animasi** (jumlah resep, rating) saat masuk viewport
9. **Marquee halus** untuk testimoni atau kategori (opsional)
10. **Cursor custom** di desktop (opsional, dot + ring follower)

### Library Animasi yang Disarankan
- **GSAP** + ScrollTrigger (untuk kontrol presisi)
- **Framer Motion** (jika React/Next.js)
- **Lenis** untuk smooth scroll
- **AOS** alternatif ringan

---

## 🔤 Tipografi

- **Heading**: Serif karakter kuat — `Fraunces`, `Playfair Display`, `DM Serif Display`, atau `Instrument Serif`
- **Body**: Sans humanis — `Plus Jakarta Sans`, `General Sans`, `Satoshi`, atau `DM Sans`
- **Aksen/script** (opsional, untuk label): `Caveat` atau `Kalam` — gunakan secukupnya
- Kombinasikan **size contrast ekstrem** (heading 4-6rem, body 1rem)
- Line-height body 1.6-1.7 untuk kenyamanan baca

---

## 🖼️ Visual & Konten

- Foto makanan **close-up, natural lighting, tekstur terlihat** — hindari stock foto generik
- Tambahkan **noise texture halus** di background (opacity 3-5%)
- Gunakan **border/shadow berlapis** ala neo-brutalism lembut atau skeuomorphism ringan
- Ikon pakai **custom SVG** atau set dengan stroke konsisten (Lucide/Phosphor)
- Sertakan **elemen dekoratif**: stiker, label harga ala pasar, badge "Chef's Pick"

---

## 📱 Responsivitas & Kenyamanan

- Mobile-first, breakpoint: 640 / 768 / 1024 / 1280
- Touch target minimal 44px
- Animasi tetap smooth di mobile (kurangi parallax di layar kecil)
- Pastikan **kontras teks AA minimum** (cek dengan tool kontras)
- Scroll padding untuk anchor link
- Loading cepat: lazy-load gambar, gunakan format WebP/AVIF

---

## ✅ Checklist Akhir

- [ ] Layout tidak terasa simetris kaku / template AI
- [ ] Palet warna hangat & konsisten dengan aksen jelas
- [ ] Minimal 5 jenis animasi smooth berfungsi
- [ ] Micro-interaction pada semua elemen interaktif
- [ ] Tipografi punya karakter (serif + sans mix)
- [ ] Ada elemen dekoratif handmade/organik
- [ ] Responsive & accessible
- [ ] `prefers-reduced-motion` dihormati
- [ ] Performance: Lighthouse > 90

---

## 💡 Catatan Akhir
Kunci agar **tidak terlihat AI**: berani ambil **keputusan desain yang sedikit "imperfect"** — rotasi kecil, asimetri, warna yang tidak terlalu rapi, teks handwritten. Sentuhan manusia justru ada di detail yang tidak sempurna.