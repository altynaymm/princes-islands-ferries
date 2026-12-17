# Adalar vapur saatleri

Şehir Hatları, Mavi Marmara ve Prens Tur'un Adalar seferlerini tek listede gösteren, internetsiz de çalışan web uygulaması (PWA).

## Nasıl çalışır

1. GitHub Actions günde 4 kez taşıyıcıların sitelerini okur ve `timetable.json` dosyasını üretir.
2. Uygulama bu dosyayla birlikte Cloudflare'de yayınlanır. Çalışan bir sunucu ya da veritabanı yoktur.
3. Telefon dosyayı indirip saklar; arama, geri sayım ve temalar telefonda hesaplanır.

Bir site okunamazsa o hattın eski saatleri yayında kalır ve görev GitHub'da kırmızı görünür.

## Bilgisayarında çalıştırmak

Node 24 gerekir.

```bash
npm install
npm install --prefix server
npm run timetable   # canlı tarifeyi public/timetable.json dosyasına yazar
npm run dev
```

PWA'yı denemek için `npm run build` ve `npm run preview`.

## Testler

```bash
npm test
npm test --prefix server
```

## Klasörler

| Klasör | Görevi |
|---|---|
| `server/src/services` | Siteleri okumak, doğrulamak, tarifeyi üretmek |
| `src/domain` | İş kuralları (React yok) |
| `src/formatters` | Veriyi metne çevirmek |
| `src/services` | Ağ ve telefon belleği |
| `src/hooks` | Kuralları ekrana bağlamak |
| `src/components`, `src/pages` | Görüntü |

## Elle güncellenenler

- **Dini bayramlar:** `src/domain/holidays.ts`, her yıl.
- **Prens Tur tarifesi:** görsel olarak yayınlanıyor. Görsel değişince saatler `server/src/services/prens-tur/transcripts.ts` dosyasına eklenir.
- **Mavi Marmara sefer süreleri:** `server/src/services/mavi-marmara/config/durations.ts`.

## Yayın ayarları

GitHub'da *Settings → Secrets and variables → Actions*:

| Tür | Ad | Değer |
|---|---|---|
| Secret | `CLOUDFLARE_API_TOKEN` | "Edit Cloudflare Workers" şablonuyla üretilen anahtar |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare hesap kimliği |
| Variable | `SITE_URL` | Yayındaki adres. İlk yayından sonra eklenir |
