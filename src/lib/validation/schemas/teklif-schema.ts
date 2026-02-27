/**
 * Teklif Validation Schema
 * Zod ile teklif form ve API validasyonu.
 * Prisma Teklif ve TeklifUrun modellerine uyumludur.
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

/** Teklif türü enum */
export const teklifTurEnum = z.enum(["KIRALAMA", "SATIS", "GERI_ALISLI_SATIS"])

/** Teklif durum enum */
export const teklifDurumEnum = z.enum([
  "TASLAK",
  "GONDERILDI",
  "ONAYLANDI",
  "REDDEDILDI",
])

/** Teklif ürün satırı (create/update) */
export const teklifUrunItemSchema = z.object({
  urunId: z
    .number()
    .int()
    .refine((v) => v > 0, { message: "" }),
  miktar: z.number().int().min(1, ""),
  aylikKiraUcreti: optionalNumber,
  satisBirimUcreti: optionalNumber,
  iscilikBirimUcreti: optionalNumber,
  geriAlisBedeli: optionalNumber,
})

/** Teklif oluşturma şeması (API + form) */
export const teklifCreateSchema = z
  .object({
    firmaId: z
      .number()
      .int()
      .refine((v) => v > 0, { message: "" }),
    tur: teklifTurEnum,
    durum: teklifDurumEnum,
    tarihi: z.coerce.date(),
    gecerlilikTarihi: z.coerce.date(),
    teklifSuresi: optionalNumber,
    hasarliUrunBedeli: optionalNumber,
    teminatBedeli: optionalNumber,
    nakitYuzdesi: optionalNumber,
    cekVadeleri: optionalString,
    teklifNotu: optionalString,
    urunleri: z
      .array(teklifUrunItemSchema)
      .min(1, "")
      .optional()
      .default([]),
  })
  .refine(
    (data) => {
      // Nakit yüzdesi 100 ise çek vadeleri boş olmalı
      if (data.nakitYuzdesi === 100) {
        return !data.cekVadeleri || data.cekVadeleri.trim() === ""
      }
      return true
    },
    {
      message: "",
      path: ["cekVadeleri"],
    }
  )
  .superRefine((data, ctx) => {
    const tur = data.tur
    if (tur === "KIRALAMA") {
      const val = data.teklifSuresi
      const invalid =
        val === undefined ||
        val === null ||
        (typeof val === "number" && (Number.isNaN(val) || val < 1))
      if (invalid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: " ",
          path: ["teklifSuresi"],
        })
      }
    }
    const urunleri = data.urunleri ?? []
    urunleri.forEach((urun, index) => {
      if (tur === "KIRALAMA") {
        const val = urun.aylikKiraUcreti
        if (val === undefined || val === null || (typeof val === "number" && Number.isNaN(val))) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: " ",
            path: ["urunleri", index, "aylikKiraUcreti"],
          })
        } else if (typeof val === "number" && val < 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: " ",
            path: ["urunleri", index, "aylikKiraUcreti"],
          })
        }
      }
      if (tur === "SATIS") {
        const val = urun.satisBirimUcreti
        if (val === undefined || val === null || (typeof val === "number" && Number.isNaN(val))) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: " ",
            path: ["urunleri", index, "satisBirimUcreti"],
          })
        } else if (typeof val === "number" && val < 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: " ",
            path: ["urunleri", index, "satisBirimUcreti"],
          })
        }
      }
      if (tur === "GERI_ALISLI_SATIS") {
        const kira = urun.aylikKiraUcreti
        const satis = urun.satisBirimUcreti
        const geri = urun.geriAlisBedeli
        const isNum = (v: unknown) => typeof v === "number" && !Number.isNaN(v)
        if (kira === undefined || kira === null || !isNum(kira) || kira < 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: " ",
            path: ["urunleri", index, "aylikKiraUcreti"],
          })
        }
        if (satis === undefined || satis === null || !isNum(satis) || satis < 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: " ",
            path: ["urunleri", index, "satisBirimUcreti"],
          })
        }
        if (geri === undefined || geri === null || !isNum(geri) || geri < 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: " ",
            path: ["urunleri", index, "geriAlisBedeli"],
          })
        }
      }
    })
  })

/** Teklif güncelleme şeması (id ve siraNo değiştirilmez) */
export const teklifUpdateSchema = z
  .object({
    tur: teklifTurEnum.optional(),
    durum: teklifDurumEnum.optional(),
    tarihi: z.coerce.date().optional(),
    gecerlilikTarihi: z.coerce.date().optional(),
    teklifSuresi: optionalNumber,
    hasarliUrunBedeli: optionalNumber,
    teminatBedeli: optionalNumber,
    nakitYuzdesi: optionalNumber,
    cekVadeleri: optionalString,
    teklifNotu: optionalString,
    urunleri: z.array(teklifUrunItemSchema).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.tur === "KIRALAMA") {
      const val = data.teklifSuresi
      const invalid =
        val === undefined ||
        val === null ||
        (typeof val === "number" && (Number.isNaN(val) || val < 1))
      if (invalid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: " ",
          path: ["teklifSuresi"],
        })
      }
    }
  })

/** Liste filtre / sayfalama parametreleri */
export const teklifFilterSchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(10),
  search: z.string().optional(),
  firmaId: z.coerce.number().int().optional(),
  tur: teklifTurEnum.optional(),
  durum: teklifDurumEnum.optional(),
})

export type TeklifTur = z.infer<typeof teklifTurEnum>
export type TeklifDurum = z.infer<typeof teklifDurumEnum>
export type TeklifUrunItem = z.infer<typeof teklifUrunItemSchema>
export type TeklifCreateFormData = z.infer<typeof teklifCreateSchema>
export type TeklifUpdateFormData = z.infer<typeof teklifUpdateSchema>
export type TeklifFilterParams = z.infer<typeof teklifFilterSchema>
