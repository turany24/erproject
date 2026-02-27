## Veritabanı Şeması ve İlişkiler

Bu bölüm `prisma/schema.prisma` dosyasındaki güncel şema ve ilişkilerin özetidir.

- **Firma**
  - Alanlar: `id`, `unvan`, `vergiNumarasi`, `vergiDairesi`, `telefon`, `email`, `sehir`, `ilce`, `adres`, `postaKodu`, `createdAt`, `updatedAt`, `deletedAt`.
  - İlişkiler:
    - `musterileri: Musteri[]` → **Firma 1 - N Musteri**
    - `teklifleri: Teklif[]` → **Firma 1 - N Teklif**
    - `sozlesmeleri: Sozlesme[]` → **Firma 1 - N Sozlesme**
    - `sevkiyatlari: Sevkiyat[]` → **Firma 1 - N Sevkiyat**

- **Musteri**
  - Alanlar: `id`, `adSoyad`, `telefon`, `email`, `gorev`, `firmaId`, `createdAt`, `updatedAt`.
  - İlişki:
    - `firma: Firma @relation(fields: [firmaId], references: [id], onDelete: Cascade)` → **Musteri N - 1 Firma**

- **Urun**
  - Alanlar: `id`, `genislik`, `yukseklik`, `derinlik`, `ad` (örn. `"120x87.5x50"`).
  - İlişkiler:
    - `teklifUrunleri: TeklifUrun[]`
    - `sozlesmeUrunleri: SozlesmeUrun[]`
    - `sevkiyatUrunleri: SevkiyatUrun[]`
  - Bu üç join tablo sayesinde:
    - **Teklif N - M Urun** (`TeklifUrun` üzerinden)
    - **Sozlesme N - M Urun** (`SozlesmeUrun` üzerinden)
    - **Sevkiyat N - M Urun** (`SevkiyatUrun` üzerinden) ilişkileri kurulmuş olur.

- **Teklif**
  - Alanlar: `id` (`"T1.1"` formatında), `firmaId`, `siraNo`, `tur`, `durum`, `tarihi`, `gecerlilikTarihi`, `teklifSuresi`, `hasarliUrunBedeli`, `teminatBedeli`, `nakitYuzdesi`, `cekVadeleri`, `teklifNotu`, `createdAt`, `updatedAt`, `deletedAt`.
  - İlişkiler:
    - `firma: Firma @relation(fields: [firmaId], references: [id])` → **Teklif N - 1 Firma**
    - `urunleri: TeklifUrun[]` → **Teklif 1 - N TeklifUrun**
  - Kısıt:
    - `@@unique([firmaId, siraNo])` → Her firmada teklif sıra numarası benzersiz.

- **TeklifUrun**
  - Alanlar: `id`, `teklifId`, `urunId`, `miktar`, ürün bazlı fiyat ve oran alanları (`aylikKiraUcreti`, `satisBirimUcreti`, `iscilikBirimUcreti`, `geriAlisBedeli`), `createdAt`, `updatedAt`.
  - İlişkiler:
    - `teklif: Teklif @relation(fields: [teklifId], references: [id], onDelete: Cascade)` → **TeklifUrun N - 1 Teklif**
    - `urun: Urun @relation(fields: [urunId], references: [id])` → **TeklifUrun N - 1 Urun**
  - Bu yapı ile **Teklif ↔ Urun** arasında fiili **N-N** ilişki sağlanır.

- **Sozlesme**
  - Alanlar (seçili olanlar):  
    - Kimlik ve genel bilgiler: `id` (örn. `"1.1"`), `firmaId`, `siraNo`, `tur`, `durum`, `tarihi`, `baslagicTarihi`, `bitisTarihi`, `projeAdresi`.  
    - Kiralama / geri alışlı satış için: `sozlesmeSuresi`, `kiraUzamaYuzdesi`, `aylikKiraUcreti`.  
    - Sadece kiralama: `hasarliUrunBedeli`, `teminatBedeli`, `iscilikBirimUcreti`.  
    - Geri alışlı satış: `geriAlisBedeli`.  
    - Satış: `satisBirimUcreti`.  
    - Ödeme: `nakitYuzdesi`, `cekVadeleri`.  
    - `createdAt`, `updatedAt`.
  - İlişkiler:
    - `firma: Firma @relation(fields: [firmaId], references: [id])` → **Sozlesme N - 1 Firma**
    - `urunleri: SozlesmeUrun[]` → **Sozlesme 1 - N SozlesmeUrun**
    - `sevkiyatlari: Sevkiyat[]` → **Sozlesme 1 - N Sevkiyat**
    - `uzatmas: Uzatma[]` → **Sozlesme 1 - N Uzatma**
    - `iskontos: Iskonto[]` → **Sozlesme 1 - N Iskonto**
    - `odemes: Odeme[]` → **Sozlesme 1 - N Odeme**
  - Kısıt:
    - `@@unique([firmaId, siraNo])` → Firma bazında sözleşme sıra numaraları benzersiz.

