/**
 * Musteri API servisi.
 * Bağımsız müşteri CRUD işlemleri için kullanılır.
 */
import { BaseApiService, type ApiResponse } from "./base-api-service";

export interface Musteri {
  id: number;
  adSoyad: string;
  telefon?: string | null;
  email?: string | null;
  gorev?: string | null;
  firmaId: number;
  createdAt: string;
  updatedAt: string;
}

export class MusteriService extends BaseApiService {
  private readonly basePath = "/api/musteriler";

  /** Yeni müşteri oluştur */
  async createMusteri(data: Partial<Musteri>): Promise<ApiResponse<Musteri>> {
    return this.post<Musteri>(this.basePath, data);
  }

  /** Müşteri bilgilerini güncelle */
  async updateMusteri(id: number, data: Partial<Musteri>): Promise<ApiResponse<Musteri>> {
    return this.put<Musteri>(`${this.basePath}/${id}`, data);
  }

  /** Müşteriyi sil (Atomik silme) */
  async deleteMusteri(id: number): Promise<ApiResponse<{ message: string }>> {
    return this.delete<{ message: string }>(`${this.basePath}/${id}`);
  }
}

export const musteriService = new MusteriService();