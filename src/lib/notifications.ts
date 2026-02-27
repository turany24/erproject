/**
 * Merkezi bildirim (toast) sistemi.
 * Sonner kullanır; tüm bildirimler bu utility üzerinden yönetilir (Single Source of Truth).
 */

import { toast } from "sonner"

/** Başarı / hata toast'ları için opsiyonel açıklama */
export type NotificationDescription = string | undefined

/** promise toast için mesaj seti */
export interface PromiseMessages {
  loading: string
  success: string
  error: string
}

const toastOptions = {
  success: {
    classNames: {
      toast: "border-green-500/60 border",
    },
  },
  error: {
    classNames: {
      toast: "border-destructive/60 border",
    },
  },
} as const

/**
 * Uygulama genelinde kullanılacak merkezi notify nesnesi.
 * - success: Yeşil kenarlıklı başarı bildirimi
 * - error: Kırmızı kenarlıklı hata bildirimi
 * - promise: Yükleme / başarı / hata durumlarını tek seferde yönetir
 */
export const notify = {
  success(title: string, description?: NotificationDescription) {
    toast.success(title, {
      description,
      ...toastOptions.success,
    })
  },

  error(title: string, description?: NotificationDescription) {
    toast.error(title, {
      description,
      ...toastOptions.error,
    })
  },

  /**
   * Bir Promise'i takip eder; pending/success/error için otomatik toast gösterir.
   * @param promise - Çalıştırılacak promise (veya promise dönen fonksiyon)
   * @param messages - loading, success, error mesajları
   * @returns Aynı promise (chain için)
   */
  promise<T>(
    promise: Promise<T> | (() => Promise<T>),
    messages: PromiseMessages
  ): Promise<T> {
    const promiseToUse = typeof promise === "function" ? promise() : promise
    return toast.promise(promiseToUse, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
    })
  },
} as const
