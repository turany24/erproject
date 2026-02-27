"use client"

import { useCallback, useEffect, useState } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { firmaService, type Firma } from "@/lib/services/firma-service"
import { columns } from "./components/columns"
import { DataTable } from "./components/data-table"
import { FirmaEditDialog } from "./components/edit-modal"

const DEFAULT_PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 500

export default function FirmalarPage() {
  const [data, setData] = useState<Firma[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [loading, setLoading] = useState(true)
  const [editingFirma, setEditingFirma] = useState<Firma | null>(null)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [searchInput, setSearchInput] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  const refreshFirmalar = useCallback(
    async (pageNum?: number, size?: number, search?: string) => {
      const p = pageNum ?? page
      const ps = size ?? pageSize
      const s = search !== undefined ? search : searchTerm
      setLoading(true)
      const res = await firmaService.getFirmalar({ page: p, pageSize: ps, search: s || undefined })
      if (res.data) {
        setData(res.data.data)
        setTotal(res.data.total)
        setPage(res.data.page)
        setPageSize(res.data.pageSize)
      }
      if (res.error) console.error("Firmalar yüklenemedi:", res.error)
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
    const load = async () => {
      if (searchTerm !== searchInput) return
      await refreshFirmalar(page, pageSize, searchTerm)
    }
    load()
  }, [page, pageSize, searchTerm])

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
        <div className="text-muted-foreground">Firmalar yükleniyor...</div>
      </div>
    )
  }

  return (
    <>
      <div className="md:hidden px-4 md:px-6">
        <div className="flex items-center justify-center h-96 border rounded-lg bg-muted/20">
          <div className="text-center p-8">
            <h3 className="text-lg font-semibold mb-2">Firmalar</h3>
            <p className="text-muted-foreground">
              Tam arayüzü görmek için daha geniş bir ekran kullanın.
            </p>
          </div>
        </div>
      </div>

      <div className="hidden h-full flex-1 flex-col space-y-6 px-4 md:px-6 md:flex">
        <Card>
          <CardHeader>
            <CardTitle>Firma Yönetimi</CardTitle>
            <CardDescription>
              Firmaları görüntüleyin, filtreleyin ve yönetin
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
              onRefresh={() => refreshFirmalar(page, pageSize, searchTerm)}
              onEditFirma={(firma) => {
                setEditingFirma(firma)
                setEditDialogOpen(!!firma)
              }}
              searchValue={searchInput}
              onSearchChange={setSearchInput}
              onClearSearch={() => setSearchInput("")}
            />
          </CardContent>
        </Card>
      </div>

      <FirmaEditDialog
        open={editDialogOpen}
        onOpenChange={(open) => {
          if (!open) {
            setEditDialogOpen(false)
            setTimeout(() => setEditingFirma(null), 300)
          }
        }}
        firma={editingFirma}
        onSuccess={() => {
          setEditDialogOpen(false)
          setEditingFirma(null)
          refreshFirmalar(page, pageSize, searchTerm)
        }}
      />
    </>
  )
}
