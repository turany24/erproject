import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/database/prisma"

/** Tek teklif getir (id: "T1.1" gibi string) */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    if (!id || id.trim() === "") {
      return NextResponse.json(
        { error: "Geçersiz teklif ID" },
        { status: 400 }
      )
    }

    const teklif = await prisma.teklif.findFirst({
      where: { id: id.trim(), deletedAt: null },
      include: {
        firma: { select: { id: true, unvan: true } },
        urunleri: {
          include: { urun: { select: { id: true, ad: true } } },
        },
      },
    })

    if (!teklif) {
      return NextResponse.json(
        { error: "Teklif bulunamadı" },
        { status: 404 }
      )
    }

    const payload = {
      ...teklif,
      tarihi: teklif.tarihi.toISOString(),
      gecerlilikTarihi: teklif.gecerlilikTarihi.toISOString(),
      createdAt: teklif.createdAt.toISOString(),
      updatedAt: teklif.updatedAt.toISOString(),
      urunleri: teklif.urunleri.map((u) => ({
        ...u,
        createdAt: u.createdAt.toISOString(),
        updatedAt: u.updatedAt.toISOString(),
      })),
    }

    return NextResponse.json(payload)
  } catch (error) {
    console.error("Teklif getirme hatası:", error)
    return NextResponse.json(
      { error: "Teklif getirilemedi" },
      { status: 500 }
    )
  }
}

/** Teklif güncelle (id değiştirilmez) */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    if (!id || id.trim() === "") {
      return NextResponse.json(
        { error: "Geçersiz teklif ID" },
        { status: 400 }
      )
    }

    const mevcut = await prisma.teklif.findFirst({
      where: { id: id.trim(), deletedAt: null },
      include: { urunleri: true },
    })

    if (!mevcut) {
      return NextResponse.json(
        { error: "Teklif bulunamadı" },
        { status: 404 }
      )
    }

    const data = await request.json()

    const tarihi = data.tarihi ? new Date(data.tarihi) : undefined
    const gecerlilikTarihi = data.gecerlilikTarihi
      ? new Date(data.gecerlilikTarihi)
      : undefined

    const updateData: {
      tur?: string
      durum?: string
      tarihi?: Date
      gecerlilikTarihi?: Date
      teklifSuresi?: number | null
      hasarliUrunBedeli?: number | null
      teminatBedeli?: number | null
      nakitYuzdesi?: number | null
      cekVadeleri?: string | null
      teklifNotu?: string | null
    } = {}
    if (data.tur !== undefined) updateData.tur = data.tur
    if (data.durum !== undefined) updateData.durum = data.durum
    if (tarihi !== undefined) updateData.tarihi = tarihi
    if (gecerlilikTarihi !== undefined)
      updateData.gecerlilikTarihi = gecerlilikTarihi
    if (data.teklifSuresi !== undefined)
      updateData.teklifSuresi = data.teklifSuresi ?? null
    if (data.hasarliUrunBedeli !== undefined)
      updateData.hasarliUrunBedeli = data.hasarliUrunBedeli ?? null
    if (data.teminatBedeli !== undefined)
      updateData.teminatBedeli = data.teminatBedeli ?? null
    if (data.nakitYuzdesi !== undefined)
      updateData.nakitYuzdesi = data.nakitYuzdesi ?? null
    if (data.cekVadeleri !== undefined)
      updateData.cekVadeleri = data.cekVadeleri?.trim() || null
    if (data.teklifNotu !== undefined)
      updateData.teklifNotu = data.teklifNotu?.trim() || null

    await prisma.teklif.update({
      where: { id: id.trim() },
      data: updateData,
    })

    if (Array.isArray(data.urunleri)) {
      await prisma.teklifUrun.deleteMany({ where: { teklifId: id.trim() } })
      for (const row of data.urunleri) {
        const urunId = Number(row.urunId)
        const miktar = Number(row.miktar) || 1
        if (!Number.isInteger(urunId) || urunId < 1) continue
        await prisma.teklifUrun.create({
          data: {
            teklifId: id.trim(),
            urunId,
            miktar,
            aylikKiraUcreti: row.aylikKiraUcreti ?? null,
            satisBirimUcreti: row.satisBirimUcreti ?? null,
            iscilikBirimUcreti: row.iscilikBirimUcreti ?? null,
            geriAlisBedeli: row.geriAlisBedeli ?? null,
          },
        })
      }
    }

    const updated = await prisma.teklif.findFirst({
      where: { id: id.trim(), deletedAt: null },
      include: {
        firma: { select: { id: true, unvan: true } },
        urunleri: { include: { urun: { select: { id: true, ad: true } } } },
      },
    })

    revalidatePath("/teklifler")
    revalidatePath("/dashboard")
    revalidatePath(`/teklifler/${id}`)

    const payload = updated
      ? {
          ...updated,
          tarihi: updated.tarihi.toISOString(),
          gecerlilikTarihi: updated.gecerlilikTarihi.toISOString(),
          createdAt: updated.createdAt.toISOString(),
          updatedAt: updated.updatedAt.toISOString(),
          urunleri: updated.urunleri.map((u) => ({
            ...u,
            createdAt: u.createdAt.toISOString(),
            updatedAt: u.updatedAt.toISOString(),
          })),
        }
      : null

    return NextResponse.json(payload)
  } catch (error) {
    console.error("Teklif güncelleme hatası:", error)
    return NextResponse.json(
      { error: "Teklif güncellenemedi" },
      { status: 500 }
    )
  }
}

/** Teklif soft delete (deletedAt set edilir; TeklifUrun kayıtları kalır) */
export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    if (!id || id.trim() === "") {
      return NextResponse.json(
        { error: "Geçersiz teklif ID" },
        { status: 400 }
      )
    }

    const teklif = await prisma.teklif.findFirst({
      where: { id: id.trim(), deletedAt: null },
    })

    if (!teklif) {
      return NextResponse.json(
        { error: "Teklif bulunamadı" },
        { status: 404 }
      )
    }

    await prisma.teklif.update({
      where: { id: id.trim() },
      data: { deletedAt: new Date() },
    })

    revalidatePath("/teklifler")
    revalidatePath("/dashboard")

    return NextResponse.json({ message: "Teklif başarıyla silindi" })
  } catch (error) {
    console.error("Teklif silme hatası:", error)
    return NextResponse.json(
      { error: "Teklif silinemedi" },
      { status: 500 }
    )
  }
}
