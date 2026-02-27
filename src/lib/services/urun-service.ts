/**
 * Urun API servisi.
 * BaseApiService'i miras alır; ürün listesi, detay, oluşturma, güncelleme ve silme işlemleri.
 */

import { BaseApiService, type ApiResponse } from "./base-api-service";

export interface Urun {
  id: number;
  genislik: string;
  yukseklik: string;
  derinlik: string;
  ad: string;
}

export interface GetUrunlerResult {
  data: Urun[];
  total: number;
  page: number;
  pageSize: number;
}

export interface GetUrunlerParams {
  page?: number;
  pageSize?: number;
  search?: string;
}

export class UrunService extends BaseApiService {
  private readonly basePath = "/api/urunler";

  async getUrunler(
    params?: GetUrunlerParams
  ): Promise<ApiResponse<GetUrunlerResult>> {
    const searchParams = new URLSearchParams();
    if (params?.page != null) searchParams.set("page", String(params.page));
    if (params?.pageSize != null) searchParams.set("pageSize", String(params.pageSize));
    if (params?.search != null && params.search.trim() !== "")
      searchParams.set("search", params.search.trim());

    const path =
      searchParams.toString() ? `${this.basePath}?${searchParams.toString()}` : this.basePath;
    return this.get<GetUrunlerResult>(path);
  }

  async getUrunById(id: string): Promise<ApiResponse<Urun>> {
    return this.get<Urun>(`${this.basePath}/${id}`);
  }

  async createUrun(data: {
    genislik: string;
    yukseklik: string;
    derinlik: string;
  }): Promise<ApiResponse<Urun>> {
    return this.post<Urun>(this.basePath, data);
  }

  async updateUrun(
    id: string,
    data: {
      genislik: string;
      yukseklik: string;
      derinlik: string;
    }
  ): Promise<ApiResponse<Urun>> {
    return this.put<Urun>(`${this.basePath}/${id}`, data);
  }

  async deleteUrun(
    id: string
  ): Promise<ApiResponse<{ message?: string }>> {
    return this.delete<{ message?: string }>(`${this.basePath}/${id}`);
  }
}

export const urunService = new UrunService();

