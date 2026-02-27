"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import { PDFViewer, type PluginRegistry } from "@embedpdf/react-pdf-viewer"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { teklifService } from "@/lib/services/teklif-service"
import type { Teklif } from "@/lib/services/teklif-service"
import { notify } from "@/lib/notifications"

/** Ctrl+scroll ile zoom hassasiyetini azaltmak için delta eşiği (bir zoom adımı başına gerekli wheel birimi) */
const ZOOM_DELTA_THRESHOLD = 180
/** Zoom adımları arası minimum süre (ms) */
const ZOOM_THROTTLE_MS = 160

interface TeklifPdfPreviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  teklif: Teklif | null
}

function revokeCurrentUrl(ref: React.MutableRefObject<string | null>) {
  if (ref.current) {
    URL.revokeObjectURL(ref.current)
    ref.current = null
  }
}

export function TeklifPdfPreviewDialog({
  open,
  onOpenChange,
  teklif,
}: TeklifPdfPreviewDialogProps) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const objectUrlRef = useRef<string | null>(null)
  const registryRef = useRef<PluginRegistry | null>(null)
  const zoomAccumRef = useRef(0)
  const lastZoomTimeRef = useRef(0)
  const viewerWrapRef = useRef<HTMLDivElement>(null)

  const loadPdf = useCallback(async (teklifId: string) => {
    setLoading(true)
    setError(null)
    revokeCurrentUrl(objectUrlRef)
    setPdfUrl(null)
    try {
      const result = await teklifService.getPdfBlob(teklifId)
      if ("error" in result) {
        setError(result.error)
        notify.error("Önizleme açılamadı", result.error)
        return
      }
      const url = URL.createObjectURL(result.blob)
      objectUrlRef.current = url
      setPdfUrl(url)
    } catch (e) {
      const message = e instanceof Error ? e.message : "PDF yüklenemedi"
      setError(message)
      notify.error("Önizleme açılamadı", message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (open && teklif?.id) {
      loadPdf(teklif.id)
    }
    return () => revokeCurrentUrl(objectUrlRef)
  }, [open, teklif?.id, loadPdf])

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!next) {
        revokeCurrentUrl(objectUrlRef)
        setPdfUrl(null)
        setError(null)
      }
      onOpenChange(next)
    },
    [onOpenChange]
  )

  const handleWheel = useCallback((e: WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) return
    e.preventDefault()
    e.stopPropagation()
    const registry = registryRef.current
    const zoomPlugin = registry?.getPlugin?.("zoom")?.provides?.()
    if (!zoomPlugin || typeof zoomPlugin.zoomIn !== "function") return

    const now = Date.now()
    if (now - lastZoomTimeRef.current < ZOOM_THROTTLE_MS) return

    zoomAccumRef.current += e.deltaY
    const th = ZOOM_DELTA_THRESHOLD
    if (zoomAccumRef.current >= th) {
      zoomAccumRef.current = 0
      lastZoomTimeRef.current = now
      zoomPlugin.zoomOut?.()
    } else if (zoomAccumRef.current <= -th) {
      zoomAccumRef.current = 0
      lastZoomTimeRef.current = now
      zoomPlugin.zoomIn?.()
    }
  }, [])

  const hasPdfUrl = Boolean(pdfUrl)
  useEffect(() => {
    if (!hasPdfUrl) return
    const el = viewerWrapRef.current
    if (!el) return
    const opts: AddEventListenerOptions = { capture: true, passive: false }
    el.addEventListener("wheel", handleWheel, opts)
    return () => el.removeEventListener("wheel", handleWheel, opts)
  }, [handleWheel, hasPdfUrl])

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-[95vw] w-full sm:max-w-[90vw] md:max-w-6xl h-[90vh] max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        <DialogTitle className="sr-only">Teklif önizleme</DialogTitle>
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden px-2 py-2">
          {loading && (
            <div className="flex items-center justify-center flex-1 min-h-[400px] text-muted-foreground">
              PDF yükleniyor...
            </div>
          )}
          {error && !loading && (
            <div className="flex items-center justify-center flex-1 min-h-[400px] text-destructive">
              {error}
            </div>
          )}
          {pdfUrl && !loading && !error && (
            <div
              ref={viewerWrapRef}
              className="flex-1 min-h-0 w-full rounded-md overflow-hidden border flex flex-col"
            >
              <PDFViewer
                config={{
                  src: pdfUrl,
                  theme: { preference: "light" },
                  tabBar: "never",
                }}
                style={{ height: "100%", minHeight: 0, flex: 1 }}
                onReady={(registry) => {
                  registryRef.current = registry
                }}
              />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
