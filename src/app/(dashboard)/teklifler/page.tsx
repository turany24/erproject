"use client"

import { useCallback, useEffect, useState } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { teklifService, type Teklif } from "@/lib/services/teklif-service"
import { columns } from "./components/columns"
import { DataTable } from "./components/data-table"
import { TeklifEditDialog } from "./components/edit-modal"
import { TeklifPdfPreviewDialog } from "./components/teklif-pdf-preview-dialog"

const DEFAULT_PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 500

export default function TekliflerPage() {
  const [data, setData] = useState<Teklif[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [loading, setLoading] = useState(true)
  const [editingTeklif, setEditingTeklif] = useState<Teklif | null>(null)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [viewingTeklif, setViewingTeklif] = useState<Teklif | null>(null)
  const [viewDialogOpen, setViewDialogOpen] = useState(false)
  const [searchInput, setSearchInput] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  const refreshTeklifler = useCallback(
    async (pageNum?: number, size?: number, search?: string) => {
      const p = pageNum ?? page
      const ps = size ?? pageSize
      const s = search !== undefined ? search : searchTerm
      setLoading(true)
      const res = await teklifService.getTeklifler({
        page: p,
        pageSize: ps,
        search: s || undefined,
      })
      if (res.data) {
        setData(res.data.data)
        setTotal(res.data.total)
        setPage(res.data.page)
        setPageSize(res.data.pageSize)
      }
      if (res.error) console.error("Teklifler yüklenemedi:", res.error)
      setLoading(false)
    },
    [page, pageSize, searchTerm]
  )

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearchTerm(searchInput)
      setPage(1)
    }, SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(timeoutId)
  }, [searchInput])

  useEffect(() => {
    refreshTeklifler(page, pageSize, searchTerm)
  }, [page, pageSize, searchTerm, refreshTeklifler])

  const handlePageChange = (newPageIndex: number) => {
    setPage(newPageIndex + 1)
  }

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize)
    setPage(1)
  }

  if (loading && data.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-muted-foreground">Teklifler yükleniyor...</div>
      </div>
    )
  }

  return (
    <>
      <div className="md:hidden px-4 md:px-6">
        <div className="flex items-center justify-center h-96 border rounded-lg bg-muted/20">
          <div className="text-center p-8">
            <h3 className="text-lg font-semibold mb-2">Teklifler</h3>
            <p className="text-muted-foreground">
              Tam arayüzü görmek için daha geniş bir ekran kullanın.
            </p>
          </div>
        </div>
      </div>

      <div className="hidden h-full flex-1 flex-col space-y-6 px-4 md:px-6 md:flex">
        <Card>
          <CardHeader>
            <CardTitle>Teklif Yönetimi</CardTitle>
            <CardDescription>
              Teklifleri görüntüleyin, filtreleyin ve yönetin
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={data}
              columns={columns}
              totalRowCount={total}
              pageIndex={page - 1}
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
              onRefresh={() => refreshTeklifler(page, pageSize, searchTerm)}
              onEditTeklif={(teklif) => {
                setEditingTeklif(teklif)
                setEditDialogOpen(!!teklif)
              }}
              onViewTeklif={(teklif) => {
                setViewingTeklif(teklif)
                setViewDialogOpen(!!teklif)
              }}
              searchValue={searchInput}
              onSearchChange={setSearchInput}
              onClearSearch={() => setSearchInput("")}
            />
          </CardContent>
        </Card>
      </div>

      <TeklifEditDialog
        open={editDialogOpen}
        onOpenChange={(open) => {
          if (!open) {
            setEditDialogOpen(false)
            setTimeout(() => setEditingTeklif(null), 300)
          }
        }}
        teklif={editingTeklif}
        onSuccess={() => {
          setEditDialogOpen(false)
          setEditingTeklif(null)
          refreshTeklifler(page, pageSize, searchTerm)
        }}
      />

      <TeklifPdfPreviewDialog
        open={viewDialogOpen}
        onOpenChange={(open) => {
          if (!open) {
            setViewDialogOpen(false)
            setTimeout(() => setViewingTeklif(null), 300)
          }
        }}
        teklif={viewingTeklif}
      />
    </>
  )
}
