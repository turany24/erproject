import { 
  TeklifTemplateData, 
  TeklifUrunTemplateData, 
  TeklifWithRelations,
  TeklifTuru 
} from '@/types/pdf-template.types'
import {
  formatDate,
  formatCurrencyNumber,
  getTeklifTuruDisplay,
  formatYetkilileri,
  formatFirmaAdres,
  formatFirmaIletisim,
  safeParseFloat,
  safeString
} from '@/lib/utils/format'
import { calculateTeklifHesaplama, adaptPrismaTeklifForCalculation } from '@/lib/utils/teklif-calculation'

/**
 * Teklif verisini template formatına dönüştürür
 */
export function transformTeklifData(teklif: TeklifWithRelations): TeklifTemplateData {
  // Template kontrol flags
  const isKiralama = teklif.tur === 'KIRALAMA'
  const isSatis = teklif.tur === 'SATIS' 
  const isGeriAlisli = teklif.tur === 'GERI_ALISLI_SATIS'

  // Ürünleri transform et
  const transformedUrunler = transformUrunlerData(teklif.urunleri, teklif.tur, teklif.teklifSuresi ?? null)
  
  // Toplamları hesapla
  const toplamMiktar = transformedUrunler.reduce((sum, urun) => sum + urun.miktar, 0)
  
  // Merkezi hesaplama modülünü kullan
  const adaptedTeklif = adaptPrismaTeklifForCalculation({
    id: teklif.id,
    tur: teklif.tur,
    teklifSuresi: teklif.teklifSuresi ?? null,
    urunleri: teklif.urunleri.map(u => ({
      id: u.id,
      miktar: u.miktar,
      aylikKiraUcreti: u.aylikKiraUcreti ?? null,
      satisBirimUcreti: u.satisBirimUcreti ?? null,
      iscilikBirimUcreti: u.iscilikBirimUcreti ?? null,
      geriAlisBedeli: u.geriAlisBedeli ?? null
    }))
  })
  
  const hesaplama = calculateTeklifHesaplama(adaptedTeklif, { kdvDahil: true })
  
  const toplamKiraTutari = hesaplama.araHesaplamalar.toplamKiraTutari
  const toplamIscilikTutari = hesaplama.araHesaplamalar.toplamIscilikTutari
  const toplamTutarNumber = hesaplama.araToplam

  return {
    // Teklif Genel Bilgileri
    teklifNo: teklif.id,
    teklifTarihi: formatDate(teklif.tarihi),
    gecerlilikTarihi: formatDate(teklif.gecerlilikTarihi),
    teklifTuru: getTeklifTuruDisplay(teklif.tur),
    teklifSuresi: teklif.teklifSuresi ?? undefined,
    teklifNotu: safeString(teklif.teklifNotu),

    // Firma Bilgileri
    firmaUnvan: teklif.firma.unvan,
    firmaVergiNo: safeString(teklif.firma.vergiNumarasi),
    firmaAdres: formatFirmaAdres(teklif.firma),
    firmaIletisim: formatFirmaIletisim(teklif.firma),
    firmaYetkililer: teklif.firma.musterileri ? formatYetkilileri(teklif.firma.musterileri) : undefined,

    // Teklif Özel Alanları
    hasarliUrunBedeli: teklif.hasarliUrunBedeli ? 
      formatCurrencyNumber(teklif.hasarliUrunBedeli) : undefined,
    teminatBedeli: teklif.teminatBedeli ? 
      formatCurrencyNumber(teklif.teminatBedeli) : undefined,
    kiraUcreti: isKiralama && teklif.urunleri.length > 0 ? 
      formatCurrencyNumber(safeParseFloat(teklif.urunleri[0]?.aylikKiraUcreti)) : undefined,
    geriAlisTutari: isGeriAlisli && teklif.urunleri.length > 0 ? 
      formatCurrencyNumber(safeParseFloat(teklif.urunleri[0]?.geriAlisBedeli)) : undefined,

    // Ödeme Bilgileri
    nakitOdemeYuzdesi: teklif.nakitYuzdesi ?? undefined,
    cekVadeleri: safeString(teklif.cekVadeleri),

    // Ürün Listesi
    urunler: transformedUrunler,

    // Hesaplanmış Toplamlar
    toplamMiktar,
    toplamTutar: formatCurrencyNumber(toplamTutarNumber),

    // Kiralama için ayrı toplamlar
    toplamKiraTutari: isKiralama ? formatCurrencyNumber(toplamKiraTutari) : undefined,
    toplamIscilikTutari: isKiralama ? formatCurrencyNumber(toplamIscilikTutari) : undefined,
    genelToplam: isKiralama ? formatCurrencyNumber(toplamKiraTutari + toplamIscilikTutari) : formatCurrencyNumber(toplamTutarNumber),

    // Template Kontrol Flags
    isKiralama,
    isSatis,
    isGeriAlisli,

    // Logo (PDF servisinde eklenecek)
    logoBase64: undefined
  }
}

