"use client"

import type { ReactNode } from "react"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import type { Teklif } from "@/lib/services/teklif-service"
import {
  type TeklifTuru,
  type TeklifData,
  type TeklifHesaplamaData,
  calculateTeklifHesaplama,
  formatCurrency,
} from "@/lib/utils/teklif-calculation"
import { cn } from "@/lib/utils"

function adaptTeklifForCalculation(teklif: Teklif): TeklifData {
  return {
    id: teklif.id,
    tur: teklif.tur as TeklifTuru,
    teklifSuresi: teklif.teklifSuresi,
    urunleri: (teklif.urunleri ?? []).map((u) => ({
      id: u.id,
      miktar: u.miktar,
      aylikKiraUcreti: u.aylikKiraUcreti,
      satisBirimUcreti: u.satisBirimUcreti,
      iscilikBirimUcreti: u.iscilikBirimUcreti,
      geriAlisBedeli: u.geriAlisBedeli,
    })),
  }
}

function FiyatDetayContent({ hesaplama, tur }: { hesaplama: TeklifHesaplamaData; tur: string }) {
  const isKiralama = tur === "KIRALAMA"
  const { araToplam, kdv, genelToplam, araHesaplamalar } = hesaplama

  return (
    <div className="space-y-3">
      <div className="space-y-1.5 text-sm">
        {isKiralama && (
          <>
            <div className="flex justify-between gap-4 text-muted-foreground">
              <span>Toplam Kira</span>
              <span className="tabular-nums font-medium text-foreground">
                {formatCurrency(araHesaplamalar.toplamKiraTutari)}
              </span>
            </div>
            <div className="flex justify-between gap-4 text-muted-foreground">
              <span>Toplam İşçilik</span>
              <span className="tabular-nums font-medium text-foreground">
                {formatCurrency(araHesaplamalar.toplamIscilikTutari)}
              </span>
            </div>
          </>
        )}
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>Ara Toplam</span>
          <span className="tabular-nums font-medium text-foreground">
            {formatCurrency(araToplam)}
          </span>
        </div>
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>KDV (%20)</span>
          <span className="tabular-nums font-medium text-foreground">
            {formatCurrency(kdv)}
          </span>
        </div>
        <div className="flex justify-between gap-4 border-t pt-2 font-medium">
          <span>Genel Toplam</span>
          <span className="tabular-nums">{formatCurrency(genelToplam)}</span>
        </div>
      </div>
    </div>
  )
}

interface GenelToplamHoverCardProps {
  teklif: Teklif
  children: ReactNode
  className?: string
}

export function GenelToplamHoverCard({
  teklif,
  children,
  className,
}: GenelToplamHoverCardProps) {
  const urunleri = teklif.urunleri ?? []
  const hasDetay = urunleri.length > 0

  let hesaplama: TeklifHesaplamaData | null = null
  if (hasDetay) {
    try {
      const adapted = adaptTeklifForCalculation(teklif)
      hesaplama = calculateTeklifHesaplama(adapted, { kdvOrani: 0.2 })
    } catch {
      hesaplama = null
    }
  }

  if (!hasDetay || !hesaplama) {
    return <div className={cn("tabular-nums font-medium whitespace-nowrap", className)}>{children}</div>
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
          {children}
        </div>
      </HoverCardTrigger>
      <HoverCardContent
        side="top"
        align="center"
        className="w-64"
      >
        <FiyatDetayContent hesaplama={hesaplama} tur={teklif.tur} />
      </HoverCardContent>
    </HoverCard>
  )
}