- **SozlesmeUrun**
  - Alanlar: `id`, `sozlesmeId`, `urunId`, `miktar`, `iscilikUygula`, `createdAt`, `updatedAt`.
  - İlişkiler:
    - `sozlesme: Sozlesme @relation(..., onDelete: Cascade)` → **SozlesmeUrun N - 1 Sozlesme**
    - `urun: Urun @relation(...)` → **SozlesmeUrun N - 1 Urun**
  - Bu tablo ile **Sozlesme ↔ Urun** arasında join üzerinden **N-N** ilişki kurulmaktadır.

- **Sevkiyat**
  - Alanlar: `id` (örn. `"1.1.1"` veya `"1.S.1"`), `firmaId`, `sozlesmeId?`, `siraNo`, `tur`, `durum`, `tarihi`, sevkiyat adres & şoför bilgileri, `createdAt`, `updatedAt`, `deletedAt`.
  - İlişkiler:
    - `firma: Firma @relation(fields: [firmaId], references: [id])` → **Sevkiyat N - 1 Firma**
    - `sozlesme: Sozlesme? @relation(fields: [sozlesmeId], references: [id])` → **Sevkiyat N - 1 Sozlesme** (opsiyonel; sözleşmesiz sevkiyatlarda null).
    - `urunleri: SevkiyatUrun[]` → **Sevkiyat 1 - N SevkiyatUrun**
  - Kısıt:
    - `@@unique([sozlesmeId, siraNo])` → Aynı sözleşme altında sevkiyat sıra numarası benzersiz.

- **SevkiyatUrun**
  - Alanlar: `id`, `sevkiyatId`, `urunId`, `miktar`, `durum`, `iscilikUygula`, `createdAt`, `updatedAt`.
  - İlişkiler:
    - `sevkiyat: Sevkiyat @relation(..., onDelete: Cascade)` → **SevkiyatUrun N - 1 Sevkiyat**
    - `urun: Urun @relation(...)` → **SevkiyatUrun N - 1 Urun**
  - Bu tablo ile **Sevkiyat ↔ Urun** arasında join üzerinden **N-N** ilişki kurulmaktadır.

- **Uzatma**
  - Alanlar: `id`, `sozlesmeId`, `siraNo`, `baslagicTarihi`, `bitisTarihi`, `miktar`, `zamliAylikKiraUcreti`, `notu`, `createdAt`, `updatedAt`, `deletedAt`.
  - İlişkiler:
    - `sozlesme: Sozlesme @relation(fields: [sozlesmeId], references: [id], onDelete: Cascade)` → **Uzatma N - 1 Sozlesme**
  - Kısıt:
    - `@@unique([sozlesmeId, siraNo])` → Sözleşme bazında uzatma sıra numaraları benzersiz.

- **Iskonto**
  - Alanlar: `id` (örn. `"1.1.I.1"`), `sozlesmeId`, `siraNo`, `tutar`, `tarihi`, `notu`, `createdAt`, `updatedAt`, `deletedAt`.
  - İlişkiler:
    - `sozlesme: Sozlesme @relation(fields: [sozlesmeId], references: [id], onDelete: Cascade)` → **Iskonto N - 1 Sozlesme**
  - Kısıt:
    - `@@unique([sozlesmeId, siraNo])` → Sözleşme bazında iskonto sıra numaraları benzersiz.

