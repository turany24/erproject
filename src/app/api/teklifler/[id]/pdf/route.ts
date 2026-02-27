import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database/prisma'
import { pdfService } from '@/lib/pdf/service'
import type { TeklifWithRelations } from '@/types/pdf-template.types'

/**
 * Teklif PDF indirme endpoint'i
 * GET /api/teklifler/[id]/pdf
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    
    if (!id || id.trim() === '') {
      return NextResponse.json(
        { error: 'Geçersiz teklif ID' },
        { status: 400 }
      )
    }

    // Teklif'i veritabanından al (silinmemiş, tüm ilişkilerle)
    const teklif = await prisma.teklif.findFirst({
      where: { id: id.trim(), deletedAt: null },
      include: {
        firma: {
          include: {
            musterileri: true
          }
        },
        urunleri: {
          include: {
            urun: true
          }
        }
      }
    })

    if (!teklif) {
      return NextResponse.json(
        { error: 'Teklif bulunamadı' },
        { status: 404 }
      )
    }

    // Prisma verisini TeklifWithRelations formatına dönüştür
    const teklifData: TeklifWithRelations = {
      id: teklif.id,
      tur: teklif.tur as 'KIRALAMA' | 'SATIS' | 'GERI_ALISLI_SATIS',
      durum: teklif.durum,
      tarihi: teklif.tarihi,
      gecerlilikTarihi: teklif.gecerlilikTarihi,
      teklifSuresi: teklif.teklifSuresi,
      teklifNotu: teklif.teklifNotu,
      hasarliUrunBedeli: teklif.hasarliUrunBedeli,
      teminatBedeli: teklif.teminatBedeli,
      nakitYuzdesi: teklif.nakitYuzdesi,
      cekVadeleri: teklif.cekVadeleri,
      firma: {
        id: teklif.firma.id,
        unvan: teklif.firma.unvan,
        vergiNumarasi: teklif.firma.vergiNumarasi,
        telefon: teklif.firma.telefon,
        email: teklif.firma.email,
        sehir: teklif.firma.sehir,
        ilce: teklif.firma.ilce,
        adres: teklif.firma.adres,
        postaKodu: teklif.firma.postaKodu,
        musterileri: teklif.firma.musterileri.map(m => ({
          adSoyad: m.adSoyad,
          telefon: m.telefon,
          email: m.email,
          gorev: m.gorev
        }))
      },
      urunleri: teklif.urunleri.map(u => ({
        id: u.id,
        miktar: u.miktar,
        aylikKiraUcreti: u.aylikKiraUcreti,
        satisBirimUcreti: u.satisBirimUcreti,
        iscilikBirimUcreti: u.iscilikBirimUcreti,
        geriAlisBedeli: u.geriAlisBedeli,
        urun: {
          id: u.urun.id,
          ad: u.urun.ad,
          genislik: u.urun.genislik,
          yukseklik: u.urun.yukseklik,
          derinlik: u.urun.derinlik
        }
      }))
    }

    // PDF oluştur
    const result = await pdfService.generateTeklifPDF(teklifData)

    if (!result.success || !result.data) {
      return NextResponse.json(
        { error: result.error || 'PDF oluşturulamadı' },
        { status: 500 }
      )
    }

    // PDF'i response olarak döndür
    const fileName = result.fileName || `Teklif_${id}.pdf`
    
    return new NextResponse(result.data, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Content-Length': result.data.length.toString()
      }
    })
  } catch (error) {
    console.error('PDF oluşturma hatası:', error)
    return NextResponse.json(
      { error: 'PDF oluşturulurken bir hata oluştu' },
      { status: 500 }
    )
  }
}
