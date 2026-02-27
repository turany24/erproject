import path from 'path'
import { TeklifTuru } from '@/types/pdf-template.types'

/**
 * Teklif türüne göre template dosyası seçer
 */
export function selectTemplate(teklifTuru: TeklifTuru): string {
  const templateMap = {
    'KIRALAMA': 'teklif-sablonu-kiralama.hbs',
    'SATIS': 'teklif-sablonu-satis.hbs', 
    'GERI_ALISLI_SATIS': 'teklif-sablonu-geri-alisli-satis.hbs'
  }
  
  return templateMap[teklifTuru] || 'teklif-sablonu-kiralama.hbs'
}

/**
 * Template dosyasının tam yolunu döndürür
 */
export function getTemplatePath(templateName: string): string {
  return path.join(process.cwd(), 'templates', templateName)
}

/**
 * Handlebars helper fonksiyonları
 */
export const handlebarsHelpers = {
  // Eşitlik kontrolü
  eq: (a: any, b: any) => a === b,
  
  // Değilse kontrolü
  ne: (a: any, b: any) => a !== b,
  
  // Büyük mü kontrolü
  gt: (a: number, b: number) => a > b,
  
  // Küçük mü kontrolü
  lt: (a: number, b: number) => a < b,
  
  // Ve operatörü
  and: (a: any, b: any) => a && b,
  
  // Veya operatörü
  or: (a: any, b: any) => a || b,
  
  // Değil operatörü
  not: (a: any) => !a,
  
  // Toplama
  add: (a: number, b: number) => a + b,
  
  // Çıkarma
  subtract: (a: number, b: number) => a - b,
  
  // Çarpma
  multiply: (a: number, b: number) => a * b,
  
  // Bölme
  divide: (a: number, b: number) => b !== 0 ? a / b : 0,
  
  // Index için +1
  inc: (index: number) => index + 1,
  
  // Para formatlaması
  currency: (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount || 0)
  },
  
  // Sayı formatlaması
  number: (value: number) => {
    return new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value || 0)
  },
  
  // Tarih formatlaması
  date: (dateStr: string) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric'
    }).format(date)
  },
  
  // JSON stringify (debug için)
  json: (obj: any) => JSON.stringify(obj, null, 2),
  
  // Büyük harf
  uppercase: (str: string) => (str || '').toString().toUpperCase(),
  
  // Küçük harf
  lowercase: (str: string) => (str || '').toString().toLowerCase(),
  
  // İlk harfi büyük
  capitalize: (str: string) => {
    const s = (str || '').toString()
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
  },
  
  // Truncate
  truncate: (str: string, length: number) => {
    const s = (str || '').toString()
    return s.length > length ? s.substring(0, length) + '...' : s
  },
  
  // Default value
  default: (value: any, defaultValue: any) => {
    return value || defaultValue
  },
  
  // Length
  length: (arr: any) => {
    if (Array.isArray(arr)) return arr.length
    if (typeof arr === 'string') return arr.length
    return 0
  },
  
  // Round
  round: (num: number, decimals: number = 2) => {
    return Number(Math.round(Number(num + 'e' + decimals)) + 'e-' + decimals)
  }
}

/**
 * Template validation
 */
export function validateTemplateData(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  // Teklif validation
  if (data.teklifNo) {
    if (!data.firmaUnvan) errors.push('Firma unvanı eksik')
    if (!data.teklifTarihi) errors.push('Teklif tarihi eksik')
    if (!data.gecerlilikTarihi) errors.push('Geçerlilik tarihi eksik')
    if (!data.teklifTuru) errors.push('Teklif türü eksik')
    
    // Ürün listesi kontrolü
    if (!Array.isArray(data.urunler) || data.urunler.length === 0) {
      errors.push('Ürün listesi eksik veya boş')
    }
  } else {
    errors.push('Geçersiz template verisi')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}
