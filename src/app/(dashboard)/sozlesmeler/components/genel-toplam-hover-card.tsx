"use client"

import type { ReactNode } from "react"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import type { Sozlesme } from "@/lib/services/sozlesme-service"
import {
  type SozlesmeWithRelations,
  type HesapDurumuData,
  calculateHesapDurumu,
  formatCurrency,
} from "@/lib/utils/sozlesme-calculation"
import { cn } from "@/lib/utils"

function adaptSozlesmeForCalculation(sozlesme: Sozlesme): SozlesmeWithRelations {
  return {
    id: sozlesme.id,
    tur: sozlesme.tur as SozlesmeWithRelations["tur"],
    durum: sozlesme.durum as SozlesmeWithRelations["durum"],
    kiraSuresi: sozlesme.sozlesmeSuresi,
    aylikKiraUcreti: sozlesme.aylikKiraUcreti ?? null,
    iscilikUcreti: sozlesme.iscilikBirimUcreti ?? null,
    hasarliUrunBedeli: sozlesme.hasarliUrunBedeli ?? null,
    teminatBedeli: sozlesme.teminatBedeli ?? null,
    geriAlisBedeli: sozlesme.geriAlisBedeli ?? null,
    satisBedeli: sozlesme.satisBirimUcreti ?? null,
    bitisTarihi: sozlesme.bitisTarihi ?? null,
    urunleri: (sozlesme.urunleri ?? []).map((u) => ({
      id: u.id,
      miktar: u.miktar,
      iscilikUygula: u.iscilikUygula,
    })),
    // Liste sorgusunda sevkiyat ve uzatma detayları gelmediği için
    // burada boş diziler kullanıyoruz. Detay sayfasında daha zengin
    // hesaplama zaten yapılabiliyor.
    sevkiyatlari: [],
    uzatmalari: [],
  }
}

function HesapDetayContent({ hesaplama }: { hesaplama: HesapDurumuData }) {
  const {
    sozlesmeBedeli,
    cariKiraBedeli,
    uzatmaKiraBedeli,
    hasarliBedeli,
    eksikBedeli,
    genelToplam,
    kalanBorc,
  } = hesaplama

  return (
    <div className="space-y-3">
      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>Sözleşme Bedeli</span>
          <span className="tabular-nums font-medium text-foreground">
            {formatCurrency(sozlesmeBedeli)}
          </span>
        </div>
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>Cari Kira Bedeli</span>
          <span className="tabular-nums font-medium text-foreground">
            {formatCurrency(cariKiraBedeli)}
          </span>
        </div>
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>Uzatma Kira Bedeli</span>
          <span className="tabular-nums font-medium text-foreground">
            {formatCurrency(uzatmaKiraBedeli)}
          </span>
        </div>
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>Hasarlı Bedeli</span>
          <span className="tabular-nums font-medium text-foreground">
            {formatCurrency(hasarliBedeli)}
          </span>
        </div>
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>Eksik Bedeli</span>
          <span className="tabular-nums font-medium text-foreground">
            {formatCurrency(eksikBedeli)}
          </span>
        </div>
        <div className="flex justify-between gap-4 border-t pt-2 font-medium">
          <span>Genel Toplam</span>
          <span className="tabular-nums">
            {formatCurrency(genelToplam)}
          </span>
        </div>
        <div className="flex justify-between gap-4 font-medium">
          <span>Kalan Borç</span>
          <span className="tabular-nums">
            {formatCurrency(kalanBorc)}
          </span>
        </div>
      </div>
    </div>
  )
}

interface HesapDurumuHoverCardProps {
  sozlesme: Sozlesme
  field: "genelToplam" | "kalanBorc"
  className?: string
  children?: ReactNode
}

export function HesapDurumuHoverCard({
  sozlesme,
  field,
  className,
  children,
}: HesapDurumuHoverCardProps) {
  const hasUrun = (sozlesme.urunleri ?? []).length > 0

  let hesaplama: HesapDurumuData | null = null
  if (hasUrun) {
    try {
      const adapted = adaptSozlesmeForCalculation(sozlesme)
      hesaplama = calculateHesapDurumu(adapted)
    } catch {
      hesaplama = null
    }
  }

  const value =
    hesaplama != null
      ? field === "genelToplam"
        ? hesaplama.genelToplam
        : hesaplama.kalanBorc
      : null

  const display =
    value != null ? formatCurrency(value) : children ?? "—"

  if (!hesaplama || !hasUrun) {
    return (
      <div className={cn("tabular-nums font-medium whitespace-nowrap", className)}>
        {display}
      </div>
    )
  }

  return (
    <HoverCard openDelay={200} closeDelay={100}>
      <HoverCardTrigger asChild>
        <div
          className={cn(
            "tabular-nums font-medium whitespace-nowrap cursor-default underline decoration-dotted underline-offset-2",
            className
          )}
        >
          {display}
        </div>
      </HoverCardTrigger>
      <HoverCardContent side="top" align="center" className="w-72">
        <HesapDetayContent hesaplama={hesaplama} />
      </HoverCardContent>
    </HoverCard>
  )
}