/**
 * Ürün listesini transform eder
 */
function transformUrunlerData(
  urunler: TeklifWithRelations['urunleri'], 
  teklifTuru: TeklifTuru,
  teklifSuresi: number | null
): TeklifUrunTemplateData[] {
  return urunler.map((urun, index) => {
    const miktar = urun.miktar
    let birimUcreti: number = 0
    let toplam: number = 0

    // Teklif türüne göre hesaplama
    switch (teklifTuru) {
      case 'KIRALAMA':
        birimUcreti = safeParseFloat(urun.aylikKiraUcreti)
        const iscilikUcreti = safeParseFloat(urun.iscilikBirimUcreti)
        const kiraSuresi = teklifSuresi || 30
        
        // Kiralama: Sadece kira tutarını göster (işçilik ayrı satırda)
        const kiraToplamı = miktar * birimUcreti * (kiraSuresi / 30)
        toplam = kiraToplamı
        break

      case 'SATIS':
        birimUcreti = safeParseFloat(urun.satisBirimUcreti)
        toplam = miktar * birimUcreti
        break

      case 'GERI_ALISLI_SATIS':
        birimUcreti = safeParseFloat(urun.satisBirimUcreti)
        toplam = miktar * birimUcreti
        break
    }

    return {
      urunAdi: urun.urun.ad,
      miktar,
      birimUcreti: (teklifTuru === 'KIRALAMA' || teklifTuru === 'GERI_ALISLI_SATIS') ? 
        formatCurrencyNumber(safeParseFloat(urun.aylikKiraUcreti)) : undefined,
      satisUcreti: (teklifTuru === 'SATIS' || teklifTuru === 'GERI_ALISLI_SATIS') ? 
        formatCurrencyNumber(safeParseFloat(urun.satisBirimUcreti)) : undefined,
      iscilikUcreti: teklifTuru === 'KIRALAMA' ? 
        formatCurrencyNumber(safeParseFloat(urun.iscilikBirimUcreti)) : undefined,
      teklifSuresiGun: teklifSuresi ?? undefined,
      geriAlisTutari: teklifTuru === 'GERI_ALISLI_SATIS' ? 
        formatCurrencyNumber(safeParseFloat(urun.geriAlisBedeli)) : undefined,
      toplam: formatCurrencyNumber(toplam)
    }
  })
}

/**
 * Teklif hesaplamalarını doğrular
 */
export function validateTeklifCalculations(teklif: TeklifWithRelations): {
  isValid: boolean
  errors: string[]
  warnings: string[]
} {
  const errors: string[] = []
  const warnings: string[] = []

  // Ürün kontrolü
  if (!teklif.urunleri || teklif.urunleri.length === 0) {
    errors.push('Teklif ürün listesi boş')
    return { isValid: false, errors, warnings }
  }

  // Tür bazlı kontroller
  teklif.urunleri.forEach((urun, index) => {
    const urunNo = index + 1

    switch (teklif.tur) {
      case 'KIRALAMA':
        if (!urun.aylikKiraUcreti || urun.aylikKiraUcreti <= 0) {
          errors.push(`${urunNo}. ürün için aylık kira ücreti eksik`)
        }
        if (!urun.iscilikBirimUcreti || urun.iscilikBirimUcreti < 0) {
          warnings.push(`${urunNo}. ürün için işçilik ücreti tanımlı değil`)
        }
        break

      case 'SATIS':
        if (!urun.satisBirimUcreti || urun.satisBirimUcreti <= 0) {
          errors.push(`${urunNo}. ürün için satış ücreti eksik`)
        }
        break

      case 'GERI_ALISLI_SATIS':
        if (!urun.satisBirimUcreti || urun.satisBirimUcreti <= 0) {
          errors.push(`${urunNo}. ürün için satış ücreti eksik`)
        }
        if (!urun.geriAlisBedeli || urun.geriAlisBedeli < 0) {
          warnings.push(`${urunNo}. ürün için geri alış bedeli tanımlı değil`)
        }
        break
    }

    if (!urun.miktar || urun.miktar <= 0) {
      errors.push(`${urunNo}. ürün miktarı geçersiz`)
    }
  })

  // Tarih kontrolleri
  const teklifTarihi = new Date(teklif.tarihi)
  const gecerlilikTarihi = new Date(teklif.gecerlilikTarihi)
  
  if (gecerlilikTarihi <= teklifTarihi) {
    warnings.push('Geçerlilik tarihi teklif tarihinden sonra olmalı')
  }

  // Kiralama özel kontrolleri
  if (teklif.tur === 'KIRALAMA') {
    if (!teklif.teklifSuresi || teklif.teklifSuresi <= 0) {
      warnings.push('Kiralama süresi tanımlı değil')
    }
    if (teklif.teklifSuresi && teklif.teklifSuresi > 365) {
      warnings.push('Kiralama süresi 1 yıldan fazla')
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  }
}
