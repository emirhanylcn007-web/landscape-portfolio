# OpenCode Görevi — EY Landscape Architecture Portföy Sitesi

Mevcut projeyi incele ve var olan yapıyı bozmadan aşağıdaki marka dosyalarını siteye entegre et.

## Marka dosyalarının konumu

`public/brand/`

- `ey-logo-primary-light.svg`
- `ey-logo-primary-dark.svg`
- `ey-logo-primary-transparent.svg`
- `ey-logo-horizontal-light.svg`
- `ey-logo-horizontal-dark.svg`
- `ey-icon-light.svg`
- `ey-icon-dark.svg`
- `ey-icon-transparent.svg`
- `favicon.svg`
- `app-icon.svg`

## Öncelikli görevler

1. Site başlığında açık arka plan için `ey-logo-horizontal-light.svg` kullan.
2. Koyu arka planlı bölümlerde `ey-logo-horizontal-dark.svg` kullan.
3. Mobil başlıkta alan daraldığında `ey-icon-transparent.svg` kullan.
4. Tarayıcı favicon'unu `/brand/favicon.svg` olarak ayarla.
5. Ana sayfanın hero bölümünde markanın premium, mimari ve peyzaj odaklı kimliğini koru.
6. Logo dosyalarını CSS ile ezme, renklerini değiştirme, filtre uygulama veya SVG içeriğini yeniden çizme.
7. Logoların oranını koru:
   - `width: auto`
   - `height` masaüstünde yaklaşık 42–56 px
   - mobilde yaklaşık 34–42 px
8. Logo çevresinde yeterli boşluk bırak; kenarlara sıkıştırma.
9. Görsel dili şu yönde geliştir:
   - zamansız
   - minimal
   - doğal
   - mimari
   - premium
10. Renk paleti:
   - Siyah: `#0D0D0D`
   - Koyu gri: `#1F1F1F`
   - Adaçayı yeşili: `#8FA68C`
   - Açık bej: `#DED1C4`
   - Kırık beyaz: `#F7F7F4`
   - Bronz-altın vurgu: `#B68C4A`

## Tasarım sistemi

- Başlıklarda zarif ve yüksek kontrastlı bir serif font kullan.
- Arayüz metinlerinde temiz ve hafif bir sans-serif kullan.
- Büyük boşluklar, dengeli grid ve ince ayırıcı çizgiler kullan.
- Aşırı animasyon, yoğun gölge, parlak gradient ve cam efekti kullanma.
- Mikro etkileşimleri sade tut.
- Erişilebilirlik için kontrastı ve klavye navigasyonunu koru.
- Mobil, tablet ve masaüstünde tamamen responsive çalışsın.

## Teknik beklentiler

- Önce proje yapısını analiz et.
- Kullanılan framework ve mevcut component düzenine uy.
- Gereksiz bağımlılık ekleme.
- Mevcut çalışan bölümleri silme.
- Değişiklikleri küçük, anlaşılır component'lere ayır.
- Görsel kırılma veya yatay scroll bırakma.
- Sonunda değiştirdiğin dosyaları ve yaptığın iyileştirmeleri özetle.
- Build ve lint komutlarını çalıştır; hata varsa düzelt.

İlk adım olarak projeyi tara, mevcut ana sayfa ve header yapısını değerlendir, ardından marka dosyalarını entegre ederek tasarımı geliştirmeye başla.
