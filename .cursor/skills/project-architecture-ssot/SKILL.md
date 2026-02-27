---
name: project-architecture-ssot
description: Enforces a schema-first, single source of truth (SSOT) architecture using Prisma, Zod, and a layered service/API/UI pattern. Use when adding or changing entities, CRUD modülleri, veya dashboard ekranları in this project.
---

# Project Architecture & Single Source of Truth (SSOT)

## Instructions

When working on **yeni özellik**, **CRUD modülü** veya **entity değişiklikleri**, follow this SSOT workflow:

### 1. Her zaman şemadan başla (Schema-First)

1. `prisma/schema.prisma` dosyasını aç.
2. Yeni entity veya alan eklerken:
   - Tek hakikat kaynağı (SSOT) olarak Prisma şemasını güncelle.
   - Türkçe isimlendirme kullan: `Firma`, `Musteri`, `Urun` vb.
   - Soft delete gerekiyorsa `silindiMi` / `deletedAt` benzeri alanı buraya ekle.
3. Şema güncellendikten sonra:
   - `npx prisma migrate dev` (veya projede kullanılan eşdeğer komut) ile migration oluştur.

**Kural:** Zod şemaları, TypeScript tipleri ve API DTO’ları **doğrudan Prisma şemasını yansıtmalı**, ondan farklı alternatif tipler tanımlama.

### 2. Validation katmanını oluştur (Zod)

Yeni bir modül için aşağıdaki dosya yapısını takip et:

- Validation şeması: `src/lib/validation/schemas/[modul]-schema.ts`
- Servis: `src/lib/services/[modul]-service.ts`
- API route: `src/app/api/[modul]/route.ts`
- UI katmanı: `src/app/(dashboard)/[modul]/...`

Adımlar:

1. `src/lib/validation/schemas/[modul]-schema.ts` içinde:
   - Zod şemalarını Prisma şemasındaki alanlarla bire bir uyumlu kur.
   - Form ve DTO tiplerini `z.infer<typeof schema>` ile üret.
2. Frontend’de (`react-hook-form`) aynı Zod şemasını kullan:
   - Form tipi: `type FormValues = z.infer<typeof yourSchema>;`
   - Böylece API DTO, servis ve UI aynı kaynaktan tip alır.

### 3. Servis katmanını kullan (Prisma’yı API’da direkt çağırma)

**Asla** API route içinde Prisma client’ı direkt kullanma.

1. `src/lib/services/[modul]-service.ts` dosyasında:
   - Okuma, listeleme, oluşturma, güncelleme ve silme (veya soft delete) işlemlerini tanımla.
   - Varsa `BaseApiService` veya ortak servis pattern’ini temel al.
2. API route’lar (`src/app/api/[modul]/route.ts`) sadece:
   - Giriş verisini Zod ile doğrulasın.
   - İlgili servis fonksiyonunu çağırsın.
   - Sonucu uygun HTTP cevabına dönüştürsün.

**Kural:** Servis katmanı; transaction, iş kuralları, filtre/paginasyon ve veri erişimini kapsar. API route sadece ince bir “uç katman”dır.

### 4. API route pattern’i (CRUD)

Yeni bir modül için şu CRUD davranışını uygula:

- **GET**:
  - Server-side pagination ve filtreleme desteği ver.
  - Query parametrelerini Zod ile (örn. `page`, `limit`, filtre alanları) doğrula.
  - Servis katmanında `findManyWithPagination` gibi fonksiyonlar kullan.

- **POST / PATCH**:
  - Body’yi ilgili Zod create/update şemaları ile doğrula.
  - Hata durumlarında:
    - API tarafında anlamlı HTTP status + JSON hata mesajları dön.
    - Frontend’de `sonner` toast ile hatayı göster.

- **DELETE**:
  - Eğer entity’de soft delete alanı varsa (örn. `silindiMi`, `deletedAt`), onu kullan.
  - Aksi halde hard delete yap ama UI’da mutlaka onay diyaloğu kullan.

### 5. UI katmanı (Shadcn + dashboard pattern’i)

Yeni entity’ler için `firmalar` modülündeki desenleri temel al:

- Data tablosu için:
  - Var olan `DataTable` bileşenini veya benzer pattern’i kullan.
  - Kolon isimlerini Türkçe tut (örn. `Firma Adı`, `Müşteri`, `Durum`).
- Ekle/Düzenle işlemleri için:
  - `AddModal` ve `EditModal` pattern’lerini uygula.
  - Form alanlarını ilgili Zod şeması ile bağlı `react-hook-form` üzerinden yönet.
- Hata ve başarı durumları:
  - `sonner` ile toast göster (ör. kayıt başarılı, silme iptal edildi, doğrulama hatası vb.).

**Kural:** UI tarafında Alan isimleri ve dil kullanımı, `firmalar` ve `musteriler` modüllerindeki Türkçe pattern’e uymalıdır.

### 6. İsimlendirme standartları

Kullan:
- Entity adları: `Firma`, `Musteri`, `Urun`, `Siparis` gibi Türkçe ve PascalCase.
- Dosya/modül adları: çoğul ve küçük harf: `firmalar`, `musteriler`, `urunler`.
- Servis fonksiyon adları: `getFirmalar`, `createFirma`, `updateFirma`, `deleteFirma` vb.

Kullanma:
- Karışık İngilizce/Türkçe entity isimleri (örn. `Customer`, `Company`) bu projede tercih edilmez.

### 7. SSOT Kontrol Listesi

Yeni bir değişikliği bitirmeden önce bu listeyi kontrol et:

- [ ] İlgili entity/alan `prisma/schema.prisma` içinde tanımlı ve güncel.
- [ ] Zod şeması Prisma alanlarıyla bire bir uyumlu (`src/lib/validation/schemas/[modul]-schema.ts`).
- [ ] Servis katmanı (`src/lib/services/[modul]-service.ts`) kullanılıyor, API route içinde direkt Prisma yok.
- [ ] API CRUD pattern’i (GET/POST/PATCH/DELETE) SSOT kurallarıyla tutarlı.
- [ ] UI DataTable, Add/Edit modal ve formlar `firmalar` pattern’ine uygun.
- [ ] `z.infer<typeof schema>` ile üretilmiş tipler hem backend DTO’larında hem frontend formlarında kullanılıyor.

## Examples

### Örnek: Yeni `Urun` modülü eklemek

1. `prisma/schema.prisma`:
   - `model Urun { ... }` tanımla, soft delete gerekiyorsa alanlarını ekle.
2. Validation:
   - `src/lib/validation/schemas/urunler-schema.ts` oluştur.
   - `urunCreateSchema`, `urunUpdateSchema`, `urunFilterSchema` vb. tanımla.
3. Servis:
   - `src/lib/services/urunler-service.ts` içinde:
     - `listUrunler`, `createUrun`, `updateUrun`, `deleteUrun` (veya `softDeleteUrun`) fonksiyonlarını yaz.
4. API:
   - `src/app/api/urunler/route.ts`:
     - GET → `listUrunler` + pagination/filter.
     - POST → `createUrun` (Zod ile body doğrulama).
     - PATCH → `updateUrun`.
     - DELETE → `deleteUrun` / `softDeleteUrun`.
5. UI:
   - `src/app/(dashboard)/urunler` altında:
     - DataTable bileşeni.
     - `AddModal` ve `EditModal` formları (`react-hook-form` + Zod).
     - Hata ve başarılar için `sonner` toast’ları.

