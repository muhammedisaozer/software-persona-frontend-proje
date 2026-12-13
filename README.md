<img src="public/favicon.svg" width="40" align="left" alt="" />

# Kitaplığım

Okuduğun, okumakta olduğun ve okumak istediğin kitapları takip edebileceğin bir kitaplık uygulaması.
Web Geliştirme; JavaScript eğitimi bitirme projesi olarak hazırlanmıştır.

🔗 **Canlı demo:** _Netlify linki buraya eklenecek_

![Kitaplığım ekran görüntüsü](screenshots/kitapligim.png)

## Özellikler

| İşlem | Nasıl yapılır |
|---|---|
| ➕ **Ekle** | "Kitap Ekle" butonu. Open Library'de arama yaparak kitap adı, yazar, sayfa sayısı ve kapak otomatik doldurulabilir. |
| 📋 **Listele** | Kitaplar "Okumaya devam et", "Okuma listem" ve "Bitirdiklerim" raflarında yana kaydırılarak listelenir. Arama ve sıralama vardır. |
| ✏️ **Güncelle** | Kapağa veya ✎ butonuna tıklayınca tüm bilgiler düzenlenir. ▶ (okumaya başla), +10 sayfa ve ✓ (bitirdim) butonlarıyla hızlı güncelleme yapılır. |
| 🗑️ **Sil** | "Sil" butonu, onay penceresinden sonra kitabı kaldırır. |

Diğer özellikler:

- Okuma ilerleme çubuğu ve biten kitaplara 1-5 yıldız puan
- Toplam kitap, okunan sayfa ve ortalama puan istatistikleri
- Veriler **LocalStorage**'da saklanır, sayfa yenilense de kaybolmaz
- Kapağı olmayan kitaplar için otomatik renkli kapak
- Şu an okunan kitabı öne çıkaran vitrin bölümü
- Koyu tema, mobil uyumlu tasarım

## Kullanılan teknolojiler

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) (kurulum ve derleme)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Open Library API](https://openlibrary.org/developers/api) (kitap arama ve kapaklar, anahtar gerektirmez)
- LocalStorage (veri saklama)
- Netlify (yayın)

## Klasör yapısı

```
src/
├── components/     # Arayüz parçaları
│   ├── BookCover.tsx       # Kapak görseli / otomatik kapak
│   ├── BookForm.tsx        # Ekleme ve düzenleme formu
│   ├── BookPoster.tsx      # Raftaki tek kitap
│   ├── BookSearch.tsx      # Open Library arama kutusu
│   ├── ConfirmDelete.tsx   # Silme onayı
│   ├── Header.tsx          # Üst menü, arama, sıralama
│   ├── Hero.tsx            # Vitrin ve istatistikler
│   ├── Modal.tsx
│   ├── Shelf.tsx           # Yana kayan kitap rafı
│   ├── StarRating.tsx
│   └── Toast.tsx           # Bilgi mesajı
├── pages/
│   └── LibraryPage.tsx     # Ana sayfa
├── interfaces/
│   └── Book.ts             # Book tipi ve diğer tipler
├── hooks/
│   └── useBooks.ts         # Ekle / güncelle / sil işlemleri
├── services/
│   └── openLibrary.ts      # API istekleri
├── utils/
│   ├── storage.ts          # LocalStorage okuma / yazma
│   └── sampleBooks.ts      # İlk açılıştaki örnek kitaplar
├── App.tsx
├── main.tsx
└── index.css               # Tailwind ve yazı tipleri
```

## Kurulum

Node.js 20 veya üstü gerekir.

```bash
npm install
npm run dev
```

Uygulama http://localhost:5173 adresinde açılır.

Yayın için derleme:

```bash
npm run build
```

## Netlify'a yükleme

Proje kök klasöründeki `netlify.toml` ayarları hazırdır:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Netlify'da "Add new site → Import an existing project" ile GitHub deposunu seçmek yeterlidir.
