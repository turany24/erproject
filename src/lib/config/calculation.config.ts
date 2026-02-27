/**
 * Hesaplama konfigürasyonu (SSOT)
 *
 * Bu dosya; KDV oranı, ay gün sayısı ve para/locale ayarları için
 * tek kaynak olarak kullanılmalıdır.
 */

/**
 * Varsayılan KDV oranı
 * Örn: %20 -> 0.20
 */
export function getKdvOrani(): number {
  return 0.2
}

/**
 * Hesaplamalarda kullanılacak ay içi gün sayısı
 * Kira hesaplamalarında oranlama için kullanılır.
 */
export function getGunPerAy(): number {
  return 30
}

/**
 * Para birimi locale değeri
 */
export function getLocale(): string {
  return "tr-TR"
}

/**
 * Kullanılan para birimi kodu
 */
export function getCurrencyCode(): string {
  return "TRY"
}

/**
 * Para birimi sembolü
 * Örn: ₺
 */
export function getCurrencySymbol(): string {
  try {
    const formatter = new Intl.NumberFormat(getLocale(), {
      style: "currency",
      currency: getCurrencyCode(),
    })

    const parts = formatter.formatToParts(1)
    const currencyPart = parts.find((p) => p.type === "currency")
    return currencyPart?.value ?? "₺"
  } catch {
    return "₺"
  }
}

