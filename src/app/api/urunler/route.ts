import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/database/prisma";
import { normalizeTurkish, turkishToUpperCase } from "@/lib/utils";
import { urunCreateSchema } from "@/lib/validation/schemas/urun-schema";

const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 100;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const pageParam = searchParams.get("page");
    const pageSizeParam = searchParams.get("pageSize");

    const page = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);
    const pageSize = Math.min(
      MAX_PAGE_SIZE,
      Math.max(1, parseInt(pageSizeParam ?? String(DEFAULT_PAGE_SIZE), 10) || DEFAULT_PAGE_SIZE)
    );
    const search = searchParams.get("search")?.trim() ?? null;

    const whereConditions: {
      OR?: Array<
        | { ad: { contains: string } }
        | { genislik: { contains: string } }
        | { yukseklik: { contains: string } }
        | { derinlik: { contains: string } }
        | { id: number }
      >;
    } = {};

    if (search && search.length > 0) {
      const normalized = normalizeTurkish(search);
      const upper = turkishToUpperCase(normalized);
      const orTerms: Array<
        | { ad: { contains: string } }
        | { genislik: { contains: string } }
        | { yukseklik: { contains: string } }
        | { derinlik: { contains: string } }
        | { id: number }
      > = [
        { ad: { contains: normalized } },
        { ad: { contains: upper } },
        { genislik: { contains: search } },
        { yukseklik: { contains: search } },
        { derinlik: { contains: search } },
      ];

      if (search !== normalized) {
        orTerms.push({ ad: { contains: search } });
      }

      const searchAsId = parseInt(search, 10);
      if (!Number.isNaN(searchAsId) && String(searchAsId) === search) {
        orTerms.push({ id: searchAsId });
      }

      whereConditions.OR = orTerms;
    }

    const [urunler, total] = await Promise.all([
      prisma.urun.findMany({
        where: whereConditions,
        orderBy: {
          id: "desc",
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.urun.count({
        where: whereConditions,
      }),
    ]);

    return NextResponse.json({
      data: urunler,
      total,
      page,
      pageSize,
    });
  } catch (error) {
    console.error("Ürünler getirme hatası:", error);
    return NextResponse.json(
      { error: "Ürünler getirilemedi" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = urunCreateSchema.parse(body);

    const { genislik, yukseklik, derinlik } = parsed;
    const ad = `${genislik}x${yukseklik}x${derinlik}`;

    const urun = await prisma.urun.create({
      data: {
        genislik,
        yukseklik,
        derinlik,
        ad,
      },
    });

    revalidatePath("/urunler");
    revalidatePath("/dashboard");

    return NextResponse.json(urun, { status: 201 });
  } catch (error) {
    console.error("Ürün oluşturma hatası:", error);
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message || "Ürün oluşturulamadı" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Ürün oluşturulamadı" },
      { status: 500 }
    );
  }
}

