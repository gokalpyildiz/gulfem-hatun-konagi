# Gülfem Hatun Konağı · Web Sitesi

Üsküdar'daki Gülfem Hatun Konağı kafe ve restoranının resmi web sitesi.
Saf HTML, CSS ve biraz JavaScript ile yazıldı. Kurulum veya derleme gerektirmez, Vercel'de yayınlanır (aşağıda "Yayınlamak" bölümüne bakın).

- Türkçe sayfa: `index.html`
- İngilizce sayfa: `en/index.html`

## Bilgisayarda açmak

`index.html` dosyasına çift tıklamanız yeterli. Gerçek sunucuya yakın bir önizleme isterseniz proje klasöründe şunu çalıştırın:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini açın.

## Klasör yapısı

```
index.html            Türkçe ana sayfa
en/index.html         İngilizce sayfa
404.html              Bulunamayan sayfa ekranı
assets/css/style.css  Tüm tasarım
assets/js/main.js     "Şu an açık" durumu, bugünün vurgulanması, harita yükleme
assets/img/           Favicon, uygulama ikonları, paylaşım görseli (og-image.jpg)
images/               Kendi fotoğraflarınız için
sitemap.xml           Google için site haritası
robots.txt            Arama motoru izinleri
site.webmanifest      Telefonda "ana ekrana ekle" bilgileri
```

## Yayına almadan önce mutlaka düzenleyin

