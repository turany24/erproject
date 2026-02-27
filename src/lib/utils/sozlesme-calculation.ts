/**
 * SSOT: Sözleşme / Sevkiyat hesaplama yardımcıları
 * Bu dosya teklif hesaplama modülündeki yaklaşıma benzer şekilde,
 * Sevkiyat ve SevkiyatUrun verilerinden özet değerler üretir.
 */

export interface SevkiyatUrunData {
  id?: number
  urunId: number
  miktar: number
  iscilikUygula?: boolean
}

export interface SevkiyatData {
  id: string
  tur: string
  urunleri: SevkiyatUrunData[]
}

export interface SevkiyatHesaplamaData {
  toplamMiktar: number
  urunAdedi: number
  tutar: number // şimdilik 0; ileride ürün fiyatları eklendiğinde hesaplanacak
}

function safeNumber(v: number | null | undefined) {
  if (v === null || v === undefined) return 0
  return typeof v === "number" ? v : 0
}

export function adaptPrismaSevkiyatForCalculation(prismaSevkiyat: any): SevkiyatData {
  return {
    id: prismaSevkiyat.id,
    tur: prismaSevkiyat.tur,
    urunleri: (prismaSevkiyat.urunleri || []).map((u: any) => ({
      id: u.id,
      urunId: u.urunId,
      miktar: Number(u.miktar || 0),
      iscilikUygula: !!u.iscilikUygula,
    })),
  }
}

export function calculateSevkiyatTotals(sevkiyat: SevkiyatData): SevkiyatHesaplamaData {
  const toplamMiktar = sevkiyat.urunleri.reduce((s, u) => s + safeNumber(u.miktar), 0)
  const urunAdedi = sevkiyat.urunleri.length
  const tutar = 0
  return { toplamMiktar, urunAdedi, tutar }
}

/**
 * ============================================================================
 * MERKEZI SÖZLEŞME HESAPLAMA MODÜLÜ
 * ============================================================================
 * 
 * Bu modül tüm sözleşme hesaplamaları için tek kaynak (single source of truth) olarak
 * kullanılmalıdır. Tüm hesaplamalar bu modülden yapılmalı, başka yerde tekrar edilmemelidir.
 * 
 * AMAÇ:
 * - Kod tekrarını önlemek (DRY prensibi)
 * - Hesaplama mantığını tek noktadan yönetmek
 * - Tutarlılık ve bakım kolaylığı sağlamak
 * - Type-safe hesaplamalar yapmak
 * 
 * KULLANIM YERLERİ:
 * - API route'ları (GET /api/sozlesmeler, GET /api/sozlesmeler/[id])
 * - Raporlar (firma-sirali-sozlesme, urun-ihtiyac-listesi)
 * - Dashboard istatistikleri
 * - PDF oluşturma (sozlesme.ts)
 * - Ekstre oluşturma (transformer.ts)
 * - Frontend görünümleri
 * 
 * @module calculation
 */

import { getKdvOrani, getGunPerAy, getCurrencyCode, getLocale, getCurrencySymbol } from '@/lib/config/calculation.config'

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Sözleşme türleri
 */
export type SozlesmeTuru = 'KIRALAMA' | 'SATIS' | 'GERI_ALISLI_SATIS'

/**
 * Sözleşme durumları
 */
export type SozlesmeDurumu = 'TASLAK' | 'AKTIF' | 'BITMIS'

/**
 * Sevkiyat türleri
 */
export type SevkiyatTuru = 'SEVK' | 'IADE'

/**
 * Sevkiyat durumları
 */
export type SevkiyatDurumu = 'TASLAK' | 'ONAY_BEKLIYOR' | 'REDDEDILDI' | 'ONAYLANDI' | 'IRSALIYE_OLUSTURULDU' | 'SEVK_TAMAMLANDI' | 'IPTAL'

/**
 * İade durumları
 */
export type IadeDurumu = 'SIFIR' | 'HASARLI'

/**
 * Sözleşme ürünü interface
 */
export interface SozlesmeUrun {
  id?: string | number
  miktar: number
  iscilikUygula?: boolean
}

/**
 * Sevkiyat ürünü interface
 */
export interface SevkiyatUrun {
  id?: string | number
  miktar: number
  durum?: IadeDurumu
  iscilikUygula?: boolean
}

