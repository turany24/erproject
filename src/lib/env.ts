/**
 * SSOT: Uygulama ortam değişkenleri.
 * Mikrokom entegrasyonu için opsiyonel credential'lar.
 */

import { z } from "zod"

const mikrokomEnvSchema = z.object({
  MIKROKOM_USERNAME: z.string().min(1).optional(),
  MIKROKOM_PASSWORD: z.string().min(1).optional(),
})

function getMikrokomEnv() {
  const parsed = mikrokomEnvSchema.safeParse({
    MIKROKOM_USERNAME: process.env.MIKROKOM_USERNAME,
    MIKROKOM_PASSWORD: process.env.MIKROKOM_PASSWORD,
  })
  if (!parsed.success) return { username: undefined, password: undefined }
  return {
    username: parsed.data.MIKROKOM_USERNAME,
    password: parsed.data.MIKROKOM_PASSWORD,
  }
}

export const mikrokomEnv = getMikrokomEnv()
