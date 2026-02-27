import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/database/prisma";
import { urunUpdateSchema } from "@/lib/validation/schemas/urun-schema";

const parseId = (id: string): number | null => {
  const n = parseInt(id, 10);
  return Number.isNaN(n) ? null : n;
};

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const urunId = parseId(id);
    if (urunId === null) {
      return NextResponse.json(
        { error: "Geçersiz ürün ID" },
        { status: 400 }
      );
    }

    const urun = await prisma.urun.findUnique({
      where: { id: urunId },
    });

    if (!urun) {
      return NextResponse.json(
        { error: "Ürün bulunamadı" },
        { status: 404 }
      );
    }

    return NextResponse.json(urun);
  } catch (error) {
    console.error("Ürün getirme hatası:", error);
    return NextResponse.json(
      { error: "Ürün getirilemedi" },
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
    const urunId = parseId(id);
    if (urunId === null) {
      return NextResponse.json(
        { error: "Geçersiz ürün ID" },
        { status: 400 }
      );
    }

    const mevcutUrun = await prisma.urun.findUnique({
      where: { id: urunId },
    });

    if (!mevcutUrun) {
      return NextResponse.json(
        { error: "Ürün bulunamadı" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const parsed = urunUpdateSchema.parse(body);
    const { genislik, yukseklik, derinlik } = parsed;
    const ad = `${genislik}x${yukseklik}x${derinlik}`;

    const updatedUrun = await prisma.urun.update({
      where: { id: urunId },
      data: {
        genislik,
        yukseklik,
        derinlik,
        ad,
      },
    });

    revalidatePath("/urunler");
    revalidatePath("/dashboard");
    revalidatePath(`/urunler/${id}`);

    return NextResponse.json(updatedUrun);
  } catch (error) {
    console.error("Ürün güncelleme hatası:", error);
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message || "Ürün güncellenemedi" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Ürün güncellenemedi" },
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
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const urunId = parseId(id);
    if (urunId === null) {
      return NextResponse.json(
        { error: "Geçersiz ürün ID" },
        { status: 400 }
      );
    }

    const urun = await prisma.urun.findUnique({
      where: { id: urunId },
    });

    if (!urun) {
      return NextResponse.json(
        { error: "Ürün bulunamadı" },
        { status: 404 }
      );
    }

    await prisma.urun.delete({
      where: { id: urunId },
    });

    revalidatePath("/urunler");
    revalidatePath("/dashboard");

    return NextResponse.json({ message: "Ürün başarıyla silindi" });
  } catch (error) {
    console.error("Ürün silme hatası:", error);
    return NextResponse.json(
      { error: "Ürün silinemedi" },
      { status: 500 }
    );
  }
}