/**
 * Sevkiyat interface
 */
export interface Sevkiyat {
  id: string
  tur: SevkiyatTuru
  tarihi: string | Date
  urunleri: SevkiyatUrun[]
}

/**
 * Uzatma interface
 */
export interface Uzatma {
  id?: string | number
  baslagicTarihi: string | Date
  bitisTarihi: string | Date
  miktar: number
  zamliAylikKiraUcreti: number
}

/**
 * Sözleşme verisi interface (Prisma'dan gelen veri ile uyumlu)
 */
export interface SozlesmeWithRelations {
  id: string
  tur: SozlesmeTuru
  durum: SozlesmeDurumu
  kiraSuresi?: number | null
  aylikKiraUcreti?: number | null
  iscilikUcreti?: number | null
  hasarliUrunBedeli?: number | null
  teminatBedeli?: number | null
  geriAlisBedeli?: number | null
  satisBedeli?: number | null
  bitisTarihi?: string | Date | null
  urunleri: SozlesmeUrun[]
  sevkiyatlari: Sevkiyat[]
  uzatmalari: Uzatma[]
}

/**
 * Detaylı hesap durumu verileri
 */
export interface HesapDurumuData {
  // Ana hesaplamalar
  sozlesmeBedeli: number
  cariKiraBedeli: number
  uzatmaKiraBedeli: number
  hasarliBedeli: number
  eksikBedeli: number
  genelToplam: number
  kalanBorc: number
  
  // Ara hesaplamalar (detaylı kullanım için)
  araHesaplamalar: {
    // Sözleşme ürün tutarları
    toplamSozlesmeUrunTutar: number
    toplamIscilikTutar: number
    sozlesmeUrunKDV: number
    
    // Sevkiyat hesaplamaları
    totalSevkTutar: number
    totalSevkiyatIscilik: number
    sevkiyatKDV: number
    
    // Uzatma hesaplamaları
    totalUzatmaTutar: number
    uzatmaKDV: number
    
    // İade hesaplamaları
    totalIadeTutar: number
    iadeKDV: number
    
    // Eksik ürün hesaplamaları
    eksikMiktar: number
    eksikTutar: number
    eksikKDV: number
    
    // Toplam miktarlar
    toplamSevkEdilen: number
    toplamIadeEdilen: number
  }
}

/**
 * Hesap durumu hesaplama seçenekleri
 */
