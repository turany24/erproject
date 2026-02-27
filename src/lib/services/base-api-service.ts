/**
 * Tüm API servisleri için temel sınıf.
 * fetch ile /api/* endpoint'lerine istek atar.
 *
 * Bildirim: success: false dönen cevaplar için kullanıcıya toast göstermek
 * istiyorsanız, çağrıyı yapan yerde (örn. modal, sayfa) response kontrolü yapıp
 * notify (src/lib/notifications) ile notify.error() kullanın.
 * Bu katmanda otomatik notify eklenmez; servis UI'dan bağımsız kalır ve
 * her çağrı yerinin kendi bildirim stratejisini seçmesi sağlanır.
 */

export interface ApiResponse<T = unknown> {
  data?: T
  success?: boolean
  error?: string
}

export class BaseApiService {
  private baseUrl = ""

  protected async request<T>(
    path: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = path.startsWith("http") ? path : `${this.baseUrl}${path}`
    const config: RequestInit = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      credentials: "same-origin",
    }

    try {
      const res = await fetch(url, config)
      const text = await res.text()
      const data = text ? (JSON.parse(text) as T) : undefined

      if (!res.ok) {
        return {
          data: undefined,
          success: false,
          error: (data as { error?: string })?.error ?? res.statusText,
        }
      }

      return { data, success: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : "İstek başarısız"
      return { data: undefined, success: false, error: message }
    }
  }

  protected async get<T>(path: string): Promise<ApiResponse<T>> {
    return this.request<T>(path, { method: "GET" })
  }

  protected async post<T>(
    path: string,
    body: unknown,
    _options?: { schema?: unknown }
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
    })
  }

  protected async put<T>(
    path: string,
    body: unknown,
    _options?: { schema?: unknown }
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      method: "PUT",
      body: JSON.stringify(body),
    })
  }

  protected async delete<T>(path: string): Promise<ApiResponse<T>> {
    return this.request<T>(path, { method: "DELETE" })
  }
}
