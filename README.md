<img src="public/favicon.svg" width="40" align="left" alt="" />

# Kitaplığım

Okuduğun, okumakta olduğun ve okumak istediğin kitapları takip edebileceğin bir kitaplık uygulaması.
Software Persona **Web Geliştirme; JavaScript** eğitimi bitirme projesi olarak hazırlanmıştır.

🔗 **Canlı demo:** https://software-persona-frontend-proje.netlify.app

![Kitaplığım ekran görüntüsü](screenshots/kitapligim.png)

![Kitap detay sayfası](screenshots/detay.png)

## Özellikler

| İşlem | Nasıl yapılır |
|---|---|
| ➕ **Ekle** | "Kitap Ekle" butonu. Open Library'de arama yaparak kitap adı, yazar, sayfa sayısı ve kapak otomatik doldurulabilir. |
| 📋 **Listele** | Kitaplar "Okumaya devam et", "Okuma listem" ve "Bitirdiklerim" raflarında yana kaydırılarak listelenir. Arama ve sıralama vardır. |
| ✏️ **Güncelle** | ✎ butonuyla tüm bilgiler düzenlenir. ▶ (okumaya başla), +10 sayfa ve ✓ (bitirdim) butonlarıyla hızlı güncelleme yapılır. Detay sayfasında kaldığın sayfa, durum ve puan doğrudan değiştirilebilir. |
| 🗑️ **Sil** | "Sil" butonu, onay penceresinden sonra kitabı kaldırır. |

Diğer özellikler:

- **Kitap detay sayfası** (`/kitap/:id`): büyük kapak, durum, ilerleme, puan, notlar, okuma geçmişi ve aynı türden diğer kitaplar
- **Yıllık sayfa hedefi:** "Bu yıl 2.000 sayfa okuyacağım" gibi bir hedef koyulur, ilerleme halkasında yüzde ve günde kaç sayfa okunması gerektiği gösterilir
- **Türler:** Her kitaba tür seçilebilir, ana sayfada türe göre filtrelenir
- **Okuma geçmişi:** Her sayfa ilerlemesi tarihiyle kaydedilir, hedef bu kayıttan hesaplanır

- Okuma ilerleme çubuğu ve biten kitaplara 1-5 yıldız puan
- Toplam kitap, okunan sayfa ve ortalama puan istatistikleri
- Veriler **LocalStorage**'da saklanır, sayfa yenilense de kaybolmaz
- Kapağı olmayan kitaplar için otomatik renkli kapak
- Şu an okunan kitabı öne çıkaran vitrin bölümü
- Koyu tema, mobil uyumlu tasarım

## Kullanılan teknolojiler

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [React Router](https://reactrouter.com) (sayfa geçişleri)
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
│   ├── GenreFilter.tsx     # Tür filtresi
│   ├── GoalForm.tsx        # Hedef belirleme penceresi
│   ├── GoalRing.tsx        # Hedef ilerleme halkası
│   ├── Header.tsx          # Üst menü, arama, sıralama
│   ├── Hero.tsx            # Vitrin ve istatistikler
│   ├── Logo.tsx
│   ├── Modal.tsx
│   ├── Shelf.tsx           # Yana kayan kitap rafı
│   ├── StarRating.tsx
│   └── Toast.tsx           # Bilgi mesajı
├── pages/
│   ├── LibraryPage.tsx     # Ana sayfa (/)
│   ├── BookDetailPage.tsx  # Kitap detay sayfası (/kitap/:id)
│   └── NotFoundPage.tsx    # Bulunamadı sayfası
├── interfaces/
│   └── Book.ts             # Book, tür, okuma kaydı ve hedef tipleri
├── context/
│   ├── LibraryContext.ts   # Paylaşılan verinin tipi
│   └── LibraryProvider.tsx # Ekle / güncelle / sil işlemleri, LocalStorage
├── hooks/
│   └── useLibrary.ts       # Sayfalardan veriye erişim
├── services/
│   └── openLibrary.ts      # API istekleri
├── utils/
│   ├── storage.ts          # LocalStorage okuma / yazma
│   ├── sampleBooks.ts      # İlk açılıştaki örnek kitaplar
│   └── dates.ts            # Tarih yardımcıları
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
