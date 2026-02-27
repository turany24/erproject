/**
 * Vergi numarası tam girildiğinde (10 veya 11 hane) Mikrokom'dan firma bilgisi çeker.
 * Yalnızca "Yeni Firma Ekle" formunda otomatik doldurma için kullanılır.
 */

import { useState, useCallback } from "react"
import { mikrokomService } from "@/lib/services/mikrokom-service"
import type { MikrokomSuggestion } from "@/types/mikrokom.types"

const VERGI_NO_REGEX = /^\d{10}$|^\d{11}$/

export interface UseMikrokomByVergiNoResult {
  fetchByVergiNo: (vergiNumarasi: string) => Promise<MikrokomSuggestion | null>
  loading: boolean
  error: string | null
}

export function useMikrokomByVergiNo(): UseMikrokomByVergiNoResult {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchByVergiNo = useCallback(
    async (vergiNumarasi: string): Promise<MikrokomSuggestion | null> => {
      const trimmed = vergiNumarasi?.trim().replace(/\s/g, "") ?? ""
      if (!VERGI_NO_REGEX.test(trimmed)) {
        setError(null)
        return null
      }

      setError(null)
      setLoading(true)
      try {
        const res = await mikrokomService.getCustomerByVergiNo(trimmed)
        if (!res.success && res.error) {
          setError(res.error)
          return null
        }
        return res.data ?? null
      } finally {
        setLoading(false)
      }
    },
    []
  )

  return { fetchByVergiNo, loading, error }
}
