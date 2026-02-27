"use client"

import { useCallback, useEffect, useState } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { urunService, type Urun } from "@/lib/services/urun-service"
import { columns } from "./components/columns"
import { DataTable } from "./components/data-table"
import { UrunEditDialog } from "./components/edit-modal"

const DEFAULT_PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 500

export default function UrunlerPage() {
  const [data, setData] = useState<Urun[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [loading, setLoading] = useState(true)
  const [editingUrun, setEditingUrun] = useState<Urun | null>(null)
  const [searchInput, setSearchInput] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  const refreshUrunler = useCallback(
    async (pageNum?: number, size?: number, search?: string) => {
      const p = pageNum ?? page
      const ps = size ?? pageSize
      const s = search !== undefined ? search : searchTerm
      setLoading(true)
      const res = await urunService.getUrunler({ page: p, pageSize: ps, search: s || undefined })
      if (res.data) {
        setData(res.data.data)
        setTotal(res.data.total)
        setPage(res.data.page)
        setPageSize(res.data.pageSize)
      }
      if (res.error) console.error("Ürünler yüklenemedi:", res.error)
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
      await refreshUrunler(page, pageSize, searchTerm)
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
        <div className="text-muted-foreground">Ürünler yükleniyor...</div>
      </div>
    )
  }

  return (
    <>
      <div className="md:hidden px-4 md:px-6">
        <div className="flex items-center justify-center h-96 border rounded-lg bg-muted/20">
          <div className="text-center p-8">
            <h3 className="text-lg font-semibold mb-2">Ürünler</h3>
            <p className="text-muted-foreground">
              Tam arayüzü görmek için daha geniş bir ekran kullanın.
            </p>
          </div>
        </div>
      </div>

      <div className="hidden h-full flex-1 flex-col space-y-6 px-4 md:px-6 md:flex">
        <Card>
          <CardHeader>
            <CardTitle>Ürün Yönetimi</CardTitle>
            <CardDescription>
              Ürünleri görüntüleyin, arayın ve yönetin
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
              onRefresh={() => refreshUrunler(page, pageSize, searchTerm)}
              onEditUrun={setEditingUrun}
              searchValue={searchInput}
              onSearchChange={setSearchInput}
              onClearSearch={() => setSearchInput("")}
            />
          </CardContent>
        </Card>
      </div>

      <UrunEditDialog
        open={!!editingUrun}
        onOpenChange={(open) => !open && setEditingUrun(null)}
        urun={editingUrun}
        onSuccess={() => {
          setEditingUrun(null)
          refreshUrunler(page, pageSize, searchTerm)
        }}
      />
    </>
  )
}

