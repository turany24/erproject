import { z } from "zod"

const dimensionSchema = z
  .string()
  .trim()
  .min(1, "Bu alan zorunludur")
  .transform((val) => val.replace(",", ".").toUpperCase())
  .refine(
    (val) => /^[0-9]+(\.[0-9]+)?$|^Y$/.test(val),
    {
      message: 'Geçerli bir ölçü değeri giriniz (ör. "120", "87.5" veya "Y")',
    }
  )

export const urunSchema = z.object({
  genislik: dimensionSchema,
  yukseklik: dimensionSchema,
  derinlik: dimensionSchema,
})

export type UrunFormData = z.infer<typeof urunSchema>

export const urunCreateSchema = urunSchema
export const urunUpdateSchema = urunSchema

export type UrunCreateFormData = z.infer<typeof urunCreateSchema>
export type UrunUpdateFormData = z.infer<typeof urunUpdateSchema>

