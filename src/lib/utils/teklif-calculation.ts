/**
 * ============================================================================
 * MERKEZI TEKLİF HESAPLAMA MODÜLÜ
 * ============================================================================
 */

export type TeklifTuru = "KIRALAMA" | "SATIS" | "GERI_ALISLI_SATIS"

export interface TeklifUrunData {
  id: number
  miktar: number
  aylikKiraUcreti: number | null
  satisBirimUcreti: number | null
  iscilikBirimUcreti: number | null
  geriAlisBedeli: number | null
}

export interface TeklifData {
  id: string
  tur: TeklifTuru
  teklifSuresi: number | null
  urunleri: TeklifUrunData[]
}

export interface TeklifHesaplamaOptions {
  kdvOrani?: number
  kdvDahil?: boolean
}

export interface TeklifHesaplamaData {
  araToplam: number
  kdv: number
  genelToplam: number
  araHesaplamalar: {
    toplamKiraTutari: number
    toplamIscilikTutari: number
    toplamUrunTutari: number
    toplamMiktar: number
  }
}

export interface PrismaTeklifWithRelations {
  id: string
  tur: string
  teklifSuresi: number | null
  urunleri: Array<{
    id: number
    miktar: number
    aylikKiraUcreti: number | null | { toNumber?: () => number }
    satisBirimUcreti: number | null | { toNumber?: () => number }
    iscilikBirimUcreti: number | null | { toNumber?: () => number }
    geriAlisBedeli: number | null | { toNumber?: () => number }
  }>
}

function safeNumber(value: number | null | undefined | { toNumber?: () => number }): number {
  if (value === null || value === undefined) return 0
  if (typeof value === "object" && "toNumber" in value && typeof value.toNumber === "function") {
    return value.toNumber()
  }
  return typeof value === "number" ? value : 0
}

export function calculateTeklifUrunTutar(
  urun: TeklifUrunData,
  teklifTuru: TeklifTuru,
  teklifSuresi: number | null
): number {
  const miktar = urun.miktar || 0

  switch (teklifTuru) {
    case "KIRALAMA": {
      const aylikKira = safeNumber(urun.aylikKiraUcreti)
      const iscilik = safeNumber(urun.iscilikBirimUcreti)
      const sure = teklifSuresi || 30
      const kiraTutar = miktar * aylikKira * (sure / 30)
      const iscilikTutar = miktar * iscilik
      return kiraTutar + iscilikTutar
    }
    case "SATIS": {
      const satisFiyat = safeNumber(urun.satisBirimUcreti)
      return miktar * satisFiyat
    }
    case "GERI_ALISLI_SATIS": {
      const satisFiyat = safeNumber(urun.satisBirimUcreti)
      return miktar * satisFiyat
    }
    default:
      return 0
  }
}

export function calculateKiraTutari(urun: TeklifUrunData, teklifSuresi: number | null): number {
  const miktar = urun.miktar || 0
  const aylikKira = safeNumber(urun.aylikKiraUcreti)
  const sure = teklifSuresi || 30
  return miktar * aylikKira * (sure / 30)
}

export function calculateIscilikTutari(urun: TeklifUrunData): number {
  const miktar = urun.miktar || 0
  const iscilik = safeNumber(urun.iscilikBirimUcreti)
  return miktar * iscilik
}

export function calculateTeklifAraToplam(teklif: TeklifData): number {
  return teklif.urunleri.reduce((toplam, urun) => {
    return toplam + calculateTeklifUrunTutar(urun, teklif.tur, teklif.teklifSuresi)
  }, 0)
}

export function calculateTeklifKDV(araToplam: number, kdvOrani: number = 0.2): number {
  return araToplam * kdvOrani
}

export function calculateTeklifGenelToplam(araToplam: number, kdvOrani: number = 0.2): number {
  const kdv = calculateTeklifKDV(araToplam, kdvOrani)
  return araToplam + kdv
}

export function calculateTeklifHesaplama(
  teklif: TeklifData,
  options: TeklifHesaplamaOptions = {}
): TeklifHesaplamaData {
  const { kdvOrani = 0.2 } = options

  let toplamKiraTutari = 0
  let toplamIscilikTutari = 0
  let toplamUrunTutari = 0
  const toplamMiktar = teklif.urunleri.reduce((sum, urun) => sum + urun.miktar, 0)

  if (teklif.tur === "KIRALAMA") {
    teklif.urunleri.forEach((urun) => {
      toplamKiraTutari += calculateKiraTutari(urun, teklif.teklifSuresi)
      toplamIscilikTutari += calculateIscilikTutari(urun)
    })
    toplamUrunTutari = toplamKiraTutari + toplamIscilikTutari
  } else {
    toplamUrunTutari = teklif.urunleri.reduce((sum, urun) => {
      return sum + calculateTeklifUrunTutar(urun, teklif.tur, teklif.teklifSuresi)
    }, 0)
  }

  const araToplam = toplamUrunTutari
  const kdv = calculateTeklifKDV(araToplam, kdvOrani)
  const genelToplam = araToplam + kdv

  return {
    araToplam,
    kdv,
    genelToplam,
    araHesaplamalar: {
      toplamKiraTutari,
      toplamIscilikTutari,
      toplamUrunTutari,
      toplamMiktar,
    },
  }
}

export function adaptPrismaTeklifForCalculation(prismaTeklif: PrismaTeklifWithRelations): TeklifData {
  return {
    id: prismaTeklif.id,
    tur: prismaTeklif.tur as TeklifTuru,
    teklifSuresi: prismaTeklif.teklifSuresi,
    urunleri: prismaTeklif.urunleri.map((urun) => ({
      id: urun.id,
      miktar: urun.miktar,
      aylikKiraUcreti: safeNumber(urun.aylikKiraUcreti),
      satisBirimUcreti: safeNumber(urun.satisBirimUcreti),
      iscilikBirimUcreti: safeNumber(urun.iscilikBirimUcreti),
      geriAlisBedeli: safeNumber(urun.geriAlisBedeli),
    })),
  }
}

export function getTeklifTuruDisplay(tur: TeklifTuru): string {
  const displayMap: Record<TeklifTuru, string> = {
    KIRALAMA: "Kiralama",
    SATIS: "Satış",
    GERI_ALISLI_SATIS: "Geri Alışlı Satış",
  }
  return displayMap[tur] || tur
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount || 0)
}

