"use client"

import { useCallback, useState } from "react"
import JSZip from "jszip"
import { teklifService } from "@/lib/services/teklif-service"
import { notify } from "@/lib/notifications"

function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

/**
 * Teklif PDF indirme iş mantığı. Component'ler yalnızca bu hook'u kullanır.
 * Çoklu seçimde tüm PDF'ler tek bir ZIP arşivinde indirilir.
 */
export function useTeklifPdfDownload() {
  const [isDownloading, setIsDownloading] = useState(false)

  const downloadOne = useCallback(async (teklifId: string) => {
    if (!teklifId) {
      notify.error("Hata", "Teklif ID bulunamadı")
      return
    }
    setIsDownloading(true)
    try {
      const result = await teklifService.getPdfBlob(teklifId)
      if ("error" in result) {
        notify.error("PDF İndirilemedi", result.error)
        return
      }
      triggerBlobDownload(result.blob, result.fileName)
      notify.success("PDF İndirildi", `${result.fileName} başarıyla indirildi`)
    } catch (e) {
      notify.error(
        "PDF İndirilemedi",
        e instanceof Error ? e.message : "Beklenmeyen hata"
      )
    } finally {
      setIsDownloading(false)
    }
  }, [])

  const downloadMany = useCallback(
    async (teklifIds: string[]) => {
      const ids = teklifIds.filter(Boolean)
      if (ids.length === 0) {
        notify.error("Hata", "İndirilecek teklif seçilmedi")
        return
      }
      setIsDownloading(true)
      try {
        const results = await Promise.all(
          ids.map((id) => teklifService.getPdfBlob(id))
        )
        const zip = new JSZip()
        let addedCount = 0
        results.forEach((result, index) => {
          if ("error" in result) return
          zip.file(result.fileName, result.blob)
          addedCount += 1
        })
        if (addedCount === 0) {
          const firstError = results.find((r) => "error" in r)
          notify.error(
            "PDF İndirilemedi",
            firstError && "error" in firstError ? firstError.error : "Tüm istekler başarısız"
          )
          return
        }
        const zipBlob = await zip.generateAsync({
          type: "blob",
          compression: "DEFLATE",
          compressionOptions: { level: 6 },
        })
        const zipFileName = `Teklifler_${new Date().toISOString().slice(0, 10)}.zip`
        triggerBlobDownload(zipBlob, zipFileName)
        notify.success(
          "Arşiv İndirildi",
          `${addedCount} adet PDF tek ZIP dosyasında indirildi.`
        )
      } catch (e) {
        notify.error(
          "Arşiv Oluşturulamadı",
          e instanceof Error ? e.message : "Beklenmeyen hata"
        )
      } finally {
        setIsDownloading(false)
      }
    },
    []
  )

  return { downloadOne, downloadMany, isDownloading }
}
