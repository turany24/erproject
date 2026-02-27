import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/database/prisma"

/** Tek sözleşme getir (id: "1.1" gibi string) */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    if (!id || id.trim() === "") {
      return NextResponse.json(
        { error: "Geçersiz sözleşme ID" },
        { status: 400 }
      )
    }

    const sozlesme = await prisma.sozlesme.findFirst({
      where: { id: id.trim() },
      include: {
        firma: { select: { id: true, unvan: true } },
        urunleri: {
          include: { urun: { select: { id: true, ad: true } } },
        },
      },
    })

    if (!sozlesme) {
      return NextResponse.json(
        { error: "Sözleşme bulunamadı" },
        { status: 404 }
      )
    }

    const payload = {
      ...sozlesme,
      tarihi: sozlesme.tarihi.toISOString(),
      baslagicTarihi: sozlesme.baslagicTarihi?.toISOString() ?? null,
      bitisTarihi: sozlesme.bitisTarihi?.toISOString() ?? null,
      createdAt: sozlesme.createdAt.toISOString(),
      updatedAt: sozlesme.updatedAt.toISOString(),
      urunleri: sozlesme.urunleri.map((u) => ({
        ...u,
        createdAt: u.createdAt.toISOString(),
        updatedAt: u.updatedAt.toISOString(),
      })),
    }

    return NextResponse.json(payload)
  } catch (error) {
    console.error("Sözleşme getirme hatası:", error)
    return NextResponse.json(
      { error: "Sözleşme getirilemedi" },
      { status: 500 }
    )
  }
}

/** Sözleşme güncelle (id değiştirilmez) */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    if (!id || id.trim() === "") {
      return NextResponse.json(
        { error: "Geçersiz sözleşme ID" },
        { status: 400 }
      )
    }

    const mevcut = await prisma.sozlesme.findFirst({
      where: { id: id.trim() },
      include: { urunleri: true },
    })

    if (!mevcut) {
      return NextResponse.json(
        { error: "Sözleşme bulunamadı" },
        { status: 404 }
      )
    }

    const data = await request.json()

    const tarihi = data.tarihi ? new Date(data.tarihi) : undefined
    const baslagicTarihi = data.baslagicTarihi
      ? new Date(data.baslagicTarihi)
      : undefined
    const bitisTarihi = data.bitisTarihi
      ? new Date(data.bitisTarihi)
      : undefined

    const updateData: {
      tur?: string
      durum?: string
      tarihi?: Date
      baslagicTarihi?: Date | null
      bitisTarihi?: Date | null
      projeAdresi?: string
      sozlesmeSuresi?: number | null
      kiraUzamaYuzdesi?: number | null
      aylikKiraUcreti?: number | null
      hasarliUrunBedeli?: number | null
      teminatBedeli?: number | null
      iscilikBirimUcreti?: number | null
      geriAlisBedeli?: number | null
      satisBirimUcreti?: number | null
      nakitYuzdesi?: number | null
      cekVadeleri?: string | null
    } = {}
    if (data.tur !== undefined) updateData.tur = data.tur
    if (data.durum !== undefined) updateData.durum = data.durum
    if (tarihi !== undefined) updateData.tarihi = tarihi
    if (baslagicTarihi !== undefined)
      updateData.baslagicTarihi = baslagicTarihi
    if (bitisTarihi !== undefined) updateData.bitisTarihi = bitisTarihi
    if (data.projeAdresi !== undefined)
      updateData.projeAdresi = String(data.projeAdresi).trim()
    if (data.sozlesmeSuresi !== undefined)
      updateData.sozlesmeSuresi = data.sozlesmeSuresi ?? null
    if (data.kiraUzamaYuzdesi !== undefined)
      updateData.kiraUzamaYuzdesi = data.kiraUzamaYuzdesi ?? null
    if (data.aylikKiraUcreti !== undefined)
      updateData.aylikKiraUcreti = data.aylikKiraUcreti ?? null
    if (data.hasarliUrunBedeli !== undefined)
      updateData.hasarliUrunBedeli = data.hasarliUrunBedeli ?? null
    if (data.teminatBedeli !== undefined)
      updateData.teminatBedeli = data.teminatBedeli ?? null
    if (data.iscilikBirimUcreti !== undefined)
      updateData.iscilikBirimUcreti = data.iscilikBirimUcreti ?? null
    if (data.geriAlisBedeli !== undefined)
      updateData.geriAlisBedeli = data.geriAlisBedeli ?? null
    if (data.satisBirimUcreti !== undefined)
      updateData.satisBirimUcreti = data.satisBirimUcreti ?? null
    if (data.nakitYuzdesi !== undefined)
      updateData.nakitYuzdesi = data.nakitYuzdesi ?? null
    if (data.cekVadeleri !== undefined)
      updateData.cekVadeleri = data.cekVadeleri?.trim() || null

    await prisma.sozlesme.update({
      where: { id: id.trim() },
      data: updateData,
    })

    if (Array.isArray(data.urunleri)) {
      await prisma.sozlesmeUrun.deleteMany({
        where: { sozlesmeId: id.trim() },
      })
      for (const row of data.urunleri) {
        const urunId = Number(row.urunId)
        const miktar = Number(row.miktar) || 1
        const iscilikUygula = Boolean(row.iscilikUygula)
        if (!Number.isInteger(urunId) || urunId < 1) continue
        await prisma.sozlesmeUrun.create({
          data: {
            sozlesmeId: id.trim(),
            urunId,
            miktar,
            iscilikUygula,
          },
        })
      }
    }

    const updated = await prisma.sozlesme.findFirst({
      where: { id: id.trim() },
      include: {
        firma: { select: { id: true, unvan: true } },
        urunleri: { include: { urun: { select: { id: true, ad: true } } } },
      },
    })

    revalidatePath("/sozlesmeler")
    revalidatePath("/dashboard")
    revalidatePath(`/sozlesmeler/${id}`)

    const payload = updated
      ? {
          ...updated,
          tarihi: updated.tarihi.toISOString(),
          baslagicTarihi: updated.baslagicTarihi?.toISOString() ?? null,
          bitisTarihi: updated.bitisTarihi?.toISOString() ?? null,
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
    console.error("Sözleşme güncelleme hatası:", error)
    return NextResponse.json(
      { error: "Sözleşme güncellenemedi" },
      { status: 500 }
    )
  }
}

/** Sözleşme sil (hard delete; SozlesmeUrun cascade ile silinir) */
export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    if (!id || id.trim() === "") {
      return NextResponse.json(
        { error: "Geçersiz sözleşme ID" },
        { status: 400 }
      )
    }

    const sozlesme = await prisma.sozlesme.findFirst({
      where: { id: id.trim() },
    })

    if (!sozlesme) {
      return NextResponse.json(
        { error: "Sözleşme bulunamadı" },
        { status: 404 }
      )
    }

    await prisma.sozlesme.delete({
      where: { id: id.trim() },
    })

    revalidatePath("/sozlesmeler")
    revalidatePath("/dashboard")

    return NextResponse.json({ message: "Sözleşme başarıyla silindi" })
  } catch (error) {
    console.error("Sözleşme silme hatası:", error)
    return NextResponse.json(
      { error: "Sözleşme silinemedi" },
      { status: 500 }
    )
  }
}
