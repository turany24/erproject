import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";

// Müşteri Güncelleme
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    const body = await req.json();

    const updated = await prisma.musteri.update({
      where: { id },
      data: {
        adSoyad: body.adSoyad,
        telefon: body.telefon,
        email: body.email,
        gorev: body.gorev,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Müşteri güncellenemedi" }, { status: 500 });
  }
}

// Müşteri Silme (Independent Delete)
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    await prisma.musteri.delete({
      where: { id },
    });
    return NextResponse.json({ message: "Müşteri başarıyla silindi" });
  } catch (error) {
    return NextResponse.json({ error: "Müşteri silinemedi" }, { status: 500 });
  }
}