/**
 * Teklif API servisi.
 * BaseApiService'i miras alır; teklifler listesi, detay, oluşturma, güncelleme ve silme işlemleri.
 */

import { BaseApiService, type ApiResponse } from "./base-api-service"
import type { TeklifFilterParams } from "@/lib/validation/schemas/teklif-schema"

export interface TeklifUrun {
  id: number
  teklifId: string
  urunId: number
  miktar: number
  aylikKiraUcreti: number | null
  satisBirimUcreti: number | null
  iscilikBirimUcreti: number | null
  geriAlisBedeli: number | null
  urun?: { id: number; ad: string }
  createdAt?: string
  updatedAt?: string
}

export interface Teklif {
  id: string
  firmaId: number
  siraNo: number
  tur: string
  durum: string
  tarihi: string
  gecerlilikTarihi: string
  teklifSuresi: number | null
  hasarliUrunBedeli: number | null
  teminatBedeli: number | null
  nakitYuzdesi: number | null
  cekVadeleri: string | null
  teklifNotu: string | null
  createdAt: string
  updatedAt: string
  deletedAt?: string | null // Soft delete; API sadece deletedAt: null olanları döner
  genelToplam?: number // Backend'de hesaplanan genel toplam (KDV dahil)
  firma?: { id: number; unvan: string }
  urunleri?: TeklifUrun[]
}

export interface GetTekliflerResult {
  data: Teklif[]
  total: number
  page: number
  pageSize: number
}

export class TeklifService extends BaseApiService {
  private readonly basePath = "/api/teklifler"

  async getTeklifler(
    params?: TeklifFilterParams
  ): Promise<ApiResponse<GetTekliflerResult>> {
    const searchParams = new URLSearchParams()
    if (params?.page != null) searchParams.set("page", String(params.page))
    if (params?.pageSize != null)
      searchParams.set("pageSize", String(params.pageSize))
    if (params?.search != null && params.search.trim() !== "")
      searchParams.set("search", params.search.trim())
    if (params?.firmaId != null)
      searchParams.set("firmaId", String(params.firmaId))
    if (params?.tur != null) searchParams.set("tur", params.tur)
    if (params?.durum != null) searchParams.set("durum", params.durum)
    const path =
      searchParams.toString() > ""
        ? `${this.basePath}?${searchParams.toString()}`
        : this.basePath
    return this.get<GetTekliflerResult>(path)
  }

  async getTeklifById(id: string): Promise<ApiResponse<Teklif>> {
    return this.get<Teklif>(`${this.basePath}/${encodeURIComponent(id)}`)
  }

  async createTeklif(data: {
    firmaId: number
    tur: string
    durum?: string
    tarihi: string
    gecerlilikTarihi: string
    teklifSuresi?: number | null
    hasarliUrunBedeli?: number | null
    teminatBedeli?: number | null
    nakitYuzdesi?: number | null
    cekVadeleri?: string | null
    teklifNotu?: string | null
    urunleri?: Array<{
      urunId: number
      miktar: number
      aylikKiraUcreti?: number | null
      satisBirimUcreti?: number | null
      iscilikBirimUcreti?: number | null
      geriAlisBedeli?: number | null
    }>
  }): Promise<ApiResponse<Teklif>> {
    return this.post<Teklif>(this.basePath, data)
  }

  async updateTeklif(
    id: string,
    data: {
      tur?: string
      durum?: string
      tarihi?: string
      gecerlilikTarihi?: string
      teklifSuresi?: number | null
      hasarliUrunBedeli?: number | null
      teminatBedeli?: number | null
      nakitYuzdesi?: number | null
      cekVadeleri?: string | null
      teklifNotu?: string | null
      urunleri?: Array<{
        urunId: number
        miktar: number
        aylikKiraUcreti?: number | null
        satisBirimUcreti?: number | null
        iscilikBirimUcreti?: number | null
        geriAlisBedeli?: number | null
      }>
    }
  ): Promise<ApiResponse<Teklif>> {
    return this.put<Teklif>(
      `${this.basePath}/${encodeURIComponent(id)}`,
      data
    )
  }

  async deleteTeklif(
    id: string
  ): Promise<ApiResponse<{ message?: string }>> {
    return this.delete<{ message?: string }>(
      `${this.basePath}/${encodeURIComponent(id)}`
    )
  }

  /**
   * Teklif PDF'ini blob olarak indirir. API katmanı SSOT.
   */
  async getPdfBlob(
    id: string
  ): Promise<
    | { blob: Blob; fileName: string }
    | { error: string }
  > {
    const path = `${this.basePath}/${encodeURIComponent(id)}/pdf`
    try {
      const res = await fetch(path, { credentials: "same-origin" })
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "PDF oluşturulamadı" }))
        return { error: (err as { error?: string }).error ?? res.statusText }
      }
      const blob = await res.blob()
      const contentDisposition = res.headers.get("Content-Disposition")
      const fileName =
        (contentDisposition?.match(/filename="(.+)"/)?.[1]) ?? `Teklif_${id}.pdf`
      return { blob, fileName }
    } catch (e) {
      const message = e instanceof Error ? e.message : "PDF indirilemedi"
      return { error: message }
    }
  }
}

export const teklifService = new TeklifService()
