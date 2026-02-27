import type { Prisma } from "@prisma/client"
import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/database/prisma"
import { normalizeTurkish, turkishToUpperCase } from "@/lib/utils"
import { sozlesmeFilterSchema } from "@/lib/validation/schemas/sozlesme-schema"

const DEFAULT_PAGE_SIZE = 10
const MAX_PAGE_SIZE = 100

/** Sözleşme listesi: sayfalama ve filtre (search, firmaId, tur, durum) */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const parsed = sozlesmeFilterSchema.safeParse({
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
      id?: { contains: string }
      firmaId?: number
      tur?: string
      durum?: string
      firma?: { unvan?: { contains: string } }
      OR?: Array<
        | { id?: { contains: string } }
        | { firma?: { unvan?: { contains: string } } }
        | { projeAdresi?: { contains: string } }
      >
    } = {}

    if (search && search.length > 0) {
      const normalized = normalizeTurkish(search)
      const upper = turkishToUpperCase(normalized)
      const orTerms: Array<
        | { id?: { contains: string } }
        | { firma?: { unvan?: { contains: string } } }
        | { projeAdresi?: { contains: string } }
      > = [
        { id: { contains: normalized } },
        { id: { contains: upper } },
        { id: { contains: search } },
        { firma: { unvan: { contains: normalized } } },
        { firma: { unvan: { contains: upper } } },
        { projeAdresi: { contains: normalized } },
        { projeAdresi: { contains: search } },
      ]
      if (search !== normalized) {
        orTerms.push({ firma: { unvan: { contains: search } } })
      }
      where.OR = orTerms
    }
    if (firmaId != null) where.firmaId = firmaId
    if (tur) where.tur = tur
    if (durum) where.durum = durum

    const [sozlesmeler, total] = await Promise.all([
      prisma.sozlesme.findMany({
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
      prisma.sozlesme.count({ where }),
    ])

    const data = sozlesmeler.map((s) => ({
      ...s,
      tarihi: s.tarihi.toISOString(),
      baslagicTarihi: s.baslagicTarihi?.toISOString() ?? null,
      bitisTarihi: s.bitisTarihi?.toISOString() ?? null,
      createdAt: s.createdAt.toISOString(),
      updatedAt: s.updatedAt.toISOString(),
      urunleri: s.urunleri.map((u) => ({
        ...u,
        createdAt: u.createdAt.toISOString(),
        updatedAt: u.updatedAt.toISOString(),
      })),
    }))

    return NextResponse.json({ data, total, page, pageSize })
  } catch (error) {
    console.error("Sözleşmeler getirme hatası:", error)
    return NextResponse.json(
      { error: "Sözleşmeler getirilemedi" },
      { status: 500 }
    )
  }
}

/** Yeni sözleşme oluştur. ID formatı: {firmaId}.{siraNo} (sunucuda üretilir). */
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

    const maxSira = await prisma.sozlesme.aggregate({
      where: { firmaId } as Prisma.SozlesmeWhereInput,
      _max: { siraNo: true },
    })
    const siraNo = (maxSira._max?.siraNo ?? 0) + 1
    const id = `${firmaId}.${siraNo}`

    const tarihi = body.tarihi ? new Date(body.tarihi) : new Date()
    const baslagicTarihi = body.baslagicTarihi
      ? new Date(body.baslagicTarihi)
      : null
    const bitisTarihi = body.bitisTarihi ? new Date(body.bitisTarihi) : null

    const sozlesme = await prisma.sozlesme.create({
      data: {
        id,
        firmaId,
        siraNo,
        tur: body.tur ?? "KIRALAMA",
        durum: body.durum ?? "TASLAK",
        tarihi,
        baslagicTarihi,
        bitisTarihi,
        projeAdresi: String(body.projeAdresi ?? "").trim(),
        sozlesmeSuresi: body.sozlesmeSuresi ?? null,
        kiraUzamaYuzdesi: body.kiraUzamaYuzdesi ?? null,
        aylikKiraUcreti: body.aylikKiraUcreti ?? null,
        hasarliUrunBedeli: body.hasarliUrunBedeli ?? null,
        teminatBedeli: body.teminatBedeli ?? null,
        iscilikBirimUcreti: body.iscilikBirimUcreti ?? null,
        geriAlisBedeli: body.geriAlisBedeli ?? null,
        satisBirimUcreti: body.satisBirimUcreti ?? null,
        nakitYuzdesi: body.nakitYuzdesi ?? null,
        cekVadeleri: body.cekVadeleri?.trim() || null,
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
      const iscilikUygula = Boolean(row.iscilikUygula)
      if (!Number.isInteger(urunId) || urunId < 1) continue
      await prisma.sozlesmeUrun.create({
        data: {
          sozlesmeId: sozlesme.id,
          urunId,
          miktar,
          iscilikUygula,
        },
      })
    }

    const withRelations = await prisma.sozlesme.findUnique({
      where: { id: sozlesme.id },
      include: {
        firma: { select: { id: true, unvan: true } },
        urunleri: { include: { urun: { select: { id: true, ad: true } } } },
      },
    })

    revalidatePath("/sozlesmeler")
    revalidatePath("/dashboard")

    const payload = withRelations
      ? {
          ...withRelations,
          tarihi: withRelations.tarihi.toISOString(),
          baslagicTarihi:
            withRelations.baslagicTarihi?.toISOString() ?? null,
          bitisTarihi: withRelations.bitisTarihi?.toISOString() ?? null,
          createdAt: withRelations.createdAt.toISOString(),
          updatedAt: withRelations.updatedAt.toISOString(),
          urunleri: withRelations.urunleri.map((u) => ({
            ...u,
            createdAt: u.createdAt.toISOString(),
            updatedAt: u.updatedAt.toISOString(),
          })),
        }
      : sozlesme

    return NextResponse.json(payload, { status: 201 })
  } catch (error) {
    console.error("Sözleşme oluşturma hatası:", error)
    return NextResponse.json(
      { error: "Sözleşme oluşturulamadı" },
      { status: 500 }
    )
  }
}
