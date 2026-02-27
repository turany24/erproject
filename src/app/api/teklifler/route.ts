import type { Prisma } from "@prisma/client"
import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/database/prisma"
import { normalizeTurkish, turkishToUpperCase } from "@/lib/utils"
import { teklifFilterSchema } from "@/lib/validation/schemas/teklif-schema"
import {
  adaptPrismaTeklifForCalculation,
  calculateTeklifAraToplam,
} from "@/lib/utils/teklif-calculation"

const DEFAULT_PAGE_SIZE = 10
const MAX_PAGE_SIZE = 100

/** Teklif listesi: sayfalama ve filtre (search, firmaId, tur, durum) */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const parsed = teklifFilterSchema.safeParse({
      page: searchParams.get("page") ?? undefined,
      pageSize: searchParams.get("pageSize") ?? undefined,
      search: searchParams.get("search") ?? undefined,
      firmaId: searchParams.get("firmaId") ?? undefined,
      tur: searchParams.get("tur") ?? undefined,
      durum: searchParams.get("durum") ?? undefined,
    })

    const page = parsed.success ? parsed.data.page : 1
    const pageSize = parsed.success
      ? Math.min(MAX_PAGE_SIZE, parsed.data.pageSize)
      : DEFAULT_PAGE_SIZE
    const search = parsed.success ? parsed.data.search?.trim() : undefined
    const firmaId = parsed.success ? parsed.data.firmaId : undefined
    const tur = parsed.success ? parsed.data.tur : undefined
    const durum = parsed.success ? parsed.data.durum : undefined

    const where: {
      deletedAt: null
      id?: { contains: string }
      firmaId?: number
      tur?: string
      durum?: string
      firma?: { unvan?: { contains: string } }
      OR?: Array<{ id?: { contains: string } } | { firma?: { unvan?: { contains: string } } }>
    } = { deletedAt: null }

    if (search && search.length > 0) {
      const normalized = normalizeTurkish(search)
      const upper = turkishToUpperCase(normalized)
      const orTerms: Array<
        { id?: { contains: string } } | { firma?: { unvan?: { contains: string } } }
      > = [
        { id: { contains: normalized } },
        { id: { contains: upper } },
        { id: { contains: search } },
        { firma: { unvan: { contains: normalized } } },
        { firma: { unvan: { contains: upper } } },
      ]
      if (search !== normalized) {
        orTerms.push({ firma: { unvan: { contains: search } } })
      }
      where.OR = orTerms
    }
    if (firmaId != null) where.firmaId = firmaId
    if (tur) where.tur = tur
    if (durum) where.durum = durum

    const [teklifler, total] = await Promise.all([
      prisma.teklif.findMany({
        where,
        include: {
          firma: { select: { id: true, unvan: true } },
          urunleri: {
            include: { urun: { select: { id: true, ad: true } } },
          },
        },
        orderBy: [{ firmaId: "asc" }, { siraNo: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.teklif.count({ where }),
    ])

    const data = teklifler.map((t) => {
      // Genel Toplam (KDV'siz ara toplam) hesaplama - backend'de SSOT
      let genelToplam: number | undefined = undefined
      if (t.urunleri && t.urunleri.length > 0) {
        try {
          const teklifForCalc = adaptPrismaTeklifForCalculation({
            id: t.id,
            tur: t.tur,
            teklifSuresi: t.teklifSuresi,
            urunleri: t.urunleri.map((u) => ({
              id: u.id,
              miktar: u.miktar,
              aylikKiraUcreti: u.aylikKiraUcreti,
              satisBirimUcreti: u.satisBirimUcreti,
              iscilikBirimUcreti: u.iscilikBirimUcreti,
              geriAlisBedeli: u.geriAlisBedeli,
            })),
          })
          genelToplam = calculateTeklifAraToplam(teklifForCalc) // KDV'siz
        } catch (error) {
          console.error(`Teklif ${t.id} için hesaplama hatası:`, error)
          genelToplam = undefined
        }
      }

      return {
        ...t,
        tarihi: t.tarihi.toISOString(),
        gecerlilikTarihi: t.gecerlilikTarihi.toISOString(),
        createdAt: t.createdAt.toISOString(),
        updatedAt: t.updatedAt.toISOString(),
        genelToplam, // KDV'siz ara toplam
        urunleri: t.urunleri.map((u) => ({
          ...u,
          createdAt: u.createdAt.toISOString(),
          updatedAt: u.updatedAt.toISOString(),
        })),
      }
    })

    return NextResponse.json({ data, total, page, pageSize })
  } catch (error) {
    console.error("Teklifler getirme hatası:", error)
    return NextResponse.json(
      { error: "Teklifler getirilemedi" },
      { status: 500 }
    )
  }
}

/** Yeni teklif oluştur. ID formatı: T{firmaId}.{siraNo} (sunucuda üretilir). */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const firmaId = Number(body.firmaId)
    if (!Number.isInteger(firmaId) || firmaId < 1) {
      return NextResponse.json(
        { error: "Geçerli firma ID gerekli" },
        { status: 400 }
      )
    }

    const firma = await prisma.firma.findFirst({
      where: { id: firmaId, deletedAt: null },
    })
    if (!firma) {
      return NextResponse.json(
        { error: "Firma bulunamadı" },
        { status: 404 }
      )
    }

    const maxSira = await prisma.teklif.aggregate({
      where: { firmaId, deletedAt: null } as Prisma.TeklifWhereInput,
      _max: { siraNo: true },
    })
    const siraNo = (maxSira._max?.siraNo ?? 0) + 1
    const id = `T${firmaId}.${siraNo}`

    const tarihi = body.tarihi ? new Date(body.tarihi) : new Date()
    const gecerlilikTarihi = body.gecerlilikTarihi
      ? new Date(body.gecerlilikTarihi)
      : new Date()

    const teklif = await prisma.teklif.create({
      data: {
        id,
        firmaId,
        siraNo,
        tur: body.tur ?? "KIRALAMA",
        durum: body.durum ?? "TASLAK",
        tarihi,
        gecerlilikTarihi,
        teklifSuresi: body.teklifSuresi ?? null,
        hasarliUrunBedeli: body.hasarliUrunBedeli ?? null,
        teminatBedeli: body.teminatBedeli ?? null,
        nakitYuzdesi: body.nakitYuzdesi ?? null,
        cekVadeleri: body.cekVadeleri?.trim() || null,
        teklifNotu: body.teklifNotu?.trim() || null,
      },
      include: {
        firma: { select: { id: true, unvan: true } },
        urunleri: true,
      },
    })

    const urunleri = Array.isArray(body.urunleri) ? body.urunleri : []
    for (const row of urunleri) {
      const urunId = Number(row.urunId)
      const miktar = Number(row.miktar) || 1
      if (!Number.isInteger(urunId) || urunId < 1) continue
      await prisma.teklifUrun.create({
        data: {
          teklifId: teklif.id,
          urunId,
          miktar,
          aylikKiraUcreti: row.aylikKiraUcreti ?? null,
          satisBirimUcreti: row.satisBirimUcreti ?? null,
          iscilikBirimUcreti: row.iscilikBirimUcreti ?? null,
          geriAlisBedeli: row.geriAlisBedeli ?? null,
        },
      })
    }

    const withUrunleri = await prisma.teklif.findUnique({
      where: { id: teklif.id },
      include: {
        firma: { select: { id: true, unvan: true } },
        urunleri: { include: { urun: { select: { id: true, ad: true } } } },
      },
    })

    revalidatePath("/teklifler")
    revalidatePath("/dashboard")

    const payload = withUrunleri
      ? {
          ...withUrunleri,
          tarihi: withUrunleri.tarihi.toISOString(),
          gecerlilikTarihi: withUrunleri.gecerlilikTarihi.toISOString(),
          createdAt: withUrunleri.createdAt.toISOString(),
          updatedAt: withUrunleri.updatedAt.toISOString(),
          urunleri: withUrunleri.urunleri.map((u) => ({
            ...u,
            createdAt: u.createdAt.toISOString(),
            updatedAt: u.updatedAt.toISOString(),
          })),
        }
      : teklif

    return NextResponse.json(payload, { status: 201 })
  } catch (error) {
    console.error("Teklif oluşturma hatası:", error)
    return NextResponse.json(
      { error: "Teklif oluşturulamadı" },
      { status: 500 }
    )
  }
}
