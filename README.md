# Adalar vapur saatleri

Şehir Hatları, Mavi Marmara ve Prens Tur'un Adalar seferlerini tek listede gösteren, internetsiz de çalışan web uygulaması (PWA).

## Nasıl çalışır

1. Uygulama Cloudflare'de bir Worker olarak yayınlanır (`worker/`). Sunucu ya da veritabanı yönetmek gerekmez.
2. Worker günde 4 kez taşıyıcıların sitelerini okur, tarifeyi doğrular ve saklar.
3. Telefon `/timetable.json` adresinden tarifeyi indirip saklar; arama, geri sayım ve temalar telefonda hesaplanır.

Bir site okunamazsa o hattın eski saatleri yayında kalır. Son yenilemenin sonucu `/status.json` adresinde görünür.

GitHub her sabah 08:41'de yayındaki tarifeye bakar (**Tarife kontrolü**). Bir taşıyıcı 24 saatten uzun süredir okunamıyorsa tek bir kayıt açıp depo sahibine atar, GitHub da ona e-posta gönderir. Kayıt açıkken aynı taşıyıcı için yeni e-posta gelmez; tarife yeniden okununca kayıt kendiliğinden kapanır.

Yolcular yanlış saati uygulamadan bildirebilir ("Saat yanlış mı?"). Bildirim tarifeyi değiştirmez: Worker saklar, **Yolcu bildirimleri** görevi her saat yenilerini bir GitHub kaydında toplayıp depo sahibine atar, GitHub da ona e-posta gönderir. Düzeltme bitince kaydı kapat ama silme: görev kaldığı yeri son kayıttan bulur. Bildirimlerde ad, adres ya da serbest metin yoktur; liste `/reports.json` adresinde görünür.

`public/timetable.json` başlangıç tarifesidir: Worker hiçbir siteyi okuyamasa bile uygulama bu saatlerle açılır. `npm run timetable` ile yenilenir.

## Bilgisayarında çalıştırmak

Node 24 gerekir.

```bash
npm install
npm install --prefix server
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
| `worker` | Yayındaki Worker: zamanlama, saklama, adresler |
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
