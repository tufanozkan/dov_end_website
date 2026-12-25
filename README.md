# DOV Endüstriyel — Kurumsal Web Sitesi

**DOV Endüstriyel Bakım Kimyasalları San. ve Tic. A.Ş.** kurumsal tanıtım, ürün kataloğu ve teknik teklif web sitesi.

## Özellikler

- **Next.js (Pages Router)** + **Tailwind CSS v4** + **Framer Motion**
- **TR / EN Çoklu Dil Desteği** (`localStorage` kalıcı tercih)
- **7 Ürün Grubu / 70+ Ürün Kataloğu** — anlık arama, kategori filtreleme ve iletişim formuna tek tıkla ürün bilgisi aktarma (Teklif İste / Soru Sor)
- **Güvenli İletişim API'si (`/api/contact`)** — Nodemailer SMTP, IP hız sınırlama, origin doğrulama, honeypot ve opsiyonel Cloudflare Turnstile desteği
- **Gizlilik Odaklı Google Haritalar** — kullanıcı onayı olmadan harita yüklenmez
- **Güvenlik Başlıkları** — CSP, HSTS, `X-Frame-Options`, `Permissions-Policy`
- **cPanel (Phusion Passenger) Uyumlu** — `server.js` başlangıç dosyası hazır

## Yerel Kurulum

Gereksinim: Node.js `>= 20.9.0`

```bash
npm install
cp .env.example .env.local
```

`.env.local` dosyasını gerçek SMTP ve opsiyonel harita/Turnstile bilgilerinizle doldurduktan sonra geliştirme sunucusunu başlatın:

```bash
npm run dev
```

## Ortam Değişkenleri (`.env.local`)

Örnek şablon için [`.env.example`](./.env.example) dosyasına bakın. `.env.local` dosyası `.gitignore` kapsamında olduğundan asla Git deposuna eklenmez.

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`: Kurumsal e-posta (SMTP) bilgileri
- `CONTACT_TO_EMAIL`, `CONTACT_FROM_NAME`: İletişim formu alıcı ve gönderici adı
- `NEXT_PUBLIC_SITE_URL`: Canlı site adresi (`sitemap.xml` için)
- `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`: İletişim sayfasındaki Google Haritalar embed URL'i (opsiyonel)
- `ALLOWED_ORIGINS`: İletişim API'sine izin verilen domain listesi
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`: Opsiyonel Cloudflare Turnstile bot koruması

## Üretim Derlemesi & cPanel Deploy

```bash
npm run build
npm start
```

cPanel **Setup Node.js App** için başlangıç dosyası (Application startup file) olarak `server.js` seçilmelidir. Derleme çıktısı (`.next/`) ve ortam değişkenleri sunucuda hazır bulunmalıdır.