- **Odeme**
  - Alanlar: `id` (örn. `"1.1.P.1"`), `sozlesmeId`, `siraNo`, `tutar`, `tur`, `tarihi`, `vadeTarihi`, `durum`, `notu`, `createdAt`, `updatedAt`, `deletedAt`.
  - İlişkiler:
    - `sozlesme: Sozlesme @relation(fields: [sozlesmeId], references: [id], onDelete: Cascade)` → **Odeme N - 1 Sozlesme**
  - Kısıtlar:
    - `@@unique([sozlesmeId, siraNo])` → Sözleşme bazında ödeme sıra numaraları benzersiz.
    - `@@index([durum])` → Ödeme durumuna göre sorgu optimizasyonu.

Özetle:
- **Firma ↔ Sozlesme/Teklif/Sevkiyat/Musteri**: Firma tarafında **1-N** ilişkiler.
- **Sozlesme/Teklif/Sevkiyat ↔ Urun**: `SozlesmeUrun` / `TeklifUrun` / `SevkiyatUrun` join tabloları üzerinden **N-N**.
- **Sozlesme ↔ Uzatma/Iskonto/Odeme/Sevkiyat**: Sözleşme tarafında **1-N** ilişkiler.

---

## Backend API ve Servis Katmanı

### BaseApiService

`src/lib/services/base-api-service.ts` dosyasındaki `BaseApiService` tüm client-side API servislerinin temel sınıfıdır:

- **Sorumluluklar**:
  - `fetch` ile `/api/*` endpoint’lerine HTTP isteği atar.
  - `ApiResponse<T>` tipinde ortak bir cevap sarmalayıcısı döndürür:
    - `data?: T`
    - `success?: boolean`
    - `error?: string`
  - `request<T>` metodu:
    - URL’yi relative (`/api/...`) veya absolute (`http...`) olarak kabul eder.
    - JSON parse eder; HTTP `res.ok === false` ise `success: false` ve `error` alanını doldurur.
    - Hata fırlatmak yerine **her zaman** `ApiResponse` döndürür; UI tarafı toast/notification yönetimini üstlenir.
  - Şu yardımcı metodları sağlar:
    - `get<T>(path)`
    - `post<T>(path, body)`
    - `put<T>(path, body)`
    - `delete<T>(path)`

Bu sayede tüm domain servisleri aynı hata/başarı zarfını kullanır ve **SSOT: API çağrı standardı** sağlanır.

### Ortak CRUD Servis Pattern’i

`firma-service.ts`, `teklif-service.ts`, `sozlesme-service.ts`, `sevkiyat-client.service.ts` gibi servisler:

- **Temel Özellikler**:
  - Hepsi `BaseApiService`’i extend eder.
  - Her biri, kendi endpoint kökü için bir `basePath` tanımlar (örn. `"/api/firmalar"`, `"/api/teklifler"`, `"/api/sozlesmeler"`, `"/api/sevkiyatlar"`).
  - Listeleme için:
    - `getXxx(...)` veya `getXxxler(...)` isimlendirmesi ile `GET` isteği atar.
    - Pagination ve filtre parametrelerini `URLSearchParams` ile query string’e çevirir.
  - Detay için:
    - `getXxxById(id)` pattern’i ile `GET /api/.../{id}` çağrısı yapar.
  - Oluşturma:
    - `createXxx(payload)` → `POST basePath` çağrısı.
  - Güncelleme:
    - `updateXxx(id, payload)` → `PUT basePath/{id}` çağrısı (sözleşme/teklif için `encodeURIComponent(id)` kullanılarak).
  - Silme:
    - `deleteXxx(id)` → `DELETE basePath/{id}`.

#### FirmaService

- Dosya: `src/lib/services/firma-service.ts`
- Endpoint kökü: `/api/firmalar`.
- Fonksiyonlar:
  - `getFirmalar(params?: GetFirmalarParams)`:
    - `page`, `pageSize`, `search`, `tarihBaslangic`, `tarihBitis` parametrelerini destekler.
    - Dönüş tipi: `ApiResponse<GetFirmalarResult>` (içinde `data: Firma[]`, `total`, `page`, `pageSize`).
  - `getFirmaById(id: string)` → `GET /api/firmalar/{id}`.
  - `createFirma(data)` → Firma alanlarını içeren body ile `POST /api/firmalar`.
  - `updateFirma(id, data)` → `PUT /api/firmalar/{id}`.
  - `deleteFirma(id)` → `DELETE /api/firmalar/{id}`.

#### TeklifService

