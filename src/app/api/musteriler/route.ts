import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";

// Yeni Müşteri Ekle (Bağımsız)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Validasyon: firmaId zorunlu
    if (!body.firmaId) {
      return NextResponse.json({ error: "Firma ID zorunludur" }, { status: 400 });
    }

    const newMusteri = await prisma.musteri.create({
      data: {
        adSoyad: body.adSoyad,
        telefon: body.telefon || null,
        email: body.email || null,
        gorev: body.gorev || null,
        firmaId: body.firmaId,
      },
    });

    return NextResponse.json(newMusteri);
  } catch (error) {
    console.error("Müşteri ekleme hatası:", error);
    return NextResponse.json({ error: "Müşteri oluşturulamadı" }, { status: 500 });
  }
}