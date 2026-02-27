/**
 * PDF Template Types
 * Teklif PDF oluşturma için tip tanımları
 */

export interface TeklifTemplateData {
  // Teklif Genel Bilgileri
  teklifNo: string
  teklifTarihi: string
  gecerlilikTarihi: string
  teklifTuru: string
  teklifSuresi?: number
  teklifNotu?: string
  
  // Firma Bilgileri
  firmaUnvan: string
  firmaVergiNo?: string
  firmaAdres?: string
  firmaIletisim?: string
  firmaYetkililer?: string
  
  // Teklif Özel Alanları
  hasarliUrunBedeli?: string
  teminatBedeli?: string
  kiraUcreti?: string
  geriAlisTutari?: string
  
  // Ödeme Bilgileri
  nakitOdemeYuzdesi?: number
  cekVadeleri?: string
  
  // Ürün Listesi
  urunler: TeklifUrunTemplateData[]
  
  // Hesaplanmış Toplamlar
  toplamMiktar: number
  toplamTutar: string
  
  // Kiralama için ayrı toplamlar
  toplamKiraTutari?: string
  toplamIscilikTutari?: string
  genelToplam?: string
  
  // Template Kontrol Flags
  isKiralama?: boolean
  isSatis?: boolean
  isGeriAlisli?: boolean
  
  // Logo
  logoBase64?: string
}

export interface TeklifUrunTemplateData {
  urunAdi: string
  miktar: number
  birimUcreti?: string
  satisUcreti?: string
  iscilikUcreti?: string
  teklifSuresiGun?: number
  geriAlisTutari?: string
  toplam: string
}

export interface TeklifPDFOptions {
  format?: 'A4' | 'Letter' | 'Legal'
  landscape?: boolean
  margins?: {
    top?: string
    bottom?: string
    left?: string
    right?: string
  }
  timeout?: number
  priority?: number
}

export interface PDFGenerationResult {
  success: boolean
  data?: Buffer
  error?: string
  fileName?: string
  mimeType?: string
}

export type TeklifTuru = 'KIRALAMA' | 'SATIS' | 'GERI_ALISLI_SATIS'

export interface TeklifWithRelations {
  id: string
  tur: TeklifTuru
  durum: string
  tarihi: string | Date
  gecerlilikTarihi: string | Date
  teklifSuresi?: number | null
  teklifNotu?: string | null
  hasarliUrunBedeli?: number | null
  teminatBedeli?: number | null
  nakitYuzdesi?: number | null
  cekVadeleri?: string | null
  firma: {
    id: number
    unvan: string
    vergiNumarasi?: string | null
    telefon?: string | null
    email?: string | null
    sehir: string
    ilce: string
    adres: string
    postaKodu?: string | null
    musterileri?: Array<{
      adSoyad: string
      telefon?: string | null
      email?: string | null
      gorev?: string | null
    }>
  }
  urunleri: Array<{
    id: number
    miktar: number
    aylikKiraUcreti?: number | null
    satisBirimUcreti?: number | null
    iscilikBirimUcreti?: number | null
    geriAlisBedeli?: number | null
    urun: {
      id: number
      ad: string
      genislik: number | string
      yukseklik: number | string
      derinlik: number | string
    }
  }>
}
