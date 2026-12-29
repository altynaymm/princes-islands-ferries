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

## Şehir Hatları tarifesi Raspberry Pi'den

Şehir Hatları'nın sitesi Cloudflare'in arkasında ve Türkiye dışından gelen istekleri reddediyor (403). Worker yurt dışında çalıştığı için bu siteyi okuyamıyor. Şehir Hatları'nı bu yüzden evdeki Raspberry Pi okuyor: her gece (Pi saatiyle 01:30, İstanbul'da 04:30 ya da yazın 05:30) 6 sayfayı sırayla, aynı okuyucu ve kontrollerle okur, tarifeyi `POST /ingest/sehirhatlari` adresine gizli bir anahtarla gönderir. Site reddederse okumayı hemen bırakır ve tekrar denemez. Worker veriyi yeniden kontrol eder ve yalnızca bilinen hatları kabul eder. Pi kapalıysa eski saatler kalır; bir gece okunamazsa ertesi sabah Tarife kontrolü kayıt açar. Son gönderim `/status.json` içinde `ingest` altında görünür.

Kurulum (bir kez, Raspberry Pi 4, Raspberry Pi OS):

1. Anahtar üret ve Worker'a ekle (Mac'te, depo klasöründe): `openssl rand -hex 32` çıktısını kopyala, sonra `npx wrangler secret put INGEST_TOKEN` ile yapıştır.
2. Pi'ye bağlan: `ssh altynay@raspberrypi.local`
3. Node 22'yi `sudo` gerektirmeden kur ve depoyu indir:
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
   source ~/.bashrc
   nvm install 22
   git clone https://github.com/altynaymm/princes-islands-ferries.git
   cd princes-islands-ferries && npm ci --prefix server
   ```
4. Anahtarı Pi'de depo dışındaki bir dosyaya yaz:
   ```bash
   mkdir -p ~/.config
   printf 'SITE_URL=https://adalar-vapur.altynaymm0.workers.dev\nINGEST_TOKEN=<anahtar>\n' > ~/.config/adalar-vapur.env
   chmod 600 ~/.config/adalar-vapur.env
   ```
5. Elle bir kez dene: `npm run push:sehir-hatlari --prefix server`
6. Zamanlanmış görevi kur: `server/raspberry/install.sh`. Kaldırmak için `server/raspberry/uninstall.sh`. Kayıtlar `~/adalar-vapur.log` dosyasında.

Kod güncellenince Pi'de: `cd ~/princes-islands-ferries && git pull && npm ci --prefix server`.

Anahtarı depoya, sohbete ya da ekran görüntüsüne koyma. Sızarsa yenisini üretip iki yerde de değiştir.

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
- **Prens Tur tarifesi:** görsel olarak yayınlanıyor. Görsel değişince saatler `server/src/services/carriers/prens-tur/transcripts.ts` dosyasına eklenir.
- **Mavi Marmara sefer süreleri:** `server/src/services/carriers/mavi-marmara/config/durations.ts`.

## Yayın ayarları

GitHub'da *Settings → Secrets and variables → Actions*:

| Tür | Ad | Değer |
|---|---|---|
| Secret | `CLOUDFLARE_API_TOKEN` | "Edit Cloudflare Workers" şablonuyla üretilen anahtar |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare hesap kimliği |
