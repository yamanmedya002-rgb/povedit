# POV — Yapay Zeka Müzik Stüdyosu Web Sitesi

NOV Production sitesinin yapısı temel alınarak, müzik hizmetlerine özel ve **mor-mavi dijital temayla** hazırlanmış statik web sitesi. Sunucu, veritabanı veya derleme gerektirmez; dosyaları olduğu gibi yayınlamanız yeterlidir.

## Sayfalar

| Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa: hero (canlı ses dalgası), rakamlar, hizmetler, paketler, kimin için, süreç, türler, SSS, iletişim |
| `paketler.html` | 3 paket, karşılaştırma tablosu, ek hizmetler, paket SSS |
| `siparis.html` | 5 adımlı sipariş sihirbazı → siparişi hazır WhatsApp mesajı olarak açar |
| `ornekler.html` | Örnek şarkı oynatıcısı (dosya eklenince otomatik görünür) + tür vitrini |
| `nasil-calisir.html` | Üretim süreci, ne gönderilmeli, ses kaydı ipuçları, revizyon kuralları |
| `rehber.html` | SEO rehberi: "Yapay zeka ile şarkı nasıl yapılır?" |
| `iletisim.html` | WhatsApp / telefon / saatler + hızlı mesaj formu |
| `calisma-kosullari.html`, `odeme-ve-iade.html`, `kvkk.html`, `gizlilik.html`, `iletisim-politikasi.html` | Yasal sayfalar |
| `404.html` | Bulunamayan sayfa |
| `teslim/index.html` | Müşteriye özel şarkı teslim sayfası (dinle + indir + sesli asistan) |

Ortak dosyalar: `assets/css/style.css` (tüm tasarım), `assets/js/main.js` (animasyonlar, menü, SSS), `assets/js/asistan.js` (POV Asistan sohbet penceresi), `assets/js/siparis.js`, `assets/js/ornekler.js`.

## Bilgisayarda açmak

`index.html` dosyasına çift tıklamanız yeterli. (Teslim sayfası tarayıcı güvenliği nedeniyle yalnızca yayındayken çalışır.)

## Yayına almak (GitHub Pages, NOV ile aynı yöntem)

1. Bu klasörün içeriğini yeni bir GitHub deposuna yükleyin.
2. Depo → Settings → Pages → "Deploy from a branch" → `main` / `root`.
3. Alan adı: **povedit.com.tr** (`CNAME` dosyasında tanımlı; SEO etiketleri, `sitemap.xml`, `robots.txt` bu adrese göre ayarlı).

## Sık yapılacak değişiklikler

- **Telefon / WhatsApp:** `0533 151 04 19` ve `905331510419` geçen yerler (HTML dosyaları, `asistan.js`, `teslim/index.html`).
- **Fiyatlar:** `9.999`, `13.999`, `16.999` geçen yerler — `index.html`, `paketler.html`, `siparis.html` (en alttaki `POV_PAKETLER` satırı dahil), `rehber.html`, `assets/js/asistan.js`.
- **Renkler:** `assets/css/style.css` en üstteki `:root` bölümü.
- **Asistan cevapları:** `assets/js/asistan.js` içindeki `BILGI` listesi.
- **Google Ads / Analytics:** Etiket kodunu her sayfanın `<head>` bölümüne ekleyin (NOV'daki gibi).

## Örnek şarkı eklemek

1. Ses dosyasını `assets/muzik/` klasörüne koyun (klasörü oluşturun).
2. `assets/js/ornekler.js` dosyasının başındaki listeye bir satır ekleyin:
   ```js
   { baslik: "Elif'e Doğum Günü", tur: "Pop", paket: "Özel Şarkı", dosya: "assets/muzik/elif.mp3", kapak: "" },
   ```

## Şarkı teslim etmek

1. Şarkı dosyasını herhangi bir yere yükleyin (GitHub Releases, Google Drive doğrudan bağlantı vb.).
2. `teslim/d/` klasörüne rastgele bir kodla JSON dosyası ekleyin, ör. `teslim/d/k7x9p2qa.json`:
   ```json
   {
     "musteri": "Elif Hanım",
     "baslik": "Elif'e Doğum Günü Şarkısı",
     "tarih": "2026-12-20",
     "dosyalar": [
       { "ad": "elif-dogum-gunu.mp3", "url": "https://...", "boyut": 8123456 }
     ]
   }
   ```
3. Müşteriye `https://povedit.com.tr/teslim/?k=k7x9p2qa` bağlantısını gönderin.

NOV'daki teslim dosya biçimiyle aynıdır; mevcut yükleme aracınız küçük bir ayarla bu klasöre de yazabilir. İsteğe bağlı `"ses": "KOD.mp3"` alanıyla kişiye özel karşılama sesi de çalınır.

## Kontrol edilmesi gerekenler

- Paket fiyatları, teslim süreleri ve revizyon hakları önerilen değerlerdir; kendi kararınıza göre düzenleyin.