- Dosya: `src/lib/services/teklif-service.ts`
- Endpoint kökü: `/api/teklifler`.
- Fonksiyonlar:
  - `getTeklifler(params?: TeklifFilterParams)`:
    - Pagination, `search`, `firmaId`, `tur`, `durum` filtrelerini destekler.
  - `getTeklifById(id)` → `GET /api/teklifler/{id}`.
  - `createTeklif(data)`:
    - `firmaId`, `tur`, `durum`, tarih alanları yanında, ürün listesi (`urunleri`) ile birlikte server’a gönderilir.
    - Ürün bazlı fiyat alanları (kira, satış, işçilik, geri alış) her bir `TeklifUrun` için opsiyonel olarak taşınır.
  - `updateTeklif(id, data)`:
    - Kısmi güncelleme (`tur?`, `durum?`, `tarihi?`, `gecerlilikTarihi?`, vs.) ve ürün listesi güncellemesini destekler.
  - `deleteTeklif(id)` → `DELETE /api/teklifler/{id}` (soft delete, `deletedAt` alanı üzerinden yönetilir).
  - `getPdfBlob(id)`:
    - `GET /api/teklifler/{id}/pdf` ile PDF indirir, `Blob` + `fileName` ya da `error` döndürür.
    - Burada da **SSOT**: Teklif PDF indirme işlemi için tek giriş noktası.

#### SozlesmeService

- Dosya: `src/lib/services/sozlesme-service.ts`
- Endpoint kökü: `/api/sozlesmeler`.
- Tipler:
  - `SozlesmeUrun`, `OdemePlaniItem`, `Sozlesme`, `GetSozlesmelerResult` gibi TypeScript interface’leri ile API response şekli **SSOT** olarak tanımlanmış.
  - `Sozlesme` tipi:
    - Prisma modeli ile paralel alanlar (`tur`, `durum`, tarih alanları, kira/teminat/hasarlı/geri alım/satış bedelleri, `nakitYuzdesi`, `cekVadeleri`).
    - İlişkiler: `firma?`, `urunleri?`, `odemePlani?`.
- Fonksiyonlar:
  - `getSozlesmeler(params?: SozlesmeFilterParams)`:
    - Pagination (`page`, `pageSize`), `search`, `firmaId`, `tur`, `durum` filtreleri.
  - `getSozlesmeById(id)` → `GET /api/sozlesmeler/{id}`.
  - `createSozlesme(data)`:
    - Firma, tür, tarih, proje adresi, kira & bedel alanları, ürün listesi (`urunleri`) ve ödeme planı (`odemePlani`) ile birlikte `POST` eder.
  - `updateSozlesme(id, data)`:
    - Tüm alanlar opsiyonel (kısmi update), ürün ve ödeme planı listesi dahil.
  - `deleteSozlesme(id)` → `DELETE /api/sozlesmeler/{id}`.

#### SevkiyatClientService

- Dosya: `src/lib/services/sevkiyat-client.service.ts`
- Endpoint kökü: `/api/sevkiyatlar` ve `/api/sevkiyat-urun`.
- Tipler:
  - `SevkiyatUrunClient`, `SevkiyatClient`, `GetSevkiyatlarResult`.
  - `SevkiyatClient` içinde opsiyonel `hesaplama` alanı bulunur (`toplamMiktar`, `urunAdedi`, `tutar`).
- Fonksiyonlar:
  - `getSevkiyatlar({ page, pageSize, firmaId, sozlesmeId }?)`.
  - `createSevkiyat(data: Partial<SevkiyatClient>)`.
  - Ürün yönetimi:
    - `addUrun({ sevkiyatId, urunId, miktar?, durum?, iscilikUygula? })` → `POST /api/sevkiyat-urun`.
    - `updateUrun({ id, miktar?, durum?, iscilikUygula? })` → `PATCH /api/sevkiyat-urun`.
    - `deleteUrun(id)` → `DELETE /api/sevkiyat-urun?id={id}`.

Bu servisler bir arada kullanıldığında, frontend tarafında **tüm veri erişiminin SSOT noktası** `src/lib/services/*` klasörü olur; hiçbir component doğrudan `fetch("/api/...")` çağırmaz, tüm istekler tip güvenli servis fonksiyonları üstünden gider.

---

## Single Source of Truth (SSOT) Hesaplama Mantığı

