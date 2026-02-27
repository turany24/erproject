/**
 * Mikrokom API servisi.
 * Vergi numarası ile müşteri araması (otomatik doldurma için).
 */

import { BaseApiService, type ApiResponse } from "./base-api-service"
import { API_ENDPOINTS } from "@/constants/api"
import type { MikrokomSuggestion, MikrokomSearchResponse } from "@/types/mikrokom.types"

const VERGI_NO_REGEX = /^\d{10}$|^\d{11}$/

export class MikrokomService extends BaseApiService {
  /**
   * Vergi numarası (10 veya 11 hane) ile Mikrokom'dan müşteri arar.
   * Tam eşleşen ilk kaydı döner; yoksa null.
   */
  async getCustomerByVergiNo(
    vergiNumarasi: string
  ): Promise<ApiResponse<MikrokomSuggestion | null>> {
    const trimmed = vergiNumarasi?.trim() ?? ""
    if (!VERGI_NO_REGEX.test(trimmed)) {
      return { data: null, success: true }
    }

    const res = await this.get<MikrokomSearchResponse>(
      API_ENDPOINTS.MIKROKOM.SEARCH(trimmed)
    )
    if (!res.success || !res.data) {
      return { data: null, success: false, error: res.error }
    }

    const first = res.data.customers?.[0] ?? null
    return { data: first, success: true }
  }
}

export const mikrokomService = new MikrokomService()
