/**
 * Sözleşme API servisi.
 * BaseApiService'i miras alır; sözleşmeler listesi, detay, oluşturma, güncelleme ve silme işlemleri.
 */

import { BaseApiService, type ApiResponse } from "./base-api-service"
import type { SozlesmeFilterParams } from "@/lib/validation/schemas/sozlesme-schema"

export interface SozlesmeUrun {
  id: number
  sozlesmeId: string
  urunId: number
  miktar: number
  iscilikUygula: boolean
  urun?: { id: number; ad: string }
  createdAt?: string
  updatedAt?: string
}

export interface OdemePlaniItem {
  id: number
  sozlesmeId: string
  odemeTuru: "NAKIT" | "CEK"
  tutar: number
  vadeTarihi: string | null
  createdAt?: string
  updatedAt?: string
}

export interface Sozlesme {
  id: string
  firmaId: number
  siraNo: number
  tur: string
  durum: string
  tarihi: string
  baslagicTarihi: string | null
  bitisTarihi: string | null
  projeAdresi: string
  sozlesmeSuresi: number | null
  kiraUzamaYuzdesi: number | null
  aylikKiraUcreti: number | null
  hasarliUrunBedeli: number | null
  teminatBedeli: number | null
  iscilikBirimUcreti: number | null
  geriAlisBedeli: number | null
  satisBirimUcreti: number | null
  nakitYuzdesi: number | null
  cekVadeleri: string | null
  createdAt: string
  updatedAt: string
  firma?: { id: number; unvan: string }
  urunleri?: SozlesmeUrun[]
  odemePlani?: OdemePlaniItem[]
}

export interface GetSozlesmelerResult {
  data: Sozlesme[]
  total: number
  page: number
  pageSize: number
}

export class SozlesmeService extends BaseApiService {
  private readonly basePath = "/api/sozlesmeler"

  async getSozlesmeler(
    params?: SozlesmeFilterParams
  ): Promise<ApiResponse<GetSozlesmelerResult>> {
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
    return this.get<GetSozlesmelerResult>(path)
  }

  async getSozlesmeById(id: string): Promise<ApiResponse<Sozlesme>> {
    return this.get<Sozlesme>(
      `${this.basePath}/${encodeURIComponent(id)}`
    )
  }

  async createSozlesme(data: {
    firmaId: number
    tur: string
    durum?: string
    tarihi: string
    baslagicTarihi?: string | null
    bitisTarihi?: string | null
    projeAdresi: string
    sozlesmeSuresi?: number | null
    kiraUzamaYuzdesi?: number | null
    aylikKiraUcreti?: number | null
    hasarliUrunBedeli?: number | null
    teminatBedeli?: number | null
    iscilikBirimUcreti?: number | null
    geriAlisBedeli?: number | null
    satisBirimUcreti?: number | null
    nakitYuzdesi?: number | null
    cekVadeleri?: string | null
    urunleri?: Array<{
      urunId: number
      miktar: number
      iscilikUygula?: boolean
    }>
    odemePlani?: Array<{
      odemeTuru: "NAKIT" | "CEK"
      tutar: number
      vadeTarihi?: string | null
    }>
  }): Promise<ApiResponse<Sozlesme>> {
    return this.post<Sozlesme>(this.basePath, data)
  }

  async updateSozlesme(
    id: string,
    data: {
      tur?: string
      durum?: string
      tarihi?: string
      baslagicTarihi?: string | null
      bitisTarihi?: string | null
      projeAdresi?: string
      sozlesmeSuresi?: number | null
      kiraUzamaYuzdesi?: number | null
      aylikKiraUcreti?: number | null
      hasarliUrunBedeli?: number | null
      teminatBedeli?: number | null
      iscilikBirimUcreti?: number | null
      geriAlisBedeli?: number | null
      satisBirimUcreti?: number | null
      nakitYuzdesi?: number | null
      cekVadeleri?: string | null
      urunleri?: Array<{
        urunId: number
        miktar: number
        iscilikUygula?: boolean
      }>
      odemePlani?: Array<{
        odemeTuru: "NAKIT" | "CEK"
        tutar: number
        vadeTarihi?: string | null
      }>
    }
  ): Promise<ApiResponse<Sozlesme>> {
    return this.put<Sozlesme>(
      `${this.basePath}/${encodeURIComponent(id)}`,
      data
    )
  }

  async deleteSozlesme(
    id: string
  ): Promise<ApiResponse<{ message?: string }>> {
    return this.delete<{ message?: string }>(
      `${this.basePath}/${encodeURIComponent(id)}`
    )
  }
}

export const sozlesmeService = new SozlesmeService()