`src/lib/utils/sozlesme-calculation.ts` dosyası; sözleşme, sevkiyat, uzatma, iade ve ödeme/iskonto mantığını tek bir yerde toplayan **merkezi hesaplama modülüdür**.

### Yapı ve Amaç

- Dosya iki ana bloktan oluşur:
  - **Sevkiyat özet hesaplama yardımcıları**:
    - `SevkiyatUrunData`, `SevkiyatData`, `SevkiyatHesaplamaData` tipleri.
    - `adaptPrismaSevkiyatForCalculation(prismaSevkiyat)`:
      - Prisma’dan gelen `Sevkiyat` + `SevkiyatUrun` ilişkilerini sade bir yapıya dönüştürür.
    - `calculateSevkiyatTotals(sevkiyat)`:
      - `toplamMiktar`, `urunAdedi`, `tutar` (şimdilik 0, ileride fiyatlanacak) döndürür.
  - **Merkezi Sözleşme Hesaplama Modülü**:
    - Tür ve durum tipleri: `SozlesmeTuru`, `SozlesmeDurumu`, `SevkiyatTuru`, `SevkiyatDurumu`, `IadeDurumu`.
    - Domain tipleri:
      - `SozlesmeUrun`, `SevkiyatUrun`, `Sevkiyat`, `Uzatma`.
      - `SozlesmeWithRelations`: Prisma `Sozlesme` modelinin hesaplama için normalize edilmiş hali (içinde `urunleri`, `sevkiyatlari`, `uzatmalari`).
    - `HesapDurumuData`: Sözleşme için tüm önemli finansal metrikleri taşır:
      - Ana alanlar: `sozlesmeBedeli`, `cariKiraBedeli`, `uzatmaKiraBedeli`, `hasarliBedeli`, `eksikBedeli`, `genelToplam`, `kalanBorc`.
      - `araHesaplamalar`: sözleşme ürün tutarları, işçilik, KDV’ler, toplam sevk/iade miktarları vb.
    - `HesapDurumuOptions`:
      - `toplamOdeme`, `toplamIskonto`, `kdvOrani` gibi dıştan gelen parametreler.
    - Config bağımlılıkları:
      - `getKdvOrani`, `getGunPerAy`, `getCurrencyCode`, `getLocale`, `getCurrencySymbol` fonksiyonları ile vergi oranı ve para/locale ayarları **tek noktadan** okunur.

### Adaptation ve Güvenli Yardımcı Fonksiyonlar

- `adaptPrismaSozlesmeForCalculation(prismaSozlesme)`:
  - Prisma’dan gelen nested `urunleri`, `sevkiyatlari`, `uzatmalari` alanlarını sade TypeScript interface’lerine dönüştürür.
  - Null/undefined güvenliği için tüm koleksiyonları `|| []` ile normalize eder.
- Yardımcılar:
  - `normalizeDate(date)` → string/Date’ten güvenli `Date | null`.
  - `safeDivide(numerator, denominator, defaultValue)` → sıfıra bölme ve NaN koruması.
  - `safeMultiply(...values)` → null/undefined ve NaN değerler için korumalı çarpma.

### Çekirdek Hesaplama Fonksiyonları

- **Sözleşme ürün tutarı** – `calculateSozlesmeUrunTutar(urun, sozlesme)`:
  - `tur === 'KIRALAMA' | 'GERI_ALISLI_SATIS'` ise:
    - `miktar * aylikKiraUcreti * (kiraSuresi / gunPerAy)` formülüyle hesaplar.
  - `tur === 'SATIS'` ise:
    - `miktar * satisBedeli`.
  - Tüm ara değerler `safeDivide` ve `safeMultiply` ile korunur, geçersiz parametre durumunda 0 döner.

- **Sevkiyat tutarı** – `calculateSevkiyatTutar(sevkiyat, sozlesme)`:
  - Sevkiyat tarihinden sözleşme bitişine kadar gün farkı (`gunFarki`) hesaplanır.
  - Kiralama / geri alışlı satış:
    - `miktar * aylikKiraUcreti * (gunFarki / gunPerAy)` üzerinden hesaplar.
  - Satış:
    - `miktar * satisBedeli`.
  - Negatif gün farkı, geçersiz tarih vb. durumlarda 0 döner.

