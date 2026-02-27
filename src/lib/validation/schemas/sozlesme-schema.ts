/**
 * Sözleşme Validation Schema
 * Zod ile sözleşme form ve API validasyonu.
 * Prisma Sozlesme, SozlesmeUrun ve OdemePlani modellerine uyumludur.
 */

import { z } from "zod"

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

/** Sözleşme türü enum */
export const sozlesmeTurEnum = z.enum([
  "KIRALAMA",
  "SATIS",
  "GERI_ALISLI_SATIS",
])

/** Sözleşme durum enum */
export const sozlesmeDurumEnum = z.enum(["TASLAK", "AKTIF", "BITMIS"])

/** Sözleşme ürün satırı (create/update) */
export const sozlesmeUrunItemSchema = z.object({
  urunId: z
    .number()
    .int()
    .refine((v) => v > 0, { message: "Ürün seçiniz" }),
  miktar: z.number().int().min(1, "Miktar en az 1 olmalı"),
  iscilikUygula: z.boolean().optional().default(false),
})

/** Ödeme planı satırı (opsiyonel) */
export const odemePlaniItemSchema = z.object({
  odemeTuru: z.enum(["NAKIT", "CEK"]),
  tutar: z.number().min(0, "Tutar 0 veya büyük olmalı"),
  vadeTarihi: z.coerce.date().optional().nullable(),
})

/** Sözleşme oluşturma şeması (API + form) */
export const sozlesmeCreateSchema = z.object({
  firmaId: z
    .number()
    .int()
    .refine((v) => v > 0, { message: "Firma seçiniz" }),
  tur: sozlesmeTurEnum,
  durum: sozlesmeDurumEnum.optional().default("TASLAK"),
  tarihi: z.coerce.date(),
  baslagicTarihi: z.coerce.date().optional().nullable(),
  bitisTarihi: z.coerce.date().optional().nullable(),
  projeAdresi: z.string().min(1, "Proje adresi gereklidir"),
  sozlesmeSuresi: optionalNumber,
  kiraUzamaYuzdesi: optionalNumber,
  aylikKiraUcreti: optionalNumber,
  hasarliUrunBedeli: optionalNumber,
  teminatBedeli: optionalNumber,
  iscilikBirimUcreti: optionalNumber,
  geriAlisBedeli: optionalNumber,
  satisBirimUcreti: optionalNumber,
  nakitYuzdesi: optionalNumber,
  cekVadeleri: z.string().optional().default(""),
  urunleri: z.array(sozlesmeUrunItemSchema).optional().default([]),
  odemePlani: z.array(odemePlaniItemSchema).optional().default([]),
})

/** Sözleşme güncelleme şeması (id ve siraNo değiştirilmez) */
export const sozlesmeUpdateSchema = z.object({
  tur: sozlesmeTurEnum.optional(),
  durum: sozlesmeDurumEnum.optional(),
  tarihi: z.coerce.date().optional(),
  baslagicTarihi: z.coerce.date().optional().nullable(),
  bitisTarihi: z.coerce.date().optional().nullable(),
  projeAdresi: z.string().min(1, "Proje adresi gereklidir").optional(),
  sozlesmeSuresi: optionalNumber,
  kiraUzamaYuzdesi: optionalNumber,
  aylikKiraUcreti: optionalNumber,
  hasarliUrunBedeli: optionalNumber,
  teminatBedeli: optionalNumber,
  iscilikBirimUcreti: optionalNumber,
  geriAlisBedeli: optionalNumber,
  satisBirimUcreti: optionalNumber,
  nakitYuzdesi: optionalNumber,
  cekVadeleri: z.string().optional(),
  urunleri: z.array(sozlesmeUrunItemSchema).optional(),
  odemePlani: z.array(odemePlaniItemSchema).optional(),
})

/** Liste filtre / sayfalama parametreleri */
export const sozlesmeFilterSchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(10),
  search: z.string().optional(),
  firmaId: z.coerce.number().int().optional(),
  tur: sozlesmeTurEnum.optional(),
  durum: sozlesmeDurumEnum.optional(),
})

export type SozlesmeTur = z.infer<typeof sozlesmeTurEnum>
export type SozlesmeDurum = z.infer<typeof sozlesmeDurumEnum>
export type SozlesmeUrunItem = z.infer<typeof sozlesmeUrunItemSchema>
export type OdemePlaniItem = z.infer<typeof odemePlaniItemSchema>
export type SozlesmeCreateFormData = z.infer<typeof sozlesmeCreateSchema>
export type SozlesmeUpdateFormData = z.infer<typeof sozlesmeUpdateSchema>
export type SozlesmeFilterParams = z.infer<typeof sozlesmeFilterSchema>
