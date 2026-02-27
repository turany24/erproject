"use client"

import * as React from "react"
import { useParams } from "next/navigation"
import { SectionCards } from "@/app/(dashboard)/firmalar/[id]/components/section-cards"
import { DataTable } from "@/app/(dashboard)/firmalar/[id]/components/data-table"
import { AddMusteriModal } from "@/app/(dashboard)/firmalar/[id]/components/add-musteri-modal"
import { EditMusteriModal } from "@/app/(dashboard)/firmalar/[id]/components/edit-musteri-modal"
import { firmaService, type Firma, type Musteri } from "@/lib/services/firma-service"
import { musteriService } from "@/lib/services/musteri-service"
import { notify } from "@/lib/notifications"
import { LoadingSpinner } from "@/components/ui/loading-spinner" 

export default function Page() {
  const params = useParams()
  const id = params.id as string
  const [firma, setFirma] = React.useState<Firma | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [editingMusteri, setEditingMusteri] = React.useState<Musteri | null>(null)

  // SSOT: Veriyi tazelemek için tek merkez
  const refreshFirma = React.useCallback(async () => {
    const response = await firmaService.getFirmaById(id)
    if (response.success && response.data) {
      setFirma(response.data)
    }
  }, [id])

  React.useEffect(() => {
    let cancelled = false
    async function fetchFirma() {
      setLoading(true)
      try {
        const response = await firmaService.getFirmaById(id)
        if (!cancelled && response.success && response.data) {
          setFirma(response.data)
        }
      } catch (error) {
        if (!cancelled) console.error("Firma verisi çekilemedi:", error)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchFirma()
    return () => {
      cancelled = true
    }
  }, [id])

  
  const handleDeleteMusteri = React.useCallback(
    (musteri: Musteri) => {
      if (!musteri.id) return

      const confirmDelete = confirm(
        `${musteri.adSoyad} isimli müşteriyi silmek istediğinize emin misiniz?`
      )
      if (!confirmDelete) return

      const deletePromise = (async () => {
        const res = await musteriService.deleteMusteri(musteri.id!)
        if (!res.success) {
          throw new Error(res.error ?? "Müşteri silinirken bir hata oluştu")
        }
        await refreshFirma()
      })()

      notify.promise(deletePromise, {
        loading: "Müşteri siliniyor...",
        success: "Müşteri başarıyla silindi",
        error: "Müşteri silinirken bir hata oluştu",
      })
    },
    [refreshFirma]
  )

  if (loading) {
    return (
      <div className="flex h-[450px] items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!firma) {
    return (
      <div className="px-4 py-10 text-center">
        <h2 className="text-xl font-semibold">Firma bulunamadı.</h2>
      </div>
    )
  }

  return (
    <>
      <div className="px-4 lg:px-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight">{firma.unvan}</h1>
          <p className="text-muted-foreground">Firma detayları ve müşteri yönetimi</p>
        </div>
      </div>

      <div className="@container/main px-4 lg:px-6 space-y-6">
        <SectionCards />
      </div>

      <div className="@container/main">
        <DataTable
          data={firma.musterileri ?? []}
          // Gereksiz proplar temizlendi (SSOT ve Clean Code)
          onEditMusteri={setEditingMusteri}
          onDeleteMusteri={handleDeleteMusteri}
          toolbarContent={<AddMusteriModal firmaId={firma.id} onSuccess={refreshFirma} />}
        />
      </div>

      <EditMusteriModal
        open={!!editingMusteri}
        onOpenChange={(open: boolean) => !open && setEditingMusteri(null)}
        musteri={editingMusteri}
        onSuccess={() => {
          setEditingMusteri(null)
          refreshFirma()
        }}
      />
    </>
  )
}