- **Sevkiyat işçilik** – `calculateSevkiyatIscilik(sevkiyat, sozlesme)`:
  - Yalnızca `tur === 'KIRALAMA'` ve `iscilikUcreti > 0` ise çalışır.
  - İlgili sevkiyat satırlarında `iscilikUygula === true` olanlar için `miktar * iscilikUcreti` hesaplar ve toplar.

- **Uzatma tutarı** – `calculateUzatmaTutar(uzatma)`:
  - Uzatma başlangıç/bitiş tarihleri arasındaki gün farkını bulur, negatif veya geçersizse 0 döner.
  - `miktar * zamliAylikKiraUcreti * (gunFarki / gunPerAy)` formülüyle hesaplar.

- **İade ürün tutarı** – `calculateIadeUrunTutar(urun, sozlesme)`:
  - `KIRALAMA`:
    - Yalnızca `durum === 'HASARLI'` için `miktar * hasarliUrunBedeli`.
  - `GERI_ALISLI_SATIS`:
    - `miktar * geriAlisBedeli`.
  - `SATIS`:
    - `miktar * satisBedeli` (iade kabul politikası kapsamında).

- **Toplam sevk ve iade miktarları**:
  - `calculateToplamSevkEdilen(sevkiyatlari)`:
    - `tur === 'SEVK'` olan sevkiyatların tüm ürün miktarlarını toplar.
  - `calculateToplamIadeEdilen(sevkiyatlari)`:
    - `tur === 'IADE'` olan sevkiyatların tüm ürün miktarlarını toplar.

### Ana Fonksiyon: calculateHesapDurumu

`calculateHesapDurumu(sozlesme, { toplamOdeme, toplamIskonto, kdvOrani }?)` sözleşme için **nihai finansal tabloyu** üretir:

1. **Sözleşme Bedeli**:
   - `toplamSozlesmeUrunTutar` = tüm `SozlesmeUrun` satırları üzerinden `calculateSozlesmeUrunTutar`.
   - `toplamIscilikTutar` = `tur === 'KIRALAMA'` ve `iscilikUygula === true` satırları için işçilik çarpımı.
   - `sozlesmeUrunKDV` = `(toplamSozlesmeUrunTutar + toplamIscilikTutar) * kdvOrani`.
   - `sozlesmeBedeli` = ürün tutarı + işçilik + KDV.

2. **Cari Kira Bedeli (Sevkiyat Bazlı)**:
   - `sevkSevkiyatlari` = `tur === 'SEVK'` olanlar.
   - `totalSevkTutar` = her sevkiyat için `calculateSevkiyatTutar`.
   - `totalSevkiyatIscilik` = her sevkiyat için `calculateSevkiyatIscilik`.
   - `sevkiyatKDV` = `(totalSevkTutar + totalSevkiyatIscilik) * kdvOrani`.
   - `cariKiraBedeli` = `totalSevkTutar + totalSevkiyatIscilik + sevkiyatKDV`.

3. **Uzatma Kira Bedeli**:
   - `totalUzatmaTutar` = tüm uzatmalar için `calculateUzatmaTutar`.
   - `uzatmaKDV` = `totalUzatmaTutar * kdvOrani`.
   - `uzatmaKiraBedeli` = `totalUzatmaTutar + uzatmaKDV`.

4. **Hasarlı Bedeli (İade Bazlı)**:
   - `iadeSevkiyatlari` = `tur === 'IADE'` olanlar.
   - `totalIadeTutar` = `calculateIadeUrunTutar` ile ürün bazında hesaplanır.
   - `iadeKDV` = `totalIadeTutar * kdvOrani`.
   - `hasarliBedeli` = `totalIadeTutar + iadeKDV`.

5. **Eksik Bedeli**:
   - `toplamSevkEdilen` ve `toplamIadeEdilen` üzerinden:
     - `eksikMiktar = toplamSevkEdilen - toplamIadeEdilen`.
   - `teminatBedeli` ile çarpılıp (`eksikMiktar > 0` ise) `eksikTutar` elde edilir.
   - `eksikKDV = eksikTutar * kdvOrani`.
   - `eksikBedeli = eksikTutar + eksikKDV`.

6. **Genel Toplam**:
   - Başlangıçta 0.
   - Her durumda:
     - `genelToplam += uzatmaKiraBedeli + hasarliBedeli`.
     - `genelToplam += max(sozlesmeBedeli, cariKiraBedeli)` → sözleşme başlangıç bedeli ile sevkiyat bazlı cari kira arasında **en büyük** olan alınır.
   - Ek olarak:
     - Eğer `sozlesme.durum === 'BITMIS'` ise `eksikBedeli` de eklenir.

