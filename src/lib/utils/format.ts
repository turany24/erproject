/**
 * Format Utility Fonksiyonları
 * PDF ve UI için formatlama işlemleri
 */

/**
 * Para birimi formatlaması (Türk Lirası)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

/**
 * Para birimi formatlaması (sadece sayı)
 */
export function formatCurrencyNumber(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

/**
 * Tarih formatlaması (Türkçe)
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(dateObj)
}

/**
 * Teklif türü display adı
 */
export function getTeklifTuruDisplay(tur: string): string {
  const displayNames = {
    'KIRALAMA': 'Kiralama',
    'SATIS': 'Satış', 
    'GERI_ALISLI_SATIS': 'Geri Alışlı Satış'
  }
  return displayNames[tur as keyof typeof displayNames] || tur
}

/**
 * Firma yetkilileri string formatında birleştirir
 */
export function formatYetkilileri(yetkilileri: Array<{
  adSoyad: string
  telefon?: string
  email?: string
  gorev?: string
}>): string {
  if (!yetkilileri || yetkilileri.length === 0) {
    return ''
  }
  
  return yetkilileri
    .map(y => {
      let result = y.adSoyad
      if (y.gorev) {
        result += ` (${y.gorev})`
      }
      if (y.telefon) {
        result += ` - ${y.telefon}`
      }
      return result
    })
    .join(', ')
}

/**
 * Firma adresi tam formatında
 */
export function formatFirmaAdres(firma: {
  sehir: string
  ilce: string
  adres: string
  postaKodu?: string | null
}): string {
  let adres = `${firma.adres}, ${firma.ilce}/${firma.sehir}`
  if (firma.postaKodu) {
    adres += ` ${firma.postaKodu}`
  }
  return adres
}

/**
 * Firma iletişim bilgileri
 */
export function formatFirmaIletisim(firma: {
  telefon?: string | null
  email?: string | null
}): string {
  const iletisim: string[] = []
  if (firma.telefon) {
    iletisim.push(`Tel: ${firma.telefon}`)
  }
  if (firma.email) {
    iletisim.push(`E-posta: ${firma.email}`)
  }
  return iletisim.join(' | ')
}

/**
 * Sayıları güvenli şekilde parse eder
 */
export function safeParseFloat(value: any, defaultValue: number = 0): number {
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    const parsed = parseFloat(value)
    return isNaN(parsed) ? defaultValue : parsed
  }
  return defaultValue
}

/**
 * Template için safe string değer döndürür
 */
export function safeString(value: any): string {
  if (value === null || value === undefined) return ''
  return String(value)
}

/**
 * Türkiye telefon girişi formatı: 0 XXX XXX XX XX
 * Sadece rakam kabul eder, 0 ile başlar, en fazla 11 hane. Boş giriş boş döner.
 */
export function formatPhoneInput(value: string): string {
  const digits = (value ?? '').replace(/\D/g, '')
  if (digits.length === 0) return ''
  const withLeadingZero = digits.startsWith('0') ? digits : `0${digits}`
  const limited = withLeadingZero.slice(0, 11)
  if (limited.length <= 1) return limited
  const parts: string[] = [limited.slice(0, 1)]
  if (limited.length > 1) parts.push(limited.slice(1, 4))
  if (limited.length > 4) parts.push(limited.slice(4, 7))
  if (limited.length > 7) parts.push(limited.slice(7, 9))
  if (limited.length > 9) parts.push(limited.slice(9, 11))
  return parts.filter(Boolean).join(' ')
}
