# Proje Mimari Kılavuzu (SSOT)

> Bu belge, projeye katılacak her geliştirici ve yapay zeka ajanı için **bağlayıcı mimari standarttır**.  
> Yeni modül, CRUD işlemi veya Data Table eklerken bu belgede tanımlanan kurallara **istisnasız** uyulur.

---

## İçindekiler

1. [Temel Felsefe (SSOT Manifestosu)](#1-temel-felsefe-ssot-manifestosu)
2. [Dizin ve Dosya Yapısı](#2-dizin-ve-dosya-yapısı)
3. [Veri Akışı: Schema-First Geliştirme](#3-veri-akışı-schema-first-geliştirme)
4. [Backend API Standartları](#4-backend-api-standartları)
5. [Frontend Data Table Standartları](#5-frontend-data-table-standartları)
6. [Modal Form Standartları](#6-modal-form-standartları)
7. [Servis Katmanı (BaseApiService)](#7-servis-katmanı-baseapiservice)
8. [Hesaplama ve İş Mantığı (SSOT)](#8-hesaplama-ve-iş-mantığı-ssot)
9. [İsimlendirme Kuralları](#9-isimlendirme-kuralları)
10. [Geliştirici Kontrol Listesi](#10-geliştirici-kontrol-listesi)
11. [Anti-Pattern Listesi](#11-anti-pattern-listesi)
12. [Yeni Modül Ekleme Akışı](#12-yeni-modül-ekleme-akışı)

---

## 1. Temel Felsefe (SSOT Manifestosu)

> **"Eğer bir şeyi iki yerde tanımladıysan, yanlış yaptın."**

Bu projede beş kırılmaz kural vardır:

| Kural | Açıklama |
|---|---|
| **Tip SSOT** | Bir entity'nin tipi yalnızca bir yerde (servis dosyasında `interface` olarak) tanımlanır. Formlar ve API DTO'ları bu tipten `Pick`/`Omit`/`Partial` ile türetilir. |
| **Şema SSOT** | Zod şemaları Prisma modelini bire bir yansıtır. Tip tanımı `z.infer<typeof schema>` ile şemadan türetilir; ayrıca yazılmaz. |
| **Hesaplama SSOT** | Finansal ve durum hesaplamaları `src/lib/utils/[modül]-calculation.ts` dosyalarında yaşar. UI veya API route içinde hesaplama kodu **kesinlikle yazılmaz**. |
| **API Erişim SSOT** | Tüm `fetch` çağrıları `src/lib/services/[modül]-service.ts` üzerinden geçer. Component veya hook içinde doğrudan `fetch` çağrısı **yasaktır**. |
| **Config SSOT** | KDV oranı, para birimi, locale gibi sabitler `src/lib/config/calculation.config.ts` dosyasından okunur. Magic number kullanılmaz. |

---

## 2. Dizin ve Dosya Yapısı

### 2.1 Modül Dizin Yapısı (Dashboard)

Her modül için standart yapı aşağıdaki gibidir:

```
src/
├── app/
│   ├── (dashboard)/
│   │   └── [modül-adı]/              # Örn: firmalar, sozlesmeler, teklifler
│   │       ├── page.tsx              # Client component; state, pagination, refresh
│   │       └── components/
│   │           ├── columns.tsx       # ColumnDef<T>[] tanımı — "use client"
│   │           ├── data-table.tsx    # DataTable bileşeni — "use client"
│   │           ├── data-table-column-header.tsx
│   │           ├── data-table-pagination.tsx
│   │           ├── data-table-row-actions.tsx
│   │           ├── data-table-toolbar.tsx
│   │           ├── data-table-view-options.tsx
│   │           ├── add-modal.tsx     # Yeni kayıt modalı — "use client"
│   │           └── edit-modal.tsx    # Düzenleme modalı — "use client"
│   │
│   └── api/
│       └── [modül-adı]/              # Örn: firmalar, sozlesmeler
│           ├── route.ts              # GET (list) + POST
│           └── [id]/
│               └── route.ts          # GET (detail) + PUT/PATCH + DELETE
│
├── lib/
│   ├── services/
│   │   ├── base-api-service.ts       # BaseApiService — tüm servisler bunu extend eder
│   │   └── [modül]-service.ts        # Örn: firma-service.ts, sozlesme-service.ts
│   │
│   ├── validation/
│   │   └── schemas/
│   │       └── [modül]-schema.ts     # Zod şemaları + z.infer<> tipleri
│   │
│   ├── utils/
│   │   ├── [modül]-calculation.ts    # SSOT: Hesaplama fonksiyonları
│   │   ├── format.ts                 # Telefon, tarih, para birimi formatlama
│   │   └── transform.ts              # Veri dönüşüm yardımcıları
│   │
│   ├── config/
│   │   └── calculation.config.ts     # SSOT: KDV, para birimi, locale sabitleri
│   │
│   └── database/
│       └── prisma.ts                 # Prisma client singleton
│
├── types/
│   └── [modül].types.ts              # Modüle özgü TypeScript tipleri
│
└── constants/
    └── api.ts                        # SSOT: API endpoint sabitleri
```

### 2.2 Dosya Sorumlulukları

| Dosya | Sorumluluk |
|---|---|
| `page.tsx` | State yönetimi (data, loading, pagination, search), servis çağrıları, DataTable ve modal'ı birleştirir. **Sadece "use client" ile.** |
| `columns.tsx` | `ColumnDef<T>[]` dizisi tanımlar. Formatlama (`formatDate`, `formatCurrency`), `CellTooltip`, `Badge`, `DataTableColumnHeader`, `DataTableRowActions` kullanır. |
| `data-table.tsx` | TanStack Table instance'ı oluşturur. Toolbar, pagination ve row rendering yönetir. |
| `add-modal.tsx` | Dialog + react-hook-form + zodResolver + servis çağrısı + sonner toast. |
| `edit-modal.tsx` | `add-modal.tsx` ile aynı yapı; prop olarak `entity` ve `onSuccess` alır. |
| `[modül]-service.ts` | `BaseApiService`'i extend eden class. UI'dan bağımsız, sadece HTTP iletişimi. |
| `[modül]-schema.ts` | `createSchema`, `updateSchema`, `filterSchema` + `z.infer<>` tipleri. |
| `[modül]-calculation.ts` | Saf fonksiyonlar; finansal/durum hesaplamaları. Yan etki yok. |

---

## 3. Veri Akışı: Schema-First Geliştirme

Yeni bir entity eklerken **bu sıra değişmez:**

```
1. prisma/schema.prisma          → Model tanımla, migration oluştur
2. src/lib/validation/schemas/   → Zod şeması yaz, z.infer<> ile tipleri türet
3. src/lib/services/             → Service class yaz (BaseApiService extend)
4. src/app/api/[modül]/          → Route handler yaz (Zod doğrula → servis çağır)
5. src/lib/utils/[modül]-calc.ts → Hesaplama fonksiyonlarını yaz
6. src/app/(dashboard)/[modül]/  → UI: page.tsx + components/
```

### 3.1 Prisma Schema Kuralları

```prisma
// ✅ DOĞRU — Türkçe alan adları, PascalCase model adı
model Sozlesme {
  id           String    @id
  firmaId      Int
  siraNo       Int
  tur          String    // "KIRALAMA" | "SATIS" | "GERI_ALISLI_SATIS"
  durum        String    // "TASLAK" | "AKTIF" | "BITMIS"
  tarihi       DateTime
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
  deletedAt    DateTime?             // Soft delete alanı

  firma        Firma     @relation(fields: [firmaId], references: [id])
  urunleri     SozlesmeUrun[]
}

// ❌ YANLIŞ — İngilizce alan adı
model Contract {
  contractDate DateTime
  status       String
}
```

**Kural:** Soft delete için `deletedAt DateTime?` alanı kullanılır. Silme işlemlerinde bu alan güncellenir, kayıt fiziksel olarak silinmez (audit izi korunur).

### 3.2 Zod Şema Kuralları

```typescript
// src/lib/validation/schemas/sozlesme-schema.ts

import { z } from "zod"

// Tekrar eden preprocess'ler için yardımcı — dosya başında tanımla
const optionalString = z.preprocess(
  (val) => (val === null || val === undefined ? "" : String(val)),
  z.string().optional()
)

const optionalNumber = z.preprocess(
  (val) => {
    if (val === null || val === undefined || val === "") return undefined
    const n = Number(val)
    return Number.isNaN(n) ? undefined : n
  },
  z.number().optional().nullable()
)

// Enum şemaları — Prisma enum değerleriyle birebir uyumlu
export const sozlesmeTurEnum = z.enum(["KIRALAMA", "SATIS", "GERI_ALISLI_SATIS"])
export const sozlesmeDurumEnum = z.enum(["TASLAK", "AKTIF", "BITMIS"])

// Create şeması — API POST body ve form doğrulaması için
export const sozlesmeCreateSchema = z.object({
  firmaId: z.number().int().refine((v) => v > 0, { message: "Firma seçiniz" }),
  tur: sozlesmeTurEnum,
  durum: sozlesmeDurumEnum.optional().default("TASLAK"),
  tarihi: z.coerce.date(),
  projeAdresi: z.string().min(1, "Proje adresi gereklidir"),
  aylikKiraUcreti: optionalNumber,
  urunleri: z.array(sozlesmeUrunItemSchema).optional().default([]),
})

// Update şeması — tüm alanlar opsiyonel
export const sozlesmeUpdateSchema = sozlesmeCreateSchema.partial().omit({ firmaId: true })

// Filter şeması — pagination ve arama parametreleri
export const sozlesmeFilterSchema = z.object({
  page:     z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(10),
  search:   z.string().optional(),
  firmaId:  z.coerce.number().int().optional(),
  tur:      sozlesmeTurEnum.optional(),
  durum:    sozlesmeDurumEnum.optional(),
})

// ✅ Tipler şemadan türetilir — ayrıca yazmak YASAK
export type SozlesmeTur          = z.infer<typeof sozlesmeTurEnum>
export type SozlesmeDurum        = z.infer<typeof sozlesmeDurumEnum>
export type SozlesmeCreateFormData = z.infer<typeof sozlesmeCreateSchema>
export type SozlesmeUpdateFormData = z.infer<typeof sozlesmeUpdateSchema>
export type SozlesmeFilterParams  = z.infer<typeof sozlesmeFilterSchema>
```

---

## 4. Backend API Standartları

### 4.1 Route Handler Yapısı

**Konum:** `src/app/api/[modül-adı]/route.ts` ve `src/app/api/[modül-adı]/[id]/route.ts`

**Kesin kurallar:**
- Route içinde `prisma` doğrudan kullanılabilir (bu projede servis katmanı server-side Prisma çağrılarını kapsıyor; client-side için `BaseApiService` extend eden class kullanılır).
- Zod ile validasyon yapılır; `safeParse` başarısız olursa **varsayılan değerler** kullanılır (hard fail yoktur).
- Tüm tarih alanları `.toISOString()` ile string'e çevrilir — JSON serializasyon için zorunludur.
- `Promise.all([findMany, count])` pattern'i — count ve data aynı anda çekilir.
- Response formatı: `{ data, total, page, pageSize }` — tüm list endpoint'leri bu yapıyı döner.

### 4.2 GET — Listeleme + Pagination + Arama

```typescript
// src/app/api/sozlesmeler/route.ts

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/database/prisma"
import { normalizeTurkish, turkishToUpperCase } from "@/lib/utils"
import { sozlesmeFilterSchema } from "@/lib/validation/schemas/sozlesme-schema"

const DEFAULT_PAGE_SIZE = 10
const MAX_PAGE_SIZE = 100

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    // 1. Parametreleri Zod ile doğrula — safeParse kullan, hard fail yok
    const parsed = sozlesmeFilterSchema.safeParse({
      page:     searchParams.get("page")     ?? undefined,
      pageSize: searchParams.get("pageSize") ?? undefined,
      search:   searchParams.get("search")   ?? undefined,
      firmaId:  searchParams.get("firmaId")  ?? undefined,
      tur:      searchParams.get("tur")      ?? undefined,
      durum:    searchParams.get("durum")    ?? undefined,
    })

    // 2. Parse başarısız ise güvenli varsayılan değerler kullan
    const page     = parsed.success ? parsed.data.page : 1
    const pageSize = parsed.success
      ? Math.min(MAX_PAGE_SIZE, parsed.data.pageSize)
      : DEFAULT_PAGE_SIZE
    const search  = parsed.success ? parsed.data.search?.trim() : undefined
    const firmaId = parsed.success ? parsed.data.firmaId : undefined
    const tur     = parsed.success ? parsed.data.tur : undefined
    const durum   = parsed.success ? parsed.data.durum : undefined

    // 3. where koşulu oluştur
    const where: Record<string, unknown> = { deletedAt: null }  // soft delete filtresi

    if (search && search.length > 0) {
      // Türkçe karakter normalizasyonu ile çoklu arama terimi
      const normalized = normalizeTurkish(search)
      const upper = turkishToUpperCase(normalized)
      where.OR = [
        { id:    { contains: normalized } },
        { id:    { contains: upper } },
        { id:    { contains: search } },
        { firma: { unvan: { contains: normalized } } },
        { firma: { unvan: { contains: upper } } },
        { projeAdresi: { contains: normalized } },
      ]
    }

    if (firmaId != null) where.firmaId = firmaId
    if (tur)   where.tur   = tur
    if (durum) where.durum = durum

    // 4. Veri ve toplam sayıyı aynı anda çek (Promise.all — performans)
    const [sozlesmeler, total] = await Promise.all([
      prisma.sozlesme.findMany({
        where,
        include: {
          firma:   { select: { id: true, unvan: true } },
          urunleri: { include: { urun: { select: { id: true, ad: true } } } },
        },
        orderBy: [{ firmaId: "asc" }, { siraNo: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.sozlesme.count({ where }),
    ])

    // 5. Tarih alanlarını ISO string'e dönüştür
    const data = sozlesmeler.map((s) => ({
      ...s,
      tarihi:         s.tarihi.toISOString(),
      baslagicTarihi: s.baslagicTarihi?.toISOString() ?? null,
      bitisTarihi:    s.bitisTarihi?.toISOString()    ?? null,
      createdAt:      s.createdAt.toISOString(),
      updatedAt:      s.updatedAt.toISOString(),
      urunleri: s.urunleri.map((u) => ({
        ...u,
        createdAt: u.createdAt.toISOString(),
        updatedAt: u.updatedAt.toISOString(),
      })),
    }))

    // 6. Standart response formatı — tüm list endpoint'lerde zorunlu
    return NextResponse.json({ data, total, page, pageSize })

  } catch (error) {
    console.error("Sözleşmeler getirme hatası:", error)
    return NextResponse.json(
      { error: "Sözleşmeler getirilemedi" },
      { status: 500 }
    )
  }
}
```

### 4.3 POST — Oluşturma

```typescript
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // 1. Temel validasyon — gerekli alanları kontrol et
    const firmaId = Number(body.firmaId)
    if (!Number.isInteger(firmaId) || firmaId < 1) {
      return NextResponse.json(
        { error: "Geçerli firma ID gerekli" },
        { status: 400 }
      )
    }

    // 2. İlişkisel varlık kontrolü
    const firma = await prisma.firma.findFirst({
      where: { id: firmaId, deletedAt: null },
    })
    if (!firma) {
      return NextResponse.json({ error: "Firma bulunamadı" }, { status: 404 })
    }

    // 3. Auto-increment ID üretimi (bu projenin ID formatı: "{firmaId}.{siraNo}")
    const maxSira = await prisma.sozlesme.aggregate({
      where: { firmaId },
      _max:  { siraNo: true },
    })
    const siraNo = (maxSira._max?.siraNo ?? 0) + 1
    const id = `${firmaId}.${siraNo}`

    // 4. Oluşturma
    const sozlesme = await prisma.sozlesme.create({
      data: { id, firmaId, siraNo, tur: body.tur ?? "KIRALAMA", /* ... */ },
      include: { firma: { select: { id: true, unvan: true } } },
    })

    // 5. Cache invalidation
    revalidatePath("/sozlesmeler")

    // 6. 201 Created
    return NextResponse.json(sozlesme, { status: 201 })

  } catch (error) {
    console.error("Sözleşme oluşturma hatası:", error)
    return NextResponse.json(
      { error: "Sözleşme oluşturulamadı" },
      { status: 500 }
    )
  }
}
```

### 4.4 PUT/PATCH — Güncelleme ve DELETE

```typescript
// src/app/api/sozlesmeler/[id]/route.ts

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { id } = params

    const mevcut = await prisma.sozlesme.findFirst({ where: { id, deletedAt: null } })
    if (!mevcut) {
      return NextResponse.json({ error: "Sözleşme bulunamadı" }, { status: 404 })
    }

    const guncellendi = await prisma.sozlesme.update({
      where: { id },
      data:  { /* body alanları */ },
    })

    revalidatePath("/sozlesmeler")
    return NextResponse.json(guncellendi)

  } catch (error) {
    console.error("Güncelleme hatası:", error)
    return NextResponse.json({ error: "Güncellenemedi" }, { status: 500 })
  }
}

// Soft delete — fiziksel silme yok
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const mevcut = await prisma.sozlesme.findFirst({ where: { id, deletedAt: null } })
    if (!mevcut) {
      return NextResponse.json({ error: "Bulunamadı" }, { status: 404 })
    }

    await prisma.sozlesme.update({
      where: { id },
      data:  { deletedAt: new Date() },  // Soft delete
    })

    revalidatePath("/sozlesmeler")
    return NextResponse.json({ message: "Silindi" })

  } catch (error) {
    return NextResponse.json({ error: "Silinemedi" }, { status: 500 })
  }
}
```

### 4.5 HTTP Statü Kodları

| Durum | Kod |
|---|---|
| Başarılı listeleme / detay | `200 OK` |
| Başarılı oluşturma | `201 Created` |
| Validasyon hatası / geçersiz parametre | `400 Bad Request` |
| Kayıt bulunamadı | `404 Not Found` |
| Sunucu hatası | `500 Internal Server Error` |

### 4.6 Türkçe Arama Normalizasyonu

```typescript
// Türkçe karakterleri normalize et (ş→s, ğ→g, ı→i, ü→u, ö→o, ç→c)
const normalized = normalizeTurkish(search)
// Büyük harfe çevir (SQLite case-insensitive arama için)
const upper = turkishToUpperCase(normalized)

// Her iki form için OR koşulu — kullanıcı hangi formda yazarsa yazsın bulsun
where.OR = [
  { firma: { unvan: { contains: normalized } } },
  { firma: { unvan: { contains: upper } } },
  { firma: { unvan: { contains: search } } },  // orijinal input de denenir
]
```

---

## 5. Frontend Data Table Standartları

### 5.1 columns.tsx — Standart Yapı

```typescript
// src/app/(dashboard)/[modül]/components/columns.tsx
"use client"

import type { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Sozlesme } from "@/lib/services/sozlesme-service"
import { getSozlesmeTuruDisplay, getSozlesmeDurumuDisplay } from "@/lib/utils/sozlesme-calculation"
import { DataTableColumnHeader } from "./data-table-column-header"
import { DataTableRowActions } from "./data-table-row-actions"

// ─── CellTooltip: Taşan metni tooltip ile göster ──────────────────────────────
// Bu bileşeni her columns.tsx dosyasına kopyala (modüle özgü davranış için)
function CellTooltip({
  content,
  className,
}: {
  content: string | null | undefined
  className?: string
}) {
  const [isOverflowing, setIsOverflowing] = useState(false)
  const textRef = useRef<HTMLDivElement>(null)
  const display = content?.trim() ? content : "—"

  useEffect(() => {
    const check = () => {
      if (textRef.current) {
        setIsOverflowing(textRef.current.scrollWidth > textRef.current.clientWidth)
      }
    }
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [content])

  if (!content?.trim()) return <div className={cn("truncate", className)}>—</div>

  const el = <div ref={textRef} className={cn("truncate cursor-default", className)}>{display}</div>
  if (!isOverflowing) return el

  return (
    <Tooltip delayDuration={300}>
      <TooltipTrigger asChild>{el}</TooltipTrigger>
      <TooltipContent side="top" sideOffset={6} className="max-w-[min(90vw,400px)] break-words text-xs">
        {display}
      </TooltipContent>
    </Tooltip>
  )
}

// ─── Tarih formatlama yardımcısı ──────────────────────────────────────────────
function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—"
  try { return new Date(iso).toLocaleDateString("tr-TR") }
  catch { return "—" }
}

// ─── ColumnDef tanımları ──────────────────────────────────────────────────────
export const columns: ColumnDef<Sozlesme>[] = [
  // Zorunlu: seçim kolonu (her tabloda bulunur)
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        aria-label="Tümünü seç"
        className="translate-y-[2px] cursor-pointer"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(v) => row.toggleSelected(!!v)}
        aria-label="Satırı seç"
        className="translate-y-[2px] cursor-pointer"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  // ID kolonu
  {
    accessorKey: "id",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Sözleşme No" />,
    cell: ({ row }) => (
      <div className="tabular-nums font-medium w-16">{row.getValue("id") ?? "—"}</div>
    ),
  },

  // İlişkisel alan (accessorFn kullan)
  {
    accessorFn: (row) => row.firma?.unvan ?? "",
    id: "firma",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Firma" />,
    cell: ({ row }) => (
      <CellTooltip content={row.original.firma?.unvan} className="font-medium max-w-[280px]" />
    ),
  },

  // Enum alanı → Badge ile görüntüle, display metni calculation.ts'ten al
  {
    accessorKey: "tur",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Tür" />,
    cell: ({ row }) => {
      const tur = row.getValue("tur") as string
      if (!tur) return <span className="text-muted-foreground">—</span>
      return <Badge variant="outline">{getSozlesmeTuruDisplay(tur)}</Badge>
    },
  },

  // Tarih kolonu
  {
    accessorKey: "tarihi",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Tarih" />,
    cell: ({ row }) => (
      <div className="text-muted-foreground text-sm whitespace-nowrap">
        {formatDate(row.getValue("tarihi") as string)}
      </div>
    ),
  },

  // Zorunlu: işlem kolonu (her tablonun son kolonu)
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]
```

### 5.2 columns.tsx Kuralları

| Kural | Açıklama |
|---|---|
| `"use client"` | Her `columns.tsx` dosyasının ilk satırı |
| `DataTableColumnHeader` | Tüm header'larda `title` prop'u **Türkçe** |
| `CellTooltip` | Kırpılabilecek her metin hücresi için — taşmıyorsa tooltip açılmaz |
| `accessorFn` | İlişkisel (nested) alanlarda `accessorKey` yerine `accessorFn + id` |
| `formatDate` | Tarih hücreleri için lokal yardımcı fonksiyon — `"tr-TR"` locale |
| `formatCurrency` | Para hücreleri için `sozlesme-calculation.ts`'ten import et |
| Enum display | `getSozlesmeTuruDisplay()` gibi calculation.ts fonksiyonları kullan |
| `Badge` | `variant="outline"` tür için, `variant="secondary"` durum için |
| Select kolonu | İlk kolon, `enableSorting: false, enableHiding: false` |
| Actions kolonu | Son kolon, `id: "actions"` |

### 5.3 page.tsx — State ve Pagination Yönetimi

```typescript
// src/app/(dashboard)/sozlesmeler/page.tsx
"use client"

const DEFAULT_PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 500

export default function SozlesmelerPage() {
  const [data, setData]           = useState<Sozlesme[]>([])
  const [total, setTotal]         = useState(0)
  const [page, setPage]           = useState(1)
  const [pageSize, setPageSize]   = useState(DEFAULT_PAGE_SIZE)
  const [loading, setLoading]     = useState(true)
  const [searchInput, setSearchInput] = useState("")  // anlık input (debounce öncesi)
  const [searchTerm, setSearchTerm]   = useState("")  // gerçek arama terimi (debounce sonrası)
  const [editingItem, setEditingItem] = useState<Sozlesme | null>(null)

  // Debounce: kullanıcı yazmayı bırakınca arama yap
  useEffect(() => {
    const id = window.setTimeout(() => {
      setSearchTerm(searchInput)
      setPage(1)  // Arama değişince sayfa 1'e dön
    }, SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(id)
  }, [searchInput])

  // Veri yükleme
  const refresh = useCallback(async (p = page, ps = pageSize, s = searchTerm) => {
    setLoading(true)
    const res = await sozlesmeService.getSozlesmeler({ page: p, pageSize: ps, search: s || undefined })
    if (res.data) {
      setData(res.data.data)
      setTotal(res.data.total)
    }
    setLoading(false)
  }, [page, pageSize, searchTerm])

  useEffect(() => {
    if (searchTerm === searchInput) refresh(page, pageSize, searchTerm)
  }, [page, pageSize, searchTerm])

  // Sayfa değişimi: TanStack Table 0-indexed, API 1-indexed
  const handlePageChange = (newPageIndex: number) => setPage(newPageIndex + 1)
  const handlePageSizeChange = (newSize: number) => { setPageSize(newSize); setPage(1) }

  return (
    <Card>
      <CardContent>
        <DataTable
          data={data}
          columns={columns}
          totalRowCount={total}
          pageIndex={page - 1}     // 0-indexed for TanStack Table
          pageSize={pageSize}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onRefresh={() => refresh()}
          searchValue={searchInput}
          onSearchChange={setSearchInput}
          onClearSearch={() => setSearchInput("")}
        />
      </CardContent>
    </Card>
  )
}
```

---

## 6. Modal Form Standartları

### 6.1 AddModal Yapısı

```typescript
// src/app/(dashboard)/[modül]/components/add-modal.tsx
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { sozlesmeCreateSchema, type SozlesmeCreateFormData } from "@/lib/validation/schemas/sozlesme-schema"
import { sozlesmeService } from "@/lib/services/sozlesme-service"
import { notify } from "@/lib/notifications"

const defaultValues: SozlesmeCreateFormData = {
  firmaId: 0,
  tur: "KIRALAMA",
  durum: "TASLAK",
  // ... tüm alanlar için güvenli varsayılan
}

export function AddModal({ onSuccess }: { onSuccess?: () => void }) {
  const [open, setOpen] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<SozlesmeCreateFormData>({
    resolver: zodResolver(sozlesmeCreateSchema),
    defaultValues,
  })

  async function onSubmit(data: SozlesmeCreateFormData) {
    setApiError(null)
    const res = await sozlesmeService.createSozlesme(data)

    if (res.error) {
      setApiError(res.error)
      notify.error("Sözleşme eklenemedi", res.error)  // sonner toast
      return
    }

    form.reset(defaultValues)
    setOpen(false)
    onSuccess?.()
    notify.success("Sözleşme başarıyla eklendi")  // sonner toast
  }

  function handleOpenChange(next: boolean) {
    if (!next) { form.reset(defaultValues); setApiError(null) }
    setOpen(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="w-4 h-4" />Yeni Ekle</Button>
      </DialogTrigger>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* FormField'lar */}
            {apiError && <p className="text-sm text-destructive">{apiError}</p>}
            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>İptal</Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>Kaydet</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
```

### 6.2 Modal Kuralları

| Kural | Açıklama |
|---|---|
| `zodResolver` | Her form `zodResolver(schema)` ile doğrulanır |
| `defaultValues` | Dosya başında sabit olarak tanımlanır — inline object yazılmaz |
| `notify.success/error` | Her başarı/hata için `sonner` toast kullanılır |
| `apiError` state | API'dan gelen hata mesajı form altında gösterilir |
| Modal kapanınca `form.reset()` | `handleOpenChange(false)` tetiklenince form sıfırlanır |
| `isSubmitting` | Submit butonunu disable etmek için `form.formState.isSubmitting` kullanılır |
| `onSuccess` callback | Başarılı submit sonrası parent `page.tsx`'teki `refresh()` çağrılır |

---

## 7. Servis Katmanı (BaseApiService)

### 7.1 BaseApiService

```typescript
// src/lib/services/base-api-service.ts

export interface ApiResponse<T = unknown> {
  data?:    T
  success?: boolean
  error?:   string
}

export class BaseApiService {
  protected async get<T>(path: string): Promise<ApiResponse<T>>
  protected async post<T>(path: string, body: unknown): Promise<ApiResponse<T>>
  protected async put<T>(path: string, body: unknown): Promise<ApiResponse<T>>
  protected async delete<T>(path: string): Promise<ApiResponse<T>>
}
```

### 7.2 Modül Servisi

```typescript
// src/lib/services/sozlesme-service.ts

import { BaseApiService, type ApiResponse } from "./base-api-service"
import type { SozlesmeFilterParams } from "@/lib/validation/schemas/sozlesme-schema"

// ✅ Entity tipi servis dosyasında tanımlanır — UI dosyasında tekrar tanımlanmaz
export interface Sozlesme {
  id:        string
  firmaId:   number
  siraNo:    number
  tur:       string
  durum:     string
  tarihi:    string
  firma?:    { id: number; unvan: string }
  urunleri?: SozlesmeUrun[]
}

export interface GetSozlesmelerResult {
  data:     Sozlesme[]
  total:    number
  page:     number
  pageSize: number
}

export class SozlesmeService extends BaseApiService {
  private readonly basePath = "/api/sozlesmeler"

  async getSozlesmeler(params?: SozlesmeFilterParams): Promise<ApiResponse<GetSozlesmelerResult>> {
    const searchParams = new URLSearchParams()
    if (params?.page != null)     searchParams.set("page",     String(params.page))
    if (params?.pageSize != null) searchParams.set("pageSize", String(params.pageSize))
    if (params?.search?.trim())   searchParams.set("search",   params.search.trim())
    if (params?.firmaId != null)  searchParams.set("firmaId",  String(params.firmaId))
    if (params?.tur)              searchParams.set("tur",      params.tur)
    if (params?.durum)            searchParams.set("durum",    params.durum)
    const path = searchParams.toString() ? `${this.basePath}?${searchParams}` : this.basePath
    return this.get<GetSozlesmelerResult>(path)
  }

  async getSozlesmeById(id: string): Promise<ApiResponse<Sozlesme>> {
    return this.get<Sozlesme>(`${this.basePath}/${encodeURIComponent(id)}`)
  }

  async createSozlesme(data: SozlesmeCreatePayload): Promise<ApiResponse<Sozlesme>> {
    return this.post<Sozlesme>(this.basePath, data)
  }

  async updateSozlesme(id: string, data: SozlesmeUpdatePayload): Promise<ApiResponse<Sozlesme>> {
    return this.put<Sozlesme>(`${this.basePath}/${encodeURIComponent(id)}`, data)
  }

  async deleteSozlesme(id: string): Promise<ApiResponse<{ message?: string }>> {
    return this.delete<{ message?: string }>(`${this.basePath}/${encodeURIComponent(id)}`)
  }
}

// Singleton export — her yerde aynı instance
export const sozlesmeService = new SozlesmeService()
```

### 7.3 Servis Kuralları

| Kural | Açıklama |
|---|---|
| `BaseApiService` extend | Tüm modül servisleri `BaseApiService`'i extend eder |
| Singleton export | `export const xyzService = new XyzService()` — `new` her çağrıda oluşturulmaz |
| UI bağımsızlık | Servis içinde `toast`, `router`, `useState` vs. **kullanılmaz** |
| `encodeURIComponent` | ID içeren path'lerde zorunlu (özellikle `"."` içeren composite ID'ler için) |
| `ApiResponse<T>` | Tüm metodlar bu generic tip döner — `data`, `success`, `error` alanları |

---

## 8. Hesaplama ve İş Mantığı (SSOT)

### 8.1 Neden Merkezi Hesaplama?

Finansal hesaplamalar **iki veya daha fazla yerde** tanımlanırsa tutarsızlık kaçınılmazdır. Bu projede tüm hesaplamalar ilgili `*-calculation.ts` dosyasında yaşar; API route ve UI sadece bu fonksiyonları **import ederek** kullanır.

```
src/lib/utils/
├── teklif-calculation.ts      → Teklif araToplam, KDV, genelToplam hesaplamaları
├── sozlesme-calculation.ts    → Sözleşme bedeli, cari kira, uzatma, hasar hesaplamaları
└── format.ts                  → Para, tarih, telefon formatlama (UI-only, hesap yok)

src/lib/config/
└── calculation.config.ts      → KDV oranı, ay/gün sabiti, para birimi (SSOT)
```

### 8.2 Calculation Modülü Yapısı

```typescript
// src/lib/utils/teklif-calculation.ts

// 1. Tipler — bu dosyadan export edilir
export interface TeklifData { id: string; tur: TeklifTuru; teklifSuresi: number | null; urunleri: TeklifUrunData[] }
export interface TeklifHesaplamaData { araToplam: number; kdv: number; genelToplam: number }

// 2. Prisma adapter — Prisma'nın Decimal/nested objelerini düzleştirir
export function adaptPrismaTeklifForCalculation(prismaTeklif: PrismaTeklifWithRelations): TeklifData { ... }

// 3. Atomik hesaplama fonksiyonları — pure functions
export function calculateTeklifUrunTutar(urun, teklifTuru, teklifSuresi): number { ... }
export function calculateTeklifAraToplam(teklif: TeklifData): number { ... }
export function calculateTeklifKDV(araToplam, kdvOrani = 0.2): number { ... }

// 4. Ana hesaplama fonksiyonu — tüm sonuçları birleştirir
export function calculateTeklifHesaplama(teklif: TeklifData, options?): TeklifHesaplamaData { ... }

// 5. Display yardımcıları — enum → Türkçe metin
export function getTeklifTuruDisplay(tur: TeklifTuru): string { ... }

// 6. Formatlama (calculation modülüne ait olanlar)
export function formatCurrency(amount: number): string { ... }
```

### 8.3 Config'den Sabit Okuma

```typescript
// ✅ DOĞRU — config'den oku
import { getKdvOrani, getGunPerAy, getCurrencyCode, getLocale } from "@/lib/config/calculation.config"

const kdvOrani = getKdvOrani()  // 0.20
const gunPerAy = getGunPerAy()  // 30

// ❌ YANLIŞ — magic number
const kdv = araToplam * 0.20   // 0.20 nereden geldi? Değişirse tüm dosyaları bulmak gerekir
```

### 8.4 API Route'da Hesaplama Kullanımı

```typescript
// ✅ DOĞRU — calculation.ts'ten import et, API route içinde hesaplama mantığı yazma
import {
  adaptPrismaTeklifForCalculation,
  calculateTeklifAraToplam,
} from "@/lib/utils/teklif-calculation"

const data = teklifler.map((t) => {
  const teklifForCalc = adaptPrismaTeklifForCalculation(t)
  const genelToplam = calculateTeklifAraToplam(teklifForCalc)
  return { ...t, genelToplam, tarihi: t.tarihi.toISOString() }
})

// ❌ YANLIŞ — hesaplamayı API route içine gömmek
const data = teklifler.map((t) => {
  const genelToplam = t.urunleri.reduce((sum, u) => sum + u.miktar * u.aylikKiraUcreti * (t.teklifSuresi / 30), 0)
  return { ...t, genelToplam }
})
```

---

## 9. İsimlendirme Kuralları

### 9.1 Entity ve Model İsimlendirme

| Kategori | Kural | Örnek |
|---|---|---|
| Prisma model | PascalCase, Türkçe | `Firma`, `Musteri`, `Urun`, `Sozlesme` |
| Modül dizini | kebab-case, çoğul | `firmalar`, `musteriler`, `urunler`, `sozlesmeler` |
| API route | modül adıyla aynı | `/api/sozlesmeler`, `/api/teklifler` |
| Servis class | PascalCase + `Service` | `FirmaService`, `SozlesmeService` |
| Servis instance | camelCase + `Service` | `firmaService`, `sozlesmeService` |
| Servis dosyası | kebab-case + `-service` | `firma-service.ts`, `sozlesme-service.ts` |
| Zod şema | camelCase + `Schema` | `sozlesmeCreateSchema`, `teklifFilterSchema` |
| Şema tipi | PascalCase + `FormData/Params` | `SozlesmeCreateFormData`, `TeklifFilterParams` |
| Calculation dosyası | kebab-case + `-calculation` | `sozlesme-calculation.ts` |
| Hesaplama fonksiyonu | camelCase, `calculate` prefix | `calculateHesapDurumu`, `calculateTeklifAraToplam` |
| Display fonksiyonu | camelCase, `get...Display` | `getSozlesmeTuruDisplay`, `getTeklifDurumDisplay` |
| Adapter fonksiyonu | camelCase, `adaptPrisma...` | `adaptPrismaSozlesmeForCalculation` |

### 9.2 Servis Fonksiyon İsimleri

```typescript
// Standart CRUD isim kalıbı
getSozlesmeler(params?)    → liste (paginated)
getSozlesmeById(id)        → tekil
createSozlesme(data)       → oluştur
updateSozlesme(id, data)   → güncelle
deleteSozlesme(id)         → sil (soft veya hard)
```

---

## 10. Geliştirici Kontrol Listesi

Yeni bir değişikliği tamamlamadan önce şu soruları yanıtla:

### Schema & Tip
- [ ] Entity `prisma/schema.prisma`'da tanımlı ve migration çalıştırıldı mı?
- [ ] Zod şeması Prisma modeliyle birebir uyumlu mu?
- [ ] Tüm tipler `z.infer<typeof schema>` ile türetildi mi? (Elle yazılmış tip yok mu?)
- [ ] Soft delete gerekiyorsa `deletedAt DateTime?` alanı şemada mı?

### API Katmanı
- [ ] GET response formatı `{ data, total, page, pageSize }` mi?
- [ ] `Promise.all([findMany, count])` kullanılıyor mu?
- [ ] Query parametreleri `safeParse` ile doğrulanıyor mu?
- [ ] Tarih alanları `.toISOString()` ile dönüştürülüyor mu?
- [ ] Türkçe arama için `normalizeTurkish + turkishToUpperCase` kullanılıyor mu?
- [ ] Hata durumları uygun HTTP status kodu ile dönüyor mu?

### Servis Katmanı
- [ ] `BaseApiService` extend ediliyor mu?
- [ ] Singleton export (`export const xyzService = new XyzService()`) var mı?
- [ ] `encodeURIComponent` ID içeren path'lerde kullanılıyor mu?

### UI Katmanı
- [ ] `columns.tsx`'te `"use client"` direktifi var mı?
- [ ] Tüm header title'ları Türkçe mi?
- [ ] `CellTooltip` kırpılabilecek metin hücrelerinde kullanılıyor mu?
- [ ] Enum değerleri için `get...Display()` fonksiyonu kullanılıyor mu?
- [ ] `formatDate` ve `formatCurrency` yardımcıları kullanılıyor mu?
- [ ] Modal formlarda `zodResolver` ve `defaultValues` tanımlı mı?
- [ ] `notify.success/error` (`sonner`) kullanılıyor mu?
- [ ] `onSuccess` callback `page.tsx`'te `refresh()` tetikliyor mu?

### Hesaplama & Config
- [ ] Finansal hesaplamalar `*-calculation.ts` dosyasında mı?
- [ ] Magic number yok, config'den mi okunuyor?
- [ ] `adaptPrisma...ForCalculation` adapter fonksiyonu kullanılıyor mu?

---

## 11. Anti-Pattern Listesi

Aşağıdaki kalıpları **hiçbir zaman** kullanma:

```
❌ Component içinde doğrudan fetch/axios çağrısı (service kullan)
❌ process.env doğrudan erişimi (lib/env.ts üzerinden oku)
❌ API route içinde hesaplama mantığı (*-calculation.ts'e taşı)
❌ UI bileşeni içinde finansal/durum hesaplaması
❌ Magic number (0.20, 30, vb.) — config'den oku
❌ Zod şeması olmadan form doğrulaması
❌ z.infer<> dışında elle yazılmış tip (type FormData = {...})
❌ any tipi kullanımı — unknown + type guard kullan
❌ console.log production kodunda (sadece server-side error log kabul edilir)
❌ Türkçe olmayan column title (örn. "Name" yerine "Ad")
❌ Modal kapanınca form.reset() çağrılmaması
❌ encodeURIComponent olmadan composite ID'li URL
❌ Hesaplama sonucunu API yerine UI'da yapıp saklamak
❌ Servis class'ı singleton olarak export etmemek
❌ // @ts-ignore veya // @ts-expect-error kullanımı
```

---

## 12. Yeni Modül Ekleme Akışı

Örnek: `Sevkiyat` modülü ekleme

### Adım 1 — Prisma Schema

```prisma
// prisma/schema.prisma
model Sevkiyat {
  id        String    @id
  firmaId   Int
  sozlesmeId String?
  siraNo    Int
  tur       String    // "SEVK" | "IADE"
  durum     String    // "TASLAK" | "ONAYLANDI" | ...
  tarihi    DateTime
  notu      String?
  deletedAt DateTime? // Soft delete
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt

  firma    Firma    @relation(fields: [firmaId], references: [id])
  urunleri SevkiyatUrun[]
}
```

```bash
npx prisma migrate dev --name add_sevkiyat
```

### Adım 2 — Zod Şeması

```typescript
// src/lib/validation/schemas/sevkiyat-schema.ts
export const sevkiyatTurEnum    = z.enum(["SEVK", "IADE"])
export const sevkiyatDurumEnum  = z.enum(["TASLAK", "ONAYLANDI", "IPTAL"])

export const sevkiyatCreateSchema = z.object({
  firmaId:    z.number().int().positive("Firma seçiniz"),
  sozlesmeId: z.string().optional().nullable(),
  tur:        sevkiyatTurEnum,
  durum:      sevkiyatDurumEnum.default("TASLAK"),
  tarihi:     z.coerce.date(),
  notu:       z.string().optional(),
  urunleri:   z.array(sevkiyatUrunSchema).optional().default([]),
})

export const sevkiyatFilterSchema = z.object({
  page:      z.coerce.number().int().min(1).default(1),
  pageSize:  z.coerce.number().int().min(1).max(100).default(10),
  search:    z.string().optional(),
  firmaId:   z.coerce.number().int().optional(),
  tur:       sevkiyatTurEnum.optional(),
  durum:     sevkiyatDurumEnum.optional(),
})

export type SevkiyatCreateFormData = z.infer<typeof sevkiyatCreateSchema>
export type SevkiyatFilterParams   = z.infer<typeof sevkiyatFilterSchema>
```

### Adım 3 — Hesaplama Modülü

```typescript
// src/lib/utils/sevkiyat-calculation.ts
export type SevkiyatTuru  = "SEVK" | "IADE"
export type SevkiyatDurum = "TASLAK" | "ONAYLANDI" | "IPTAL"

export function getSevkiyatTuruDisplay(tur: SevkiyatTuru | string): string {
  const map: Record<string, string> = { SEVK: "Sevk", IADE: "İade" }
  return map[tur] || tur
}

export function getSevkiyatDurumDisplay(durum: SevkiyatDurum | string): string {
  const map: Record<string, string> = {
    TASLAK: "Taslak", ONAYLANDI: "Onaylandı", IPTAL: "İptal"
  }
  return map[durum] || durum
}

export function calculateSevkiyatTotals(sevkiyat: SevkiyatData): SevkiyatHesaplamaData {
  // ... hesaplama mantığı
}
```

### Adım 4 — Servis

```typescript
// src/lib/services/sevkiyat-client.service.ts
import { BaseApiService } from "./base-api-service"

export class SevkiyatClientService extends BaseApiService {
  private readonly basePath = "/api/sevkiyatlar"

  async getSevkiyatlar(params?: SevkiyatFilterParams) {
    // URLSearchParams oluştur...
    return this.get<GetSevkiyatlarResult>(path)
  }

  async createSevkiyat(data: SevkiyatCreatePayload) {
    return this.post<SevkiyatClient>(this.basePath, data)
  }
  // updateSevkiyat, deleteSevkiyat...
}

export const sevkiyatService = new SevkiyatClientService()
```

### Adım 5 — API Route

```typescript
// src/app/api/sevkiyatlar/route.ts
// GET: sevkiyatFilterSchema ile parse et, Promise.all([findMany, count]), { data, total, page, pageSize } dön
// POST: firmaId doğrula, sozlesmeId doğrula, siraNo hesapla, ID üret, kayıt oluştur, 201 dön
```

### Adım 6 — UI

```
src/app/(dashboard)/sevkiyatlar/
├── page.tsx                          → State, debounce, refresh
└── components/
    ├── columns.tsx                   → ColumnDef<SevkiyatClient>[]
    ├── data-table.tsx
    ├── data-table-column-header.tsx
    ├── data-table-pagination.tsx
    ├── data-table-row-actions.tsx
    ├── data-table-toolbar.tsx
    ├── add-modal.tsx                 → Dialog + react-hook-form + zodResolver
    └── edit-modal.tsx
```

---

*Bu belge projenin yaşayan mimarisini yansıtır. Mimari değişiklik yapıldığında bu belge güncellenmeli ve her modülün belgeye uygunluğu kontrol edilmelidir.*