7. **Kalan Borç**:
   - `kalanBorc = genelToplam - toplamOdeme - toplamIskonto`.
   - Burada `toplamOdeme` ve `toplamIskonto` dış kaynaklardan (örn. `Odeme` ve `Iskonto` tablolarının toplamı) beslenir.

Bu modül;
- API route’larında,
- rapor/ekstre üretiminde,
- dashboard grid’lerinde (`HesapDurumuHoverCard` vb.),
her zaman aynı hesaplama sonuçlarını üreterek **mutlak SSOT** görevi görür.

---

## Mevcut Frontend Mimarisi

### Dashboard-2 Sayfası: Grid ve Layout

- Dosya: `src/app/(dashboard)/dashboard-2/page.tsx`
- Özellikler:
  - Sayfa, modern bir iş zekâsı dashboard’u gibi kurgulanmış; grid’ler ve kartlar halinde metrikleri gösterir.
  - Ana iskelet:
    - Üst kısımda başlık ve açıklama (`Business Dashboard`) ile `QuickActions` bileşeni.
    - Altında `@container` sınıflarıyla (`@container/main`, `@5xl:grid-cols-2` vb.) **container query tabanlı responsive** grid yapısı.
  - Grid satırları:
    - 1. Satır: `MetricsOverview` (özet KPI kartları).
    - 2. Satır: `SalesChart` ve `RevenueBreakdown` → 1x2 kolonlu grafik layout’u.
    - 3. Satır: `RecentTransactions` ve `TopProducts`.
    - 4. Satır: `CustomerInsights`.
  - Bu sayfa, dashboard içinde **kart + grid pattern’inin referans örneği** olarak kullanılabilir.

### Data Table Standardı (TanStack Table Tabanlı)

Sözleşmeler, firmalar, teklifler, ürünler vb. tüm CRUD ekranları `TanStack Table` tabanlı aynı DataTable pattern’ini kullanır. Örnek olarak `sozlesmeler` modülü:

- **Genel DataTable Bileşeni**
  - Dosya: `src/app/(dashboard)/sozlesmeler/components/data-table.tsx`
  - Özellikler:
    - `"use client"` → Tamamen client-side tablo kontrolü.
    - `@tanstack/react-table` ile:
      - `useReactTable`, `getCoreRowModel`, `getSortedRowModel`, `ColumnDef<TData, TValue>` vb. kullanır.
    - Durum yönetimi:
      - `rowSelection`, `columnVisibility`, `sorting` local state olarak tutulur.
      - `manualPagination: true`, `manualFiltering: true`, `pageCount` server’daki `totalRowCount` ve `pageSize` üzerinden hesaplanır.
    - Context:
      - `DataTableRefreshContext` ile `onRefresh` ve `onEditSozlesme` callback’leri satır aksiyon bileşenlerine enjekte edilir.
    - UI:
      - `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableCell` shadcn tabanlı bileşenler üzerinden çizilir.
      - Boş sonuç durumunda tek satırlık `"Sonuç bulunamadı."` mesajı gösterilir.
    - Üst toolbar ve pagination:
      - `DataTableToolbar`:
        - Arama (`searchValue`, `onSearchChange`, `onClearSearch`), refresh butonu vb. içerir.
      - `DataTablePagination`:
        - Eğer `onPageChange` ve `onPageSizeChange` sağlanırsa server-side pagination moduna geçer (`serverPagination` prop’u).

