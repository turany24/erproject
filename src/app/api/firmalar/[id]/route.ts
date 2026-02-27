import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/database/prisma";

const parseId = (id: string): number | null => {
  const n = parseInt(id, 10);
  return Number.isNaN(n) ? null : n;
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const firmaId = parseId(id);
    if (firmaId === null) {
      return NextResponse.json(
        { error: "Geçersiz firma ID" },
        { status: 400 }
      );
    }

    const firma = await prisma.firma.findFirst({
      where: { id: firmaId, deletedAt: null },
      include: {
        musterileri: true,
      },
    });

    if (!firma) {
      return NextResponse.json(
        { error: "Firma bulunamadı" },
        { status: 404 }
      );
    }

    return NextResponse.json(firma);
  } catch (error) {
    console.error("Firma getirme hatası:", error);
    return NextResponse.json(
      { error: "Firma getirilemedi" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const firmaId = parseId(id);
    if (firmaId === null) {
      return NextResponse.json(
        { error: "Geçersiz firma ID" },
        { status: 400 }
      );
    }

    const mevcutFirma = await prisma.firma.findFirst({
      where: { id: firmaId, deletedAt: null },
      include: { musterileri: true },
    });

    if (!mevcutFirma) {
      return NextResponse.json(
        { error: "Firma bulunamadı" },
        { status: 404 }
      );
    }

    const data = await request.json();

    const updatedFirma = await prisma.firma.update({
      where: { id: firmaId },
      data: {
        unvan: data.unvan,
        vergiNumarasi: data.vergiNumarasi ?? null,
        vergiDairesi: data.vergiDairesi,
        telefon: data.telefon ?? null,
        email: data.email ?? null,
        sehir: data.sehir,
        ilce: data.ilce,
        adres: data.adres,
        postaKodu: data.postaKodu ?? null,
      },
      include: {
        musterileri: true,
      },
    });

    revalidatePath("/firmalar");
    revalidatePath("/dashboard");
    revalidatePath(`/firmalar/${id}`);

    return NextResponse.json(updatedFirma);
  } catch (error) {
    console.error("Firma güncelleme hatası:", error);
    return NextResponse.json(
      { error: "Firma güncellenemedi" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return PUT(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const firmaId = parseId(id);
    if (firmaId === null) {
      return NextResponse.json(
        { error: "Geçersiz firma ID" },
        { status: 400 }
      );
    }

    const firma = await prisma.firma.findFirst({
      where: { id: firmaId, deletedAt: null },
      include: { musterileri: true },
    });

    if (!firma) {
      return NextResponse.json(
        { error: "Firma bulunamadı" },
        { status: 404 }
      );
    }

    await prisma.firma.update({
      where: { id: firmaId },
      data: { deletedAt: new Date() },
    });

    revalidatePath("/firmalar");
    revalidatePath("/dashboard");

    return NextResponse.json({ message: "Firma başarıyla silindi" });
  } catch (error) {
    console.error("Firma silme hatası:", error);
    return NextResponse.json(
      { error: "Firma silinemedi" },
      { status: 500 }
    );
  }
}
