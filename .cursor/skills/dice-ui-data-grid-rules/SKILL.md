---
name: dice-ui-data-grid-rules
description: Provides rules and best-practices for installing, importing, configuring, and debugging the Dice UI Data Grid. Use when adding, editing, or debugging Data Grid components, hooks, types, or when the user mentions @diceui/data-grid, Dice UI, shadcn CLI, or data-grid.
---

# Dice UI Data Grid Kuralları

Bu skill, proje içinde Dice UI Data Grid (TanStack Table + TanStack Virtual tabanlı, shadcn ile eklenen `@diceui/data-grid`) ile ilgili kod yazarken veya hata ayıklarken takip edilmesi gereken zorunlu kuralları ve en iyi uygulamaları içerir.

## Ne zaman kullanılır
- Kullanıcı `@diceui/data-grid`, `data-grid`, `Dice UI`, veya `shadcn` CLI'den bahsettiğinde.
- Yeni Data Grid bileşeni, hook veya util eklenirken.
- `components/data-grid/*`, `lib/data-grid`, `hooks/use-data-grid` veya `types/data-grid` dosyaları değiştirilirken.

## Hızlı Kurulum (shadcn CLI)
shadcn CLI kullanılarak ana ve isteğe bağlı paketler şu şekilde eklenmelidir:

- Ana bileşen:
  ```bash
  npx shadcn@latest add "@diceui/data-grid"
  ```
- İsteğe bağlı menüler:
  ```bash
  npx shadcn@latest add "@diceui/data-grid-select-column"
  npx shadcn@latest add "@diceui/data-grid-sort-menu"
  npx shadcn@latest add "@diceui/data-grid-filter-menu"
  npx shadcn@latest add "@diceui/data-grid-row-height-menu"
  npx shadcn@latest add "@diceui/data-grid-view-menu"
  ```
- Klavye kısayolları ve undo/redo:
  ```bash
  npx shadcn@latest add "@diceui/data-grid-keyboard-shortcuts"
  npx shadcn@latest add "@diceui/use-data-grid-undo-redo"
  ```

## Kritik Import Düzeltmeleri (ZORUNLU)
shadcn CLI, proje içindeki özel bileşen yollarını (custom component paths) doğru çevirmeyebilir. Kurulumdan sonra aşağıdaki düzeltmeler mutlaka yapılmalıdır:

- Tipler (types) için: tüm dosyalarda `@/components/data-grid/data-grid` içinden tip import eden kodlar `@/types/data-grid`'e yönlendirilmeli.
  Örnek: `CellPosition`, `Direction`, `FileCellData`, `RowHeightValue` vb. tipler `@/types/data-grid`'den alınmalı.

- Yardımcı fonksiyonlar (utils) için: `getCellKey`, `parseCellKey`, `getScrollDirection`, `scrollCellIntoView`, `matchSelectOption`, `getIsFileCellData`, `getIsInPopover`, `getRowHeightValue` vb. `@/lib/data-grid`'den import edilmeli.

- Uygulanacak dosyalar:
  - `lib/data-grid.ts`
  - `hooks/use-data-grid.ts`
  - Tüm `components/data-grid/*.tsx` dosyaları

Her dosya değişikliğinden sonra importların aşağıdaki hedefleri kullandığından emin olun: `@/types/data-grid` ve `@/lib/data-grid`.

## Temel Kullanım Şablonu
Her Data Grid bileşeni `useDataGrid` hook'u ve `<DataGrid>` bileşeni etrafında kurulmalıdır. Örnek (kısa):

```tsx
import { DataGrid } from "@/components/data-grid/data-grid";
import { DataGridKeyboardShortcuts } from "@/components/data-grid/data-grid-keyboard-shortcuts";
import { useDataGrid } from "@/hooks/use-data-grid";

export default function MyDataGrid() {
  const { table, ...dataGridProps } = useDataGrid({ data, columns, onDataChange, getRowId });
  return (
    <>
      <DataGridKeyboardShortcuts />
      <DataGrid table={table} {...dataGridProps} />
    </>
  );
}
```

## Hücre Tipleri (Cell Variants) — Özet
- short-text, long-text, number, url, checkbox, select, multi-select, date, file
- Her sütun meta.cell.variant ile belirtilecek.
- `file` hücreleri için `onFilesUpload` ve `onFilesDelete` handler'ları sağlanmalıdır.

## Gelişmiş Özellikler — Özet
- enableSearch: useDataGrid içine eklenir; klavye kısayollarına searchState geçirilir.
- enablePaste: yapıştırma desteklenir; eğer yeni satır ekleniyorsa performans için `onRowsAdd` kullanın.
- onRowAdd / onRowsDelete: satır yönetimi callback'leri.
- Undo/Redo: `useDataGridUndoRedo` ile `trackCellsUpdate`, `trackRowsAdd`, `trackRowsDelete` kullanılmalı.
- RTL: Sağdan sola diller için tablo `DirectionProvider dir="rtl"` ile sarılmalıdır.

## Dosya ve Export Kontrolleri
- Yeni veya değiştirilmiş Data Grid dosyalarında aşağıdakileri kontrol edin:
  1. `types` importları `@/types/data-grid`'den geliyor mu?
  2. `utils` importları `@/lib/data-grid`'den geliyor mu?
  3. `useDataGrid` hook'u doğru props ile kullanılıyor mu (data, columns, onDataChange, getRowId vs.)?
  4. Eğer paste/undo/row-add gibi özellikler kullanılıyorsa ilgili callback'ler tanımlı mı?

## Hata Ayıklama İpuçları
- UI beklenmedik tip hatası veriyorsa import kaynaklarını kontrol edin (özellikle types vs components import karışması).
- Kısa süreli performans sorunlarında virtualization (TanStack Virtual) ve `enablePaste`/`onRowsAdd` kullanımını gözden geçirin.
- Klavye kısayolları çalışmıyorsa `DataGridKeyboardShortcuts` bileşeninin sayfada render edildiğini ve doğru prop'ları aldığını doğrulayın.

## Quick Checklist (Kopyala/Yapıştır)
- [ ] Paketler shadcn CLI ile eklendi (ana + gereken opsiyoneller)
- [ ] `@/types/data-grid` ve `@/lib/data-grid` import düzeltmeleri yapıldı
- [ ] useDataGrid + DataGrid bileşeni şablonuna uyuldu
- [ ] onFilesUpload/onFilesDelete varsa doğru handler'lar mevcut
- [ ] enablePaste/enableSearch/UndoRedo kullanımı için gerekli callback'ler ve hook'lar tanımlı
- [ ] RTL gerekiyorsa `DirectionProvider dir="rtl"` kullanıldı

## Referanslar
- shadcn/ui CLI — custom component path issue: https://github.com/shadcn-ui/ui/issues/8308
- Dice UI paketleri ve kullanım dokümanları (proje içinde yerel README'ler veya resmi paket dokümantasyonu)

---
## Ek Notlar
SKILL.md kısa ve hedef odaklı tutuldu. Daha detaylı örnekler veya uzun referanslar gerekiyorsa `reference.md` veya `examples.md` dosyaları yaratın ve buraya link verin.

