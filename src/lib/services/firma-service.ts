/**
 * Firma API servisi.
 * BaseApiService'i miras alır; firmalar listesi, detay, oluşturma, güncelleme ve silme işlemleri.
 */

import { BaseApiService, type ApiResponse } from "./base-api-service";

export interface Musteri {
  id?: number;
  adSoyad: string;
  telefon?: string | null;
  email?: string | null;
  gorev?: string | null;
  firmaId?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Firma {
  id: number;
  unvan: string;
  vergiNumarasi: string | null;
  vergiDairesi: string;
  telefon: string | null;
  email: string | null;
  sehir: string;
  ilce: string;
  adres: string;
  postaKodu: string | null;
  musterileri: Musteri[];
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface GetFirmalarResult {
  data: Firma[];
  total: number;
  page: number;
  pageSize: number;
}

export interface GetFirmalarParams {
  page?: number;
  pageSize?: number;
  search?: string;
  tarihBaslangic?: string;
  tarihBitis?: string;
}

export class FirmaService extends BaseApiService {
  private readonly basePath = "/api/firmalar";


  async getFirmalar(
    params?: GetFirmalarParams
  ): Promise<ApiResponse<GetFirmalarResult>> {
    const searchParams = new URLSearchParams();
    if (params?.page != null) searchParams.set("page", String(params.page));
    if (params?.pageSize != null) searchParams.set("pageSize", String(params.pageSize));
    if (params?.search != null && params.search.trim() !== "")
      searchParams.set("search", params.search.trim());
    if (params?.tarihBaslangic != null)
      searchParams.set("tarihBaslangic", params.tarihBaslangic);
    if (params?.tarihBitis != null) searchParams.set("tarihBitis", params.tarihBitis);
    const path =
      searchParams.toString() ? `${this.basePath}?${searchParams.toString()}` : this.basePath;
    return this.get<GetFirmalarResult>(path);
  }

 
  async getFirmaById(id: string): Promise<ApiResponse<Firma>> {
    return this.get<Firma>(`${this.basePath}/${id}`);
  }

  
  async createFirma(data: {
    unvan: string;
    vergiNumarasi?: string | null;
    vergiDairesi: string;
    telefon?: string | null;
    email?: string | null;
    sehir: string;
    ilce: string;
    adres: string;
    postaKodu?: string | null;
  }): Promise<ApiResponse<Firma>> {
    return this.post<Firma>(this.basePath, data);
  }


  async updateFirma(
    id: string,
    data: {
      unvan: string;
      vergiNumarasi?: string | null;
      vergiDairesi: string;
      telefon?: string | null;
      email?: string | null;
      sehir: string;
      ilce: string;
      adres: string;
      postaKodu?: string | null;
    }
  ): Promise<ApiResponse<Firma>> {
    return this.put<Firma>(`${this.basePath}/${id}`, data);
  }

 
  async deleteFirma(
    id: string
  ): Promise<ApiResponse<{ message?: string }>> {
    return this.delete<{ message?: string }>(`${this.basePath}/${id}`);
  }
}

export const firmaService = new FirmaService();