1. **Menü** (`index.html` ve `en/index.html` içindeki `#menu` bölümü). Ürünler, açıklamalar, fiyatlar ve fotoğraflar masadaki QR menüden ([menu-online.co](https://menu-online.co/glfmhtn/bah%C3%A7e-1/menu)) Aralık 2026'da aktarıldı. Ürün fotoğrafları `images/menu/` klasöründe. Her kategori `<section class="mpanel">` içinde, her ürün bir `<li>` satırı: adı `<h4>`, fiyatı `<span class="price">₺490</span>`, açıklaması `<p>`. QR menüde fiyat değişince sitedeki fiyatları da güncellemeyi unutmayın (iki dilde).
   Menüyü resim veya PDF olarak değil, bu şekilde **yazı olarak** tutmak önemlidir, çünkü Google yalnızca yazıyı okuyabilir. "Üsküdar makarna" gibi aramalarda çıkmanızı bu sağlar.
2. **Hakkımızda metni**: Sokağın adını Gülfem Hatun Camii'nden aldığını anlatan bir taslak yazdım. Kendi hikâyenizi ekleyin: konağın geçmişi, mutfağın sahibi, imza yemekleriniz…
3. **WhatsApp ve rezervasyon**: Butonlar 0542 289 29 25 numarasına gidiyor. Bu numarada WhatsApp (tercihen WhatsApp Business) olduğundan emin olun. Rezervasyon butonları önce küçük bir pencere açar: kişi sayısı, açık/kapalı alan, tarih ve saat seçilir, ardından bu bilgiler hazır bir mesaj olarak WhatsApp'ta açılır (`assets/js/reserve.js`). Saat seçenekleri 12:00–23:00 arasıdır; saatler değişirse dosyanın başındaki `OPEN` / `LAST` değerlerini de güncelleyin. Açık alanınız yoksa ya da kapanırsa, aynı dosyadaki `areas` listesinden `out` seçeneğini kaldırın.
4. **Saatler**: Her gün 12:00–24:00 olarak girildi. Değişirse 3 yere bakın: sayfadaki yazılar, `openingHoursSpecification` (JSON-LD) ve `assets/js/main.js` içindeki `OPEN_HOUR` / `CLOSE_HOUR`.
5. **Linkler**: Tripadvisor ve Instagram linklerine bir kez tıklayıp doğru sayfaya gittiklerini kontrol edin.
6. **Şefin önerileri**: Menüde `class="pick"` olan ürünlerde kırmızı "Şefin önerisi" etiketi çıkar (şu an kıymalı siron, momo, Gülfem özel makarna, Anatolia pizza, Gülfem özel tatlı). Değiştirmek için ürünün `<li>` satırındaki `class="pick"` ve `<span class="badge">…</span>` parçalarını başka bir ürüne taşıyın (iki dilde).
7. **Mevsim şeridi**: Giriş bölümünün altındaki şerit aya göre kendiliğinden değişir (kış, ilkbahar, yaz, sonbahar). Metinler `assets/js/main.js` içindeki `SEASONS` listesinde.
8. **"Cuma ve cumartesi akşamları erken doluyoruz" notu**: Rezervasyon bölümünde ve rezervasyon penceresinde (cuma/cumartesi seçilince) görünür. Doğru değilse kaldırın: sayfadaki `<p class="busy">` satırı ve `assets/js/reserve.js` içindeki `busy` metni.

## Sahnedeki oyunlar

Ana sayfadaki konak çiziminde dört karaktere tıklanabilir. Kodu `assets/js/play.js` dosyasında, görünümü `assets/css/style.css` içinde.

- **Kedi**: Mırlar (ses tarayıcıda üretilir, dosya yok) ve tüy oyunu açılır.
- **Şef**: Siparişe göre pizza hazırlanan oyun açılır.
- **Garson**: Misafirlerin istediklerini tepsiyle masalara yetiştirilen 60 saniyelik servis oyunu açılır.
- **Üst kattaki misafirler**: Menüdeki gerçek yemek fotoğraflarıyla bir hafıza oyunu açılır. Fotoğraflar menü bölümünden otomatik alınır; menü güncellendiğinde oyun da güncellenir.

## Fotoğraf eklemek (satışı en çok artıracak adım)

Restoran sitelerinde gerçek fotoğraflar her şeyden çok satar. Önerilen adımlar:

1. 6–12 iyi fotoğraf seçin: konağın dışı, salon, en sevilen 4–6 tabak, kahve/tatlı.
2. Fotoğrafları 1600 px genişliğe küçültüp **WebP** veya JPG olarak kaydedin (her biri 300 KB'tan küçük olsun). Ücretsiz araç: [squoosh.app](https://squoosh.app)
3. Dosya adlarını anlamlı verin: `uskudar-kafe-tiramisu.webp`, `gulfem-hatun-konagi-salon.webp`
4. `images/` klasörüne koyun ve `#menu` bölümünden önce şu bölümü ekleyin:

```html
<section id="galeri" class="band" aria-labelledby="h-galeri">
  <div class="wrap">
    <h2 id="h-galeri">Konaktan kareler</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px">
      <img src="images/gulfem-hatun-konagi-salon.webp" alt="Gülfem Hatun Konağı'nın aydınlık salonu" width="800" height="600" loading="lazy" style="border-radius:16px;width:100%;height:auto">
      <!-- diğer fotoğraflar… -->
    </div>
  </div>
</section>
```

Her fotoğrafa **açıklayıcı bir `alt` metni** yazın. Google Görseller'de çıkmanızı sağlar.

## Yayınlamak: GitHub + Vercel

Kod GitHub'da (`gokalpyildiz/gulfem-hatun-konagi`). Site Vercel'de yayınlanır: `main` dalına her push'ta Vercel siteyi birkaç saniyede yeniden yayınlar. Derleme adımı yoktur; dosyalar olduğu gibi sunulur.

### 1. Vercel projesini kurmak (bir kez)

1. [vercel.com](https://vercel.com) → **Sign up / Log in → Continue with GitHub**. Ücretsiz *Hobby* planı yeterli. (İşletme sitesi olduğu için Vercel'in kurallarına göre *Pro* plan önerilir; trafik küçükken Hobby ile başlanabilir.)
2. **Add New… → Project** → `gulfem-hatun-konagi` deposunu **Import** edin.
3. Ayarlar:
   - *Framework Preset*: **Other**
   - *Build Command*: boş bırakın
   - *Output Directory*: boş bırakın (kök dizin)
4. **Deploy**. Site birkaç saniyede `https://gulfem-hatun-konagi.vercel.app` gibi bir önizleme adresinde açılır.

### 2. Alan adını bağlamak

Sitenin adresi **`www.gulfemhatunkonagi.com.tr`**. Alan adı Natro üzerinden 07.12.2026'da alındı, 06.12.2027'ye kadar geçerli. Natro'da **otomatik yenilemeyi açın**. (`gulfemhatunkonagi.com` başkasına ait; sitede kullanılmıyor.)

Sitedeki canonical adresler, `sitemap.xml`, `robots.txt`, paylaşım (Open Graph) ve yapısal veri adresleri `https://www.gulfemhatunkonagi.com.tr/` olarak yazıldı. Ana adres değişirse bu dosyalarda da değiştirin.

1. Vercel → proje → **Settings → Domains → Add Existing** → `gulfemhatunkonagi.com.tr` ekleyin. Vercel `www.gulfemhatunkonagi.com.tr` adresini ana adres yapar, `gulfemhatunkonagi.com.tr` adresini ona yönlendirir (308). Böyle kalsın.
2. Vercel her satırın altında hangi DNS kayıtlarını istediğini gösterir (satırdaki *Invalid Configuration* yazısına tıklayın). **Ekranda yazanı kullanın**:
   - `www` için **CNAME** kaydı: projeye özel bir değer (ör. `…vercel-dns-017.com`)
   - `@` için **A** kaydı: Vercel'in gösterdiği IP
3. Natro paneli → Alan Adlarım → gulfemhatunkonagi.com.tr:
   - Nameserver'lar `ns1.natrohost.com` / `ns2.natrohost.com` olmalı (DNS Yönetimi ancak öyleyken çalışır).
   - **Park sayfası / web yönlendirme** özelliği açıksa kapatın.
   - **DNS Yönetimi**'nde `@` için var olan A kaydını silip Vercel'in A kaydını, `www` için Vercel'in CNAME kaydını ekleyin.
   - İleride kurumsal e-posta alırsanız eklenecek **MX kayıtlarına** dokunmayın.
4. DNS birkaç dakika ile 24 saat arasında yayılır. Vercel'deki alan adı satırı **Valid Configuration** olunca site yayında demektir. SSL (https) sertifikası otomatik ve ücretsizdir.

Natro'dan hosting paketi almanıza gerek yok; hosting Vercel'de.

### 3. Eski GitHub Pages yayınını kapatmak

Site daha önce GitHub Pages'te de yayındaydı. Aynı sitenin iki adreste durmaması için: GitHub → depo → **Settings → Pages → Unpublish site** (ya da *Source: None*).

### Güncelleme yapmak

Dosyayı düzenleyin, sonra:

```bash
git add -A && git commit -m "Menü fiyatları güncellendi" && git push
```

Vercel birkaç saniye içinde yeni hâli yayınlar. *Deployments* sekmesinden eski bir sürüme tek tıkla geri dönülebilir.


## Arama motorlarında öne çıkmak: yapılacaklar listesi

Sitede teknik SEO hazır: başlık ve açıklamalar, `Restaurant` yapısal verisi (adres, koordinat, saat, telefon, mutfak), SSS verisi, Türkçe/İngilizce `hreflang`, site haritası, hızlı ve mobil uyumlu sayfa, paylaşım görseli. Ama yerel bir restoranı asıl öne çıkaran şeyler sitenin dışındadır:

1. **Google İşletme Profili (en önemlisi).** "Üsküdar kafe", "Üsküdar'da nerede yenir" aramalarında haritada çıkmanızı bu sağlar. [business.google.com](https://business.google.com) adresinden işletmeyi sahiplenin. Kategori: Restoran (ek: Kafe). Saatleri, telefonu, web sitesini, menüyü ve **en az 15–20 fotoğrafı** girin. Haftada bir gönderi paylaşın.
2. **Yorum toplayın.** Google profilinizdeki "yorum isteyin" linkini QR koda çevirip masalara ve hesap fişine koyun. Her yoruma (olumsuzlara da) nazikçe cevap verin.
3. **Google Search Console.** [search.google.com/search-console](https://search.google.com/search-console) → alan adını ekleyin (Natro DNS'ine bir TXT kaydı eklenir) → `sitemap.xml` gönderin.
4. **Apple Business Connect.** Apple Haritalar kaydınız zaten var; [businessconnect.apple.com](https://businessconnect.apple.com) üzerinden sahiplenip web sitesi ve fotoğraf ekleyin.
5. **Yandex İşletme** ve **Bing Places**. Türkiye'de Yandex Haritalar çok kullanılır, kayıt ücretsizdir.
6. **Tripadvisor sahip hesabı** (ücretsiz): fotoğraf ve web sitesi ekleyin.
7. **Instagram biyografisine** web sitesi linkini koyun.
8. **Her yerde aynı bilgi (NAP).** İsim, adres ve telefonun Google, Apple, Yandex, Tripadvisor, Instagram ve sitede birebir aynı yazılması sıralamayı güçlendirir: *Gülfem Hatun Konağı · Gülfem Sk. No:14, 34672 Üsküdar/İstanbul · 0542 289 29 25*
9. Paket servis yapıyorsanız Yemeksepeti / Trendyol Yemek / Getir linklerini siteye ekleyin.

Sabırlı olun: Google İşletme Profili birkaç gün içinde etki gösterir. Sitenin aramalarda yükselmesi genelde birkaç hafta ile birkaç ay sürer.
