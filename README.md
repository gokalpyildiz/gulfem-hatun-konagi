# Gülfem Hatun Konağı · Web Sitesi

Üsküdar'daki Gülfem Hatun Konağı kafe ve restoranının resmi web sitesi.
Saf HTML, CSS ve biraz JavaScript ile yazıldı. Kurulum veya derleme gerektirmez, ücretsiz olarak GitHub Pages'te yayınlanabilir.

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

1. **Menü** (`index.html` ve `en/index.html` içindeki `#menu` bölümü). Şu anki yemekler **örnektir**. Kendi ürünlerinizi yazın. Fiyat eklemek için yemek adından sonra `<span class="price">₺350</span>` ekleyin. Menünüz güncellendiğinde "Örnek menüdür…" yazan `<p class="sample">` satırını silin.
   Menüyü resim veya PDF olarak değil, bu şekilde **yazı olarak** tutmak önemlidir, çünkü Google yalnızca yazıyı okuyabilir. "Üsküdar makarna" gibi aramalarda çıkmanızı bu sağlar.
2. **Hakkımızda metni**: Sokağın adını Gülfem Hatun Camii'nden aldığını anlatan bir taslak yazdım. Kendi hikâyenizi ekleyin: konağın geçmişi, mutfağın sahibi, imza yemekleriniz…
3. **WhatsApp**: Butonlar 0542 289 29 25 numarasına gidiyor. Bu numarada WhatsApp (tercihen WhatsApp Business) olduğundan emin olun.
4. **Saatler**: Her gün 10:00–24:00 olarak girildi (Apple Haritalar'daki bilgiye göre). Değişirse 3 yere bakın: sayfadaki yazılar, `openingHoursSpecification` (JSON-LD) ve `assets/js/main.js` içindeki `OPEN_HOUR` / `CLOSE_HOUR`.
5. **Linkler**: Tripadvisor ve Instagram linklerine bir kez tıklayıp doğru sayfaya gittiklerini kontrol edin.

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

## GitHub'a yüklemek

Proje bir git deposu olarak hazır ve ilk commit atıldı. GitHub'a göndermek için:

```bash
cd ~/development/gulfem-hatun-konagi
gh repo create gulfem-hatun-konagi --public --source=. --remote=origin --push
```

Ücretsiz GitHub hesabında Pages için deponun **public** olması gerekir. Sitede gizli bilgi yok.

GitHub Pages'i açmak için: GitHub'da depo → **Settings → Pages** → *Source: Deploy from a branch* → `main` / `(root)` → **Save**.
Birkaç dakika içinde site `https://<kullanıcı-adınız>.github.io/gulfem-hatun-konagi/` adresinde yayında olur (alan adı bağlanana kadar önizleme adresi olarak kullanabilirsiniz).

## En son: alan adını bağlamak

`gulfemhatunkonagi.com` alan adı **zaten kayıtlı**: Natro (Nics Telekomünikasyon) üzerinden 29.10.2024'te alınmış, **29.10.2027'ye kadar geçerli**. Şu an Natro'nun park sayfasını gösteriyor. Yeni bir .com almanıza gerek yok; hesabın sizde (ya da işletmenizin adına) olduğundan emin olun ve **otomatik yenilemeyi açın**.

Hazır olduğunuzda:

1. Proje köküne içinde yalnızca `gulfemhatunkonagi.com` yazan `CNAME` adlı bir dosya ekleyip commit/push edin. (Ya da GitHub → Settings → Pages → *Custom domain* alanına yazın.)
2. Natro paneli → Alan Adlarım → gulfemhatunkonagi.com → **DNS Yönetimi**:
   - Varsa **park sayfası / web yönlendirme** özelliğini kapatın.
   - `@` için var olan A kaydını (`85.159.66.93`) silin, yerine şu 4 A kaydını ekleyin:
     `185.199.108.153` · `185.199.109.153` · `185.199.110.153` · `185.199.111.153`
   - `www` için CNAME: `<kullanıcı-adınız>.github.io` (mevcut natrocdn yönlendirmesini silin)
   - **MX kayıtlarına (mx-01 / mx-02.kurumsaleposta.com) dokunmayın.** Bunlar kurumsal e-postanız içindir.
3. DNS 1–24 saat içinde yayılır. Sonra GitHub → Settings → Pages → **Enforce HTTPS** kutusunu işaretleyin (SSL ücretsizdir).
4. Güvenlik için GitHub → Settings (hesap) → Pages → **Verified domains** bölümünden alan adını doğrulayın.

Ek ücretli bir şey gerekmez: hosting ve SSL GitHub Pages'te ücretsizdir. Natro'dan hosting paketi almanıza gerek yok.

İsteğe bağlı: `gulfemhatunkonagi.com.tr` şu an boşta. Markanızı korumak isterseniz alıp `.com`'a yönlendirebilirsiniz. Zorunlu değil.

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