export interface HesapDurumuOptions {
  /** Toplam ödeme tutarı */
  toplamOdeme?: number
  /** Toplam iskonto tutarı */
  toplamIskonto?: number
  /** KDV oranı (varsayılan: config'den alınır) */
  kdvOrani?: number
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Tarihi normalize et (Date veya string'den Date'e)
 * Null check ile güvenli dönüşüm
 */
function normalizeDate(date: string | Date | null | undefined): Date | null {
  if (!date) return null
  try {
    const normalized = date instanceof Date ? date : new Date(date)
    // Geçersiz tarih kontrolü
    if (isNaN(normalized.getTime())) {
      return null
    }
    return normalized
  } catch {
    return null
  }
}

/**
 * Güvenli bölme işlemi (division by zero kontrolü)
 * @param numerator - Pay
 * @param denominator - Payda
 * @param defaultValue - Payda 0 ise döndürülecek varsayılan değer
 * @returns Bölme sonucu veya varsayılan değer
 */
function safeDivide(numerator: number, denominator: number, defaultValue: number = 0): number {
  if (denominator === 0 || isNaN(denominator) || !isFinite(denominator)) {
    return defaultValue
  }
  if (isNaN(numerator) || !isFinite(numerator)) {
    return defaultValue
  }
  return numerator / denominator
}

/**
 * Güvenli çarpma işlemi (null/undefined kontrolü)
 * @param values - Çarpılacak değerler
 * @returns Çarpım sonucu
 */
function safeMultiply(...values: (number | null | undefined)[]): number {
  return values.reduce((acc: number, val) => {
    const num = val ?? 0
    if (isNaN(num) || !isFinite(num)) {
      return 0
    }
    if (isNaN(acc) || !isFinite(acc)) {
      return 0
    }
    return acc * num
  }, 1)
}

/**
 * Prisma'dan gelen sözleşme verisini calculation fonksiyonuna uyumlu hale getirir
 * Prisma nested urun objesi döndürür, bu fonksiyon onu düzleştirir
 */
export function adaptPrismaSozlesmeForCalculation(prismaSozlesme: any): SozlesmeWithRelations {
  return {
    id: prismaSozlesme.id,
    tur: prismaSozlesme.tur,
    durum: prismaSozlesme.durum,
    kiraSuresi: prismaSozlesme.kiraSuresi,
    aylikKiraUcreti: prismaSozlesme.aylikKiraUcreti,
    iscilikUcreti: prismaSozlesme.iscilikUcreti,
    hasarliUrunBedeli: prismaSozlesme.hasarliUrunBedeli,
    teminatBedeli: prismaSozlesme.teminatBedeli,
    geriAlisBedeli: prismaSozlesme.geriAlisBedeli,
    satisBedeli: prismaSozlesme.satisBedeli,
    bitisTarihi: prismaSozlesme.bitisTarihi,
    urunleri: (prismaSozlesme.urunleri || []).map((su: any) => ({
      id: su.id,
      miktar: su.miktar,
      iscilikUygula: su.iscilikUygula || false
    })),
    sevkiyatlari: (prismaSozlesme.sevkiyatlari || []).map((s: any) => ({
      id: s.id,
      tur: s.tur,
      tarihi: s.tarihi,
      urunleri: (s.urunleri || []).map((su: any) => ({
        id: su.id,
        miktar: su.miktar,
        durum: su.durum,
        iscilikUygula: su.iscilikUygula || false
      }))
    })),
    uzatmalari: (prismaSozlesme.uzatmalari || []).map((u: any) => ({
      id: u.id,
      baslagicTarihi: u.baslagicTarihi,
      bitisTarihi: u.bitisTarihi,
      miktar: u.miktar,
      zamliAylikKiraUcreti: u.zamliAylikKiraUcreti
    }))
  }
}

// ============================================================================
// CORE CALCULATION FUNCTIONS
// ============================================================================

/**
 * Sözleşme ürün tutarını hesaplar
 * Null check ve division by zero kontrolleri ile güvenli hesaplama
 */
export function calculateSozlesmeUrunTutar(
  urun: SozlesmeUrun,
  sozlesme: Pick<SozlesmeWithRelations, 'tur' | 'kiraSuresi' | 'aylikKiraUcreti' | 'satisBedeli'>
): number {
  // Null/undefined kontrolü
  if (!urun || !sozlesme || !urun.miktar || urun.miktar <= 0) {
    return 0
  }

  const miktar = urun.miktar
  const gunPerAy = getGunPerAy()

  if (sozlesme.tur === 'KIRALAMA' || sozlesme.tur === 'GERI_ALISLI_SATIS') {
    const kiraSuresi = sozlesme.kiraSuresi ?? 0
    const aylikKiraUcreti = sozlesme.aylikKiraUcreti ?? 0
    
    if (kiraSuresi <= 0 || aylikKiraUcreti <= 0) {
      return 0
    }

    // Güvenli bölme: kiraSuresi / gunPerAy
    const gunOrani = safeDivide(kiraSuresi, gunPerAy, 0)
    return safeMultiply(miktar, aylikKiraUcreti, gunOrani)
  } else if (sozlesme.tur === 'SATIS') {
    const satisBedeli = sozlesme.satisBedeli ?? 0
    if (satisBedeli <= 0) {
      return 0
    }
    return safeMultiply(miktar, satisBedeli)
  }
  
  return 0
}

/**
 * Sevkiyat tutarını hesaplar
 * Null check ve division by zero kontrolleri ile güvenli hesaplama
 */
export function calculateSevkiyatTutar(
  sevkiyat: Sevkiyat,
  sozlesme: Pick<SozlesmeWithRelations, 'tur' | 'bitisTarihi' | 'aylikKiraUcreti' | 'satisBedeli'>
): number {
  // Null/undefined kontrolü
  if (!sevkiyat || !sozlesme || !sevkiyat.urunleri || sevkiyat.urunleri.length === 0) {
    return 0
  }

  const sevkTarihi = normalizeDate(sevkiyat.tarihi)
  if (!sevkTarihi) return 0
  
  const bitisTarihi = normalizeDate(sozlesme.bitisTarihi) || new Date()
  const gunFarki = Math.ceil((bitisTarihi.getTime() - sevkTarihi.getTime()) / (1000 * 60 * 60 * 24))
  
  // Negatif gün farkı kontrolü
  if (gunFarki < 0) {
    return 0
  }

  const gunPerAy = getGunPerAy()
  let tutar = 0
  
  sevkiyat.urunleri.forEach((urun) => {
    if (!urun || !urun.miktar || urun.miktar <= 0) {
      return
    }

    if (sozlesme.tur === 'KIRALAMA' || sozlesme.tur === 'GERI_ALISLI_SATIS') {
      const aylikKiraUcreti = sozlesme.aylikKiraUcreti ?? 0
      if (aylikKiraUcreti <= 0) {
        return
      }
      // Güvenli bölme: gunFarki / gunPerAy
      const gunOrani = safeDivide(gunFarki, gunPerAy, 0)
      tutar += safeMultiply(urun.miktar, aylikKiraUcreti, gunOrani)
    } else if (sozlesme.tur === 'SATIS') {
      const satisBedeli = sozlesme.satisBedeli ?? 0
      if (satisBedeli <= 0) {
        return
      }
      tutar += safeMultiply(urun.miktar, satisBedeli)
    }
  })
  
  return tutar
}

/**
 * Sevkiyat işçilik tutarını hesaplar
 * Null check kontrolleri ile güvenli hesaplama
 */
export function calculateSevkiyatIscilik(
  sevkiyat: Sevkiyat,
  sozlesme: Pick<SozlesmeWithRelations, 'tur' | 'iscilikUcreti'>
): number {
  // Null/undefined kontrolü
  if (!sevkiyat || !sozlesme || sozlesme.tur !== 'KIRALAMA') {
    return 0
  }

  if (!sevkiyat.urunleri || sevkiyat.urunleri.length === 0) {
    return 0
  }

  const iscilikUcreti = sozlesme.iscilikUcreti ?? 0
  if (iscilikUcreti <= 0) {
    return 0
  }
  
  return sevkiyat.urunleri.reduce((total, urun) => {
    if (!urun || !urun.miktar || urun.miktar <= 0 || !urun.iscilikUygula) {
      return total
    }
    return total + safeMultiply(urun.miktar, iscilikUcreti)
  }, 0)
}

/**
 * Uzatma tutarını hesaplar
 * Null check ve division by zero kontrolleri ile güvenli hesaplama
 */
export function calculateUzatmaTutar(uzatma: Uzatma): number {
  // Null/undefined kontrolü
  if (!uzatma || !uzatma.miktar || uzatma.miktar <= 0) {
    return 0
  }

  const baslangic = normalizeDate(uzatma.baslagicTarihi)
  const bitis = normalizeDate(uzatma.bitisTarihi)
  
  if (!baslangic || !bitis) {
    return 0
  }
  
  const gunFarki = Math.ceil((bitis.getTime() - baslangic.getTime()) / (1000 * 60 * 60 * 24))
  
  // Negatif gün farkı kontrolü
  if (gunFarki < 0) {
    return 0
  }

  const zamliAylikKiraUcreti = uzatma.zamliAylikKiraUcreti ?? 0
  if (zamliAylikKiraUcreti <= 0) {
    return 0
  }

  const gunPerAy = getGunPerAy()
  // Güvenli bölme: gunFarki / gunPerAy
  const gunOrani = safeDivide(gunFarki, gunPerAy, 0)
  
  return safeMultiply(uzatma.miktar, zamliAylikKiraUcreti, gunOrani)
}

/**
 * İade ürün tutarını hesaplar
 * Null check kontrolleri ile güvenli hesaplama
 */
export function calculateIadeUrunTutar(
  urun: SevkiyatUrun,
  sozlesme: Pick<SozlesmeWithRelations, 'tur' | 'hasarliUrunBedeli' | 'geriAlisBedeli' | 'satisBedeli'>
): number {
  // Null/undefined kontrolü
  if (!urun || !sozlesme || !urun.miktar || urun.miktar <= 0) {
    return 0
  }

  const miktar = urun.miktar

  if (sozlesme.tur === 'KIRALAMA') {
    // Kiralama: Hasarlı ise hasar bedeli, sıfır ise 0
    if (urun.durum === 'HASARLI') {
      const hasarliUrunBedeli = sozlesme.hasarliUrunBedeli ?? 0
      if (hasarliUrunBedeli <= 0) {
        return 0
      }
      return safeMultiply(miktar, hasarliUrunBedeli)
    }
    return 0
  } else if (sozlesme.tur === 'GERI_ALISLI_SATIS') {
    // Geri Alışlı Satış: Geri alış bedeli
    const geriAlisBedeli = sozlesme.geriAlisBedeli ?? 0
    if (geriAlisBedeli <= 0) {
      return 0
    }
    return safeMultiply(miktar, geriAlisBedeli)
  } else if (sozlesme.tur === 'SATIS') {
    // Satış: Satış bedeli (iade kabul ediliyorsa)
    const satisBedeli = sozlesme.satisBedeli ?? 0
    if (satisBedeli <= 0) {
      return 0
    }
    return safeMultiply(miktar, satisBedeli)
  }
  
  return 0
}

/**
 * Toplam sevk edilen miktarı hesaplar
 * Null check kontrolleri ile güvenli hesaplama
 */
export function calculateToplamSevkEdilen(sevkiyatlari: Sevkiyat[]): number {
  if (!sevkiyatlari || sevkiyatlari.length === 0) {
    return 0
  }

  return sevkiyatlari
    .filter((s) => s && s.tur === 'SEVK' && s.urunleri && s.urunleri.length > 0)
    .reduce((total, sevk) => {
      const sevkMiktari = sevk.urunleri.reduce((sum, u) => {
        const miktar = u?.miktar ?? 0
        return sum + (miktar > 0 ? miktar : 0)
      }, 0)
      return total + sevkMiktari
    }, 0)
}

/**
 * Toplam iade edilen miktarı hesaplar
 * Null check kontrolleri ile güvenli hesaplama
 */
export function calculateToplamIadeEdilen(sevkiyatlari: Sevkiyat[]): number {
  if (!sevkiyatlari || sevkiyatlari.length === 0) {
    return 0
  }

  return sevkiyatlari
    .filter((s) => s && s.tur === 'IADE' && s.urunleri && s.urunleri.length > 0)
    .reduce((total, iade) => {
      const iadeMiktari = iade.urunleri.reduce((sum, u) => {
        const miktar = u?.miktar ?? 0
        return sum + (miktar > 0 ? miktar : 0)
      }, 0)
      return total + iadeMiktari
    }, 0)
}

// ============================================================================
// MAIN CALCULATION FUNCTION
// ============================================================================

/**
 * Sözleşme için kapsamlı hesap durumu hesaplar
 * 
 * Bu fonksiyon tüm sözleşme hesaplamaları için merkezi kaynak olarak kullanılmalıdır.
 * 
 * @param sozlesme - Sözleşme verisi (ürünler, sevkiyatlar, uzatmalar dahil)
 * @param options - Hesaplama seçenekleri (ödemeler, iskontolar, KDV oranı)
 * @returns Detaylı hesap durumu verileri
 * 
 * @example
 * ```typescript
 * const hesapDurumu = calculateHesapDurumu(sozlesme, {
 *   toplamOdeme: 5000,
 *   toplamIskonto: 500,
 *   kdvOrani: 0.20
 * })
 * ```
 */
export function calculateHesapDurumu(
  sozlesme: SozlesmeWithRelations,
  options: HesapDurumuOptions = {}
): HesapDurumuData {
  // Null/undefined kontrolü
  if (!sozlesme) {
    throw new Error('Sözleşme verisi gerekli')
  }

  // Varsayılan değerler ve config'den KDV oranı
  const {
    toplamOdeme = 0,
    toplamIskonto = 0,
    kdvOrani = getKdvOrani()
  } = options

  // KDV oranı validasyonu
  if (kdvOrani < 0 || kdvOrani > 1 || isNaN(kdvOrani) || !isFinite(kdvOrani)) {
    throw new Error(`Geçersiz KDV oranı: ${kdvOrani}. 0 ile 1 arasında olmalıdır.`)
  }

  // ========== 1. SÖZLEŞME BEDELİ HESAPLAMALARI ==========
  
  const toplamSozlesmeUrunTutar = sozlesme.urunleri.reduce(
    (total, urun) => total + calculateSozlesmeUrunTutar(urun, sozlesme),
    0
  )

  const toplamIscilikTutar = sozlesme.tur === 'KIRALAMA'
    ? sozlesme.urunleri
        .filter((item) => item && item.iscilikUygula && item.miktar && item.miktar > 0)
        .reduce((sum, item) => {
          const miktar = item.miktar ?? 0
          const iscilikUcreti = sozlesme.iscilikUcreti ?? 0
          return sum + safeMultiply(miktar, iscilikUcreti)
        }, 0)
    : 0

  const sozlesmeUrunKDV = (toplamSozlesmeUrunTutar + toplamIscilikTutar) * kdvOrani
  const sozlesmeBedeli = toplamSozlesmeUrunTutar + toplamIscilikTutar + sozlesmeUrunKDV

  // ========== 2. CARİ KİRA BEDELİ HESAPLAMALARI (SEVKİYAT BAZLI) ==========
  
  const sevkSevkiyatlari = sozlesme.sevkiyatlari.filter((s) => s.tur === 'SEVK')
  
  const totalSevkTutar = sevkSevkiyatlari.reduce(
    (total, sevk) => total + calculateSevkiyatTutar(sevk, sozlesme),
    0
  )

  const totalSevkiyatIscilik = sevkSevkiyatlari.reduce(
    (total, sevk) => total + calculateSevkiyatIscilik(sevk, sozlesme),
    0
  )

  const sevkiyatKDV = (totalSevkTutar + totalSevkiyatIscilik) * kdvOrani
  const cariKiraBedeli = totalSevkTutar + totalSevkiyatIscilik + sevkiyatKDV

  // ========== 3. UZATMA KİRA BEDELİ HESAPLAMALARI ==========
  
  const totalUzatmaTutar = sozlesme.uzatmalari.reduce(
    (total, uzatma) => total + calculateUzatmaTutar(uzatma),
    0
  )

  const uzatmaKDV = totalUzatmaTutar * kdvOrani
  const uzatmaKiraBedeli = totalUzatmaTutar + uzatmaKDV

  // ========== 4. HASARLI BEDELİ HESAPLAMALARI ==========
  
  const iadeSevkiyatlari = sozlesme.sevkiyatlari.filter((s) => s.tur === 'IADE')
  
  const totalIadeTutar = iadeSevkiyatlari.reduce((total, iade) => {
    return total + iade.urunleri.reduce(
      (sum, u) => sum + calculateIadeUrunTutar(u, sozlesme),
      0
    )
  }, 0)

  const iadeKDV = totalIadeTutar * kdvOrani
  const hasarliBedeli = totalIadeTutar + iadeKDV

  // ========== 5. EKSİK BEDELİ HESAPLAMALARI ==========
  
  const toplamSevkEdilen = calculateToplamSevkEdilen(sozlesme.sevkiyatlari)
  const toplamIadeEdilen = calculateToplamIadeEdilen(sozlesme.sevkiyatlari)
  const eksikMiktar = toplamSevkEdilen - toplamIadeEdilen
  const teminatBedeli = sozlesme.teminatBedeli ?? 0
  const eksikTutar = eksikMiktar > 0 && teminatBedeli > 0 
    ? safeMultiply(eksikMiktar, teminatBedeli)
    : 0
  const eksikKDV = safeMultiply(eksikTutar, kdvOrani)
  const eksikBedeli = eksikTutar + eksikKDV

  // ========== 6. GENEL TOPLAM HESAPLAMA ==========
  
  let genelToplam = 0

  // Uzatma Kira Bedeli + Hasarlı Bedeli (her zaman dahil)
  genelToplam += uzatmaKiraBedeli + hasarliBedeli

  // Sözleşme Bedeli ile Cari Kira Bedeli'nden büyük olanı
  genelToplam += Math.max(sozlesmeBedeli, cariKiraBedeli)

  // Eksik Bedeli sadece sözleşme durumu "BITMIS" ise
  if (sozlesme.durum === 'BITMIS') {
    genelToplam += eksikBedeli
  }

  // ========== 7. KALAN BORÇ HESAPLAMA ==========
  
  const kalanBorc = genelToplam - toplamOdeme - toplamIskonto

  // ========== RETURN ==========
  
  return {
    sozlesmeBedeli,
    cariKiraBedeli,
    uzatmaKiraBedeli,
    hasarliBedeli,
    eksikBedeli,
    genelToplam,
    kalanBorc,
    araHesaplamalar: {
      toplamSozlesmeUrunTutar,
      toplamIscilikTutar,
      sozlesmeUrunKDV,
      totalSevkTutar,
      totalSevkiyatIscilik,
      sevkiyatKDV,
      totalUzatmaTutar,
      uzatmaKDV,
      totalIadeTutar,
      iadeKDV,
      eksikMiktar,
      eksikTutar,
      eksikKDV,
      toplamSevkEdilen,
      toplamIadeEdilen
    }
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Sözleşme türü görüntüleme metni döndürür
 * 
 * @param tur - Sözleşme türü
 * @returns Türkçe görüntüleme metni
 * 
 * @example
 * ```typescript
 * getSozlesmeTuruDisplay('KIRALAMA') // "Kiralama"
 * ```
 */
export function getSozlesmeTuruDisplay(tur: SozlesmeTuru | string): string {
  const displayMap: Record<string, string> = {
    'KIRALAMA': 'Kiralama',
    'SATIS': 'Satış',
    'GERI_ALISLI_SATIS': 'Geri Alışlı Satış'
  }
  return displayMap[tur] || tur
}

/**
 * Sözleşme durumu görüntüleme metni döndürür
 * 
 * @param durum - Sözleşme durumu
 * @returns Türkçe görüntüleme metni
 * 
 * @example
 * ```typescript
 * getSozlesmeDurumuDisplay('AKTIF') // "Aktif"
 * ```
 */
export function getSozlesmeDurumuDisplay(durum: SozlesmeDurumu | string): string {
  const displayMap: Record<string, string> = {
    'TASLAK': 'Taslak',
    'AKTIF': 'Aktif',
    'BITMIS': 'Bitmiş'
  }
  return displayMap[durum] || durum
}

/**
 * Sevkiyat durumu görüntüleme metni döndürür
 * 
 * @param durum - Sevkiyat durumu
 * @returns Türkçe görüntüleme metni
 * 
 * @example
 * ```typescript
 * getSevkiyatDurumuDisplay('ONAY_BEKLIYOR') // "Onay Bekliyor"
 * ```
 */
export function getSevkiyatDurumuDisplay(durum: SevkiyatDurumu | string): string {
  const displayMap: Record<string, string> = {
    'TASLAK': 'Taslak',
    'ONAY_BEKLIYOR': 'Onay Bekliyor',
    'REDDEDILDI': 'Reddedildi',
    'ONAYLANDI': 'Onaylandı',
    'IRSALIYE_OLUSTURULDU': 'İrsaliye Oluşturuldu',
    'SEVK_TAMAMLANDI': 'Sevk Tamamlandı',
    'IPTAL': 'İptal'
  }
  return displayMap[durum] || durum
}

/**
 * Para formatlaması (Config'den alınan para birimi)
 * 
 * @param amount - Tutar
 * @returns Formatlanmış para metni
 * 
 * @example
 * ```typescript
 * formatCurrency(1234.56) // "₺1.234,56"
 * ```
 */
export function formatCurrency(amount: number | null | undefined): string {
  const safeAmount = amount ?? 0
  if (isNaN(safeAmount) || !isFinite(safeAmount)) {
    return new Intl.NumberFormat(getLocale(), {
      style: 'currency',
      currency: getCurrencyCode(),
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(0)
  }

  return new Intl.NumberFormat(getLocale(), {
    style: 'currency',
    currency: getCurrencyCode(),
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(safeAmount)
}

/**
 * Sayı formatlaması (Config'den alınan locale)
 * 
 * @param value - Sayı değeri
 * @returns Formatlanmış sayı metni
 * 
 * @example
 * ```typescript
 * formatNumber(1234.56) // "1.234,56"
 * ```
 */
export function formatNumber(value: number | null | undefined): string {
  const safeValue = value ?? 0
  if (isNaN(safeValue) || !isFinite(safeValue)) {
    return new Intl.NumberFormat(getLocale(), {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(0)
  }

  return new Intl.NumberFormat(getLocale(), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(safeValue)
}
