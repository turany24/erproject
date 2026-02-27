import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/database/prisma";
import { normalizeTurkish, turkishToUpperCase } from "@/lib/utils";

const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 100;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tarihBaslangic = searchParams.get("tarihBaslangic");
    const tarihBitis = searchParams.get("tarihBitis");
    const pageParam = searchParams.get("page");
    const pageSizeParam = searchParams.get("pageSize");

    const page = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);
    const pageSize = Math.min(
      MAX_PAGE_SIZE,
      Math.max(1, parseInt(pageSizeParam ?? String(DEFAULT_PAGE_SIZE), 10) || DEFAULT_PAGE_SIZE)
    );
    const search = searchParams.get("search")?.trim() ?? null;

    const whereConditions: {
      deletedAt: null;
      OR?: Array<
        | { unvan: { contains: string } }
        | { id: number }
        | { vergiNumarasi: { contains: string } }
      >;
      createdAt?: { gte: Date; lte: Date };
    } = {
      deletedAt: null,
    };

    if (search && search.length > 0) {
      const normalized = normalizeTurkish(search);
      const upper = turkishToUpperCase(normalized);
      const orTerms: Array<
        | { unvan: { contains: string } }
        | { id: number }
        | { vergiNumarasi: { contains: string } }
      > = [
        { unvan: { contains: normalized } },
        { unvan: { contains: upper } },
        { vergiNumarasi: { contains: search } },
      ];
      if (search !== normalized) {
        orTerms.push({ unvan: { contains: search } });
      }
      const searchAsId = parseInt(search, 10);
      if (!Number.isNaN(searchAsId) && String(searchAsId) === search) {
        orTerms.push({ id: searchAsId });
      }
      whereConditions.OR = orTerms;
    }

    if (tarihBaslangic && tarihBitis) {
      whereConditions.createdAt = {
        gte: new Date(tarihBaslangic),
        lte: new Date(tarihBitis),
      };
    }

    const [firmalar, total] = await Promise.all([
      prisma.firma.findMany({
        where: whereConditions,
        include: {
          musterileri: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.firma.count({
        where: whereConditions,
      }),
    ]);

    return NextResponse.json({
      data: firmalar,
      total,
      page,
      pageSize,
    });
  } catch (error) {
    console.error("Firmalar getirme hatası:", error);
    return NextResponse.json(
      { error: "Firmalar getirilemedi" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const firma = await prisma.firma.create({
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

    return NextResponse.json(firma, { status: 201 });
  } catch (error) {
    console.error("Firma oluşturma hatası:", error);
    return NextResponse.json(
      { error: "Firma oluşturulamadı" },
      { status: 500 }
    );
  }
}
