<img src="public/favicon.svg" width="40" align="left" alt="" />

# Kitaplığım

Okuduğum, okumakta olduğum ve okumak istediğim kitapları takip edebilmek için yaptığım bir kitaplık uygulaması.
Software Persona **Web Geliştirme; JavaScript** eğitiminin bitirme projesi olarak yaptım.

🔗 **Canlı demo:** https://okuma-kitapligim.netlify.app

![Kitaplığım ekran görüntüsü](screenshots/kitapligim.png)

![Kitap detay sayfası](screenshots/detay.png)

## Özellikler

| İşlem | Nasıl yapılıyor |
|---|---|
| ➕ **Ekle** | "Kitap Ekle" butonuna basıyorsun. Open Library'de kitabı aratırsan adı, yazarı, sayfa sayısı ve kapağı kendiliğinden doluyor. |
| 📋 **Listele** | Kitaplar "Okumaya devam et", "Okuma listem" ve "Bitirdiklerim" raflarında yana kaydırarak görünüyor. Arama ve sıralama da var. |
| ✏️ **Güncelle** | ✎ butonuyla kitabın bütün bilgilerini düzenleyebiliyorsun. ▶ (okumaya başla), +10 sayfa ve ✓ (bitirdim) butonlarıyla hızlıca güncelleyebiliyorsun. Detay sayfasından da kaldığın sayfayı, durumu ve puanı değiştirebiliyorsun. |
| 🗑️ **Sil** | "Sil" butonuna basınca önce onay soruyor, sonra kitabı siliyor. |

Bunların dışında eklediklerim:

- **Kitap detay sayfası** (`/kitap/:id`): büyük kapak, durum, ilerleme, puan, notlar, okuma geçmişi ve aynı türdeki diğer kitaplar
- **Yıllık sayfa hedefi:** "Bu yıl 2.000 sayfa okuyacağım" gibi bir hedef koyabiliyorsun, halkada yüzde kaçta olduğun ve günde kaç sayfa okuman gerektiği çıkıyor
- **Türler:** Her kitaba tür seçebiliyorsun, ana sayfada türe göre filtreleyebiliyorsun
- **Okuma geçmişi:** Sayfa her ilerlediğinde tarihiyle kaydediliyor, hedef de buna göre hesaplanıyor

- Okuma ilerleme çubuğu ve biten kitaplara 1-5 yıldız puan
- Toplam kitap, okunan sayfa ve ortalama puan istatistikleri
- Veriler **LocalStorage**'da tutuluyor, sayfayı yenileyince kaybolmuyor
- Kapağı olmayan kitaplara renkli bir kapak çıkıyor
- Şu an okuduğum kitap en üstte vitrinde görünüyor
- Koyu tema, telefonda da düzgün görünüyor

## Kullandıklarım

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [React Router](https://reactrouter.com) (sayfalar arası geçiş için)
- [Vite](https://vite.dev) (kurulum ve derleme için)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Open Library API](https://openlibrary.org/developers/api) (kitap arama ve kapaklar için, API anahtarı istemiyor)
- LocalStorage (verileri tutmak için)
- Netlify (yayınlamak için)

## Klasör yapısı

```
src/
├── components/     # Sayfalarda kullandığım parçalar
│   ├── BookCover.tsx       # Kitap kapağı
│   ├── BookForm.tsx        # Ekleme ve düzenleme formu
│   ├── BookPoster.tsx      # Raftaki kitap
│   ├── BookSearch.tsx      # Open Library arama kutusu
│   ├── ConfirmDelete.tsx   # Silme onayı
│   ├── GenreFilter.tsx     # Tür filtresi
│   ├── GoalForm.tsx        # Hedef koyma penceresi
│   ├── GoalRing.tsx        # Hedef halkası
│   ├── Header.tsx          # Üst menü, arama, sıralama
│   ├── Hero.tsx            # Vitrin ve istatistikler
│   ├── Logo.tsx
│   ├── Modal.tsx
│   ├── Shelf.tsx           # Yana kayan raf
│   ├── StarRating.tsx
│   └── Toast.tsx           # Alttaki küçük bilgi mesajı
├── pages/
│   ├── LibraryPage.tsx     # Ana sayfa (/)
│   ├── BookDetailPage.tsx  # Kitap detay sayfası (/kitap/:id)
│   └── NotFoundPage.tsx    # Sayfa bulunamadı
├── interfaces/
│   └── Book.ts             # Kitap, tür, okuma kaydı ve hedef tipleri
├── context/
│   ├── LibraryContext.ts
│   └── LibraryProvider.tsx # Ekle, güncelle, sil ve LocalStorage burada
├── hooks/
│   └── useLibrary.ts       # Sayfalardan verilere ulaşmak için
├── services/
│   └── openLibrary.ts      # API istekleri
├── utils/
│   ├── storage.ts          # LocalStorage'a yazma ve okuma
│   ├── sampleBooks.ts      # İlk açılışta gelen örnek kitaplar
│   └── dates.ts            # Tarihle ilgili küçük fonksiyonlar
├── App.tsx
├── main.tsx
└── index.css               # Tailwind ve yazı tipleri
```

## Çalıştırmak için

Node.js 20 veya üstü lazım.

```bash
npm install
npm run dev
```

Sonra http://localhost:5173 adresinden açabilirsin.

Yayın için derlemek istersen:

```bash
npm run build
```

## Netlify

`netlify.toml` dosyasında ayarlar hazır:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Netlify'da "Add new site → Import an existing project" deyip GitHub deposunu seçmek yetiyor.
