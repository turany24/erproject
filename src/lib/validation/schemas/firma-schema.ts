/**
 * Firma Validation Schema
 * Zod ile firma form validasyonu.
 * Prisma Firma ve Musteri modellerine uyumludur.
 */

import { z } from "zod"

const stringOrNumberToString = z.preprocess(
  (val) => (val === null || val === undefined ? "" : String(val)),
  z.string()
)

const optionalEmail = z
  .string()
  .email("Geçerli bir e-posta adresi giriniz")
  .optional()
  .or(z.literal(""))

const optionalVergiNo = z
  .string()
  .optional()
  .refine(
    (val) => !val || val.trim() === "" || /^\d{10}$|^\d{11}$/.test(val.trim()),
    { message: "Vergi numarası 10 veya 11 haneli olmalıdır" }
  )

/** Müşteri form şeması (nested create/update) */
export const musteriSchema = z.object({
  id: z.preprocess(
    (val) => (val === null || val === undefined ? undefined : Number(val)),
    z.number().optional()
  ),
  adSoyad: z.string().min(1, "Ad soyad gereklidir").optional().or(z.literal("")),
  telefon: stringOrNumberToString.optional(),
  email: optionalEmail,
  gorev: z.string().optional(),
})

/** Tek müşteri ekleme formu (firma detay sayfası) */
export const musteriCreateFormSchema = z.object({
  adSoyad: z.string().min(1, "Ad soyad gereklidir"),
  telefon: stringOrNumberToString.optional(),
  email: optionalEmail,
  gorev: z.string().optional(),
})

/** Tek müşteri düzenleme formu */
export const musteriUpdateFormSchema = z.object({
  adSoyad: z.string().min(1, "Ad soyad gereklidir"),
  telefon: stringOrNumberToString.optional(),
  email: optionalEmail,
  gorev: z.string().optional(),
})

export type MusteriCreateFormData = z.infer<typeof musteriCreateFormSchema>
export type MusteriUpdateFormData = z.infer<typeof musteriUpdateFormSchema>

/** Firma form şeması – Yalnızca ünvan zorunlu */
export const firmaSchema = z.object({
  unvan: z.string().min(1, "Firma ünvanı gereklidir"),
  vergiNumarasi: optionalVergiNo,
  vergiDairesi: stringOrNumberToString.optional(),
  telefon: stringOrNumberToString.optional(),
  email: optionalEmail,
  sehir: stringOrNumberToString.optional(),
  ilce: stringOrNumberToString.optional(),
  adres: stringOrNumberToString.optional(),
  postaKodu: stringOrNumberToString.optional(),
  musterileri: z.array(musteriSchema).optional().default([]),
})

export type FirmaFormData = z.infer<typeof firmaSchema>
export type MusteriFormData = z.infer<typeof musteriSchema>

export const firmaCreateSchema = firmaSchema
export const firmaUpdateSchema = firmaSchema

export type FirmaCreateFormData = z.infer<typeof firmaCreateSchema>
export type FirmaUpdateFormData = z.infer<typeof firmaUpdateSchema>