- **Sözleşme Kolonları**
  - Dosya: `src/app/(dashboard)/sozlesmeler/components/columns.tsx`
  - Özellikler:
    - `columns: ColumnDef<Sozlesme>[]` olarak tip güvenli kolon tanımı.
    - Seçim kolonu:
      - İlk kolon `Checkbox` ile sayfa bazlı tüm satırları seçip kaldırmaya izin verir.
    - Firma, tür, tarih, başlangıç/bitiş ve durum alanları:
      - `DataTableColumnHeader` ile sortable başlıklar.
      - `formatDate` yardımcı fonksiyonu ile `tr-TR` locale’de tarih formatı.
      - Tooltip ile uzun metinler için `CellTooltip` (overflow detection + hover).
      - Tür ve durumlar için `Badge` + `getSozlesmeTuruDisplay`, `getSozlesmeDurumuDisplay` (SSOT hesaplama util’inden) kullanılır.
    - Finansal alanlar:
      - `genelToplam` ve `kalanBorc` kolonları `HesapDurumuHoverCard` bileşeni kullanır:
        - İlgili sözleşme için `calculateHesapDurumu` çıktısına dayanarak hover’da detaylı kırılım gösterir.
      - Bu sayede liste grid’i dahi **SSOT hesaplama modülüne** direkt bağlıdır.
    - Aksiyon kolonu:
      - `DataTableRowActions` ile satır bazlı “Düzenle / Sil” menüsü.

- **Satır Aksiyonları**
  - Dosya: `src/app/(dashboard)/sozlesmeler/components/data-table-row-actions.tsx`
  - Özellikler:
    - `DropdownMenu` tabanlı üç nokta menüsü.
    - `onEditSozlesme`:
      - `DataTableRefreshContext` üzerinden tabloya dışarıdan sağlanan edit handler’ı tetikler (ör. edit modal açma).
    - `Sil` aksiyonu:
      - `sozlesmeService.deleteSozlesme(sozlesme.id)` çağrısı ile SSOT servis katmanını kullanır.
      - Hata durumunda `notify.error`, başarı durumunda `notify.success` + `onRefresh?.()` ile tabloyu yeniler.
    - Burada da **component içinde doğrudan fetch yoktur**, sadece servis çağrısı kullanılır.

- **CRUD Modal Pattern’i (Örnek: AddSozlesmeModal)**
  - Dosya: `src/app/(dashboard)/sozlesmeler/components/add-modal.tsx`
  - Özellikler:
    - `"use client"` + `Dialog` tabanlı modal.
    - Form yönetimi:
      - `react-hook-form` + `zodResolver(sozlesmeCreateSchema)` → form validasyonu tamamen Zod şeması üzerinden (**SSOT: validation layer**).
      - Form tipi: `SozlesmeCreateFormData` yine şemadan (`z.infer`) türemiş durumda.
    - İki adımlı (step-1 / step-2) sihirbaz:
      - Step-1: Firma, tür, tarih, süre, kira uzaması, kira/işçilik/hasarlı/teminat bedelleri, ödeme yüzdesi ve çek vadeleri, proje adresi.
        - `SearchableFirmaSelect`, `DatePicker`, `Select`, `Input` gibi domain odaklı bileşenler.
      - Step-2: Ürünler alanı (`useFieldArray` ile `urunleri`):
        - Her satır için `SearchableUrunSelect`, miktar input’u ve işçilik check-box’ı.
    - Gönderim:
      - `sozlesmeService.createSozlesme(payload)` ile servis katmanı üzerinden API çağrısı.
      - Tüm numeric alanlar `null`/`undefined` uygun şekilde normalize edilip backend’e gönderilir (ör. `kiraUzamaYuzdesi ?? null`).
      - Hata ve başarı durumları `notify.error` / `notify.success` ile yönetilir.
      - Başarılı işlemde form reset, step reset ve modal kapanması + `onSuccess?.()` callback’i.

Bu pattern; `firmalar`, `teklifler`, `urunler` gibi diğer modüllerde de benzer şekilde uygulanır:
- Liste sayfası:
  - Server’dan ilk load, ardından `DataTable` ile paginasyon + filtre.
- Modal’lar:
  - `AddModal` / `EditModal` + Zod şeması + servis katmanı.
- Aksiyon butonları:
  - `row-actions` bileşenleri üzerinden, her zaman servis fonksiyonlarıyla konuşur.

---

Bu doküman, ileride eklenecek **inline-editing** özellikli, sekme (tab) bazlı CRUD geliştirmelerinde:
- Hangi alanların hangi ilişkiler üzerinden beslendiğini (veritabanı şeması),
- Hangi API servislerinin hangi endpoint’leri ve DTO tiplerini kullandığını,
- Tüm tutar/borç/bedel hesabının **tek modül üzerinden** yürütülmesi gerektiğini,
- Frontend tarafında grid, tablo, modal ve aksiyon pattern’lerinin nasıl standardize edildiğini
referans almanız için hazırlanmış merkezi mimari rehberdir.
