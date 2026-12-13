# 📚 Kitaplığım

Okuduğun, okumakta olduğun ve okumak istediğin kitapları takip edebileceğin bir kitaplık uygulaması.
Web Geliştirme; JavaScript eğitimi bitirme projesi olarak hazırlanmıştır.

🔗 **Canlı demo:** _Netlify linki buraya eklenecek_

![Kitaplığım ekran görüntüsü](screenshots/kitapligim.png)

## Özellikler

| İşlem | Nasıl yapılır |
|---|---|
| ➕ **Ekle** | "Kitap Ekle" butonu. Open Library'de arama yaparak kitap adı, yazar, sayfa sayısı ve kapak otomatik doldurulabilir. |
| 📋 **Listele** | Kitaplar kart olarak listelenir. Duruma göre sekmeler (Tümü / Okunuyor / Okunacak / Bitti), arama ve sıralama vardır. |
| ✏️ **Güncelle** | "Düzenle" ile tüm bilgiler değiştirilebilir. Kart üzerindeki "Okumaya başla", "+10 sayfa" ve "Bitirdim" butonlarıyla hızlı güncelleme yapılır. |
| 🗑️ **Sil** | "Sil" butonu, onay penceresinden sonra kitabı kaldırır. |

Diğer özellikler:

- Okuma ilerleme çubuğu ve biten kitaplara 1-5 yıldız puan
- Toplam kitap, okunan sayfa ve ortalama puan istatistikleri
- Veriler **LocalStorage**'da saklanır, sayfa yenilense de kaybolmaz
- Kapağı olmayan kitaplar için otomatik renkli kapak
- Mobil uyumlu tasarım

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
│   ├── BookCard.tsx        # Tek kitap kartı
│   ├── BookCover.tsx       # Kapak görseli / otomatik kapak
│   ├── BookForm.tsx        # Ekleme ve düzenleme formu
│   ├── BookList.tsx        # Kitap listesi ve boş durum
│   ├── BookSearch.tsx      # Open Library arama kutusu
│   ├── ConfirmDelete.tsx   # Silme onayı
│   ├── Header.tsx
│   ├── Modal.tsx
│   ├── StarRating.tsx
│   ├── StatsBar.tsx        # İstatistik kutuları
│   ├── Toast.tsx           # Bilgi mesajı
│   └── Toolbar.tsx         # Sekmeler, arama, sıralama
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
