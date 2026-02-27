"use client"

import * as React from "react"
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheckBig,
  EllipsisVertical,
  GripVertical,
  Columns2,
  TrendingUp,
  User,
} from "lucide-react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type Row,
  type SortingState,
  useReactTable,
  type VisibilityState,
} from "@tanstack/react-table"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import type { Musteri } from "@/lib/services/firma-service"
import { useIsMobile } from "@/hooks/use-mobile"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

function DragHandle({ id }: { id: string | number }) {
  const { attributes, listeners } = useSortable({ id })
  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="text-muted-foreground size-7 hover:bg-transparent cursor-move"
    >
      <GripVertical className="text-muted-foreground size-3" />
      <span className="sr-only">Sırala</span>
    </Button>
  )
}

function createColumns(
  onEditMusteri: (m: Musteri) => void,
  onDeleteMusteri: (m: Musteri) => void
): ColumnDef<Musteri>[] {
  return [
    {
      id: "drag",
      header: () => null,
      cell: ({ row }) => <DragHandle id={row.id} />,
    },
    {
      id: "select",
      header: ({ table }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Hepsini seç"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Satırı seç"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "adSoyad",
      header: "Ad Soyad",
      cell: ({ row }) => <TableCellViewer item={row.original} />,
      enableHiding: false,
    },
    {
      accessorKey: "gorev",
      header: "Görev",
      cell: ({ row }) => (
        <div className="w-32">
          <Badge variant="outline" className="text-muted-foreground px-1.5 font-normal">
            {row.original.gorev || "Belirtilmemiş"}
          </Badge>
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "E-posta",
      cell: ({ row }) => <span className="text-sm">{row.original.email || "-"}</span>,
    },
    {
      accessorKey: "telefon",
      header: "Telefon",
      cell: ({ row }) => <span className="text-sm">{row.original.telefon || "-"}</span>,
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="text-muted-foreground flex size-8 cursor-pointer" size="icon">
              <EllipsisVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[160px]">
            <DropdownMenuItem className="cursor-pointer" onClick={() => onEditMusteri(row.original)}>
              Düzenle
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer text-destructive focus:text-destructive"
              onClick={() => onDeleteMusteri(row.original)}
            >
              Sil
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]
}

function DraggableRow({ row }: { row: Row<Musteri> }) {
  const rowId = row.id
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: rowId,
  })

  return (
    <TableRow
      data-state={row.getIsSelected() && "selected"}
      data-dragging={isDragging}
      ref={setNodeRef}
      className="relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80"
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition,
      }}
    >
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  )
}

export function DataTable({
  data: initialData = [],
  pastPerformanceData = [],
  keyPersonnelData = [],
  focusDocumentsData = [],
  onEditMusteri,
  onDeleteMusteri,
  toolbarContent,
}: {
  data: Musteri[]
  pastPerformanceData?: any[]
  keyPersonnelData?: any[]
  focusDocumentsData?: any[]
  onEditMusteri?: (m: Musteri) => void
  onDeleteMusteri?: (m: Musteri) => void
  toolbarContent?: React.ReactNode
}) {
  const [data, setData] = React.useState(() => initialData)
  React.useEffect(() => {
    setData(initialData)
  }, [initialData])
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pagination, setPagination] = React.useState({ pageIndex: 0, pageSize: 10 })

  const columns = React.useMemo(
    () => createColumns(onEditMusteri ?? (() => {}), onDeleteMusteri ?? (() => {})),
    [onEditMusteri, onDeleteMusteri]
  )

  const sensors = useSensors(useSensor(MouseSensor), useSensor(TouchSensor), useSensor(KeyboardSensor))
  const sortableId = React.useId()

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnVisibility, rowSelection, columnFilters, pagination },
    getRowId: (row, index) => row.id != null ? String(row.id) : `row-${index}`,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (active && over && active.id !== over.id) {
      setData((prev) => {
        const toRowId = (item: Musteri, index: number) =>
          item.id != null ? String(item.id) : `row-${index}`
        const oldIndex = prev.findIndex((item, i) => toRowId(item, i) === active.id)
        const newIndex = prev.findIndex((item, i) => toRowId(item, i) === over.id)
        if (oldIndex === -1 || newIndex === -1) return prev
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  const TableLayout = ({ currentTable, currentData, onDragEnd }: any) => (
    <>
      <div className="overflow-hidden rounded-lg border">
        <DndContext
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis]}
          onDragEnd={onDragEnd}
          sensors={sensors}
          id={sortableId}
        >
          <Table>
            <TableHeader className="bg-muted sticky top-0 z-10">
              {currentTable.getHeaderGroups().map((headerGroup: any) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header: any) => (
                    <TableHead key={header.id}>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {currentTable.getRowModel().rows?.length ? (
                <SortableContext items={currentTable.getRowModel().rows.map((r: { id: string }) => r.id)} strategy={verticalListSortingStrategy}>
                  {currentTable.getRowModel().rows.map((row: any) => (
                    <DraggableRow key={row.id} row={row} />
                  ))}
                </SortableContext>
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">Sonuç bulunamadı.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </DndContext>
      </div>
      <div className="flex items-center justify-between px-4 py-4">
        <div className="text-muted-foreground text-sm">
          {currentTable.getFilteredSelectedRowModel().rows.length} / {currentTable.getFilteredRowModel().rows.length} satır seçildi.
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" size="icon" onClick={() => currentTable.previousPage()} disabled={!currentTable.getCanPreviousPage()}><ChevronLeft /></Button>
           <Button variant="outline" size="icon" onClick={() => currentTable.nextPage()} disabled={!currentTable.getCanNextPage()}><ChevronRight /></Button>
        </div>
      </div>
    </>
  )

  return (
    <Tabs defaultValue="musteriler" className="w-full flex-col justify-start gap-6">
      <div className="flex items-center justify-between px-4 lg:px-6 flex-wrap gap-3">
        <TabsList>
          <TabsTrigger value="musteriler" className="cursor-pointer">
            Müşteriler
          </TabsTrigger>
          <TabsTrigger value="diger" className="cursor-pointer">Diğer Bilgiler</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-2">
          {toolbarContent}
        </div>
      </div>
      
      <TabsContent value="musteriler" className="px-4 lg:px-6">
        <TableLayout currentTable={table} currentData={data} onDragEnd={handleDragEnd} />
      </TabsContent>
      
      <TabsContent value="diger" className="px-4 lg:px-6">
        <div className="rounded-lg border border-dashed p-20 text-center text-muted-foreground">
          Gelecekte eklenecek içerik alanı.
        </div>
      </TabsContent>
    </Tabs>
  )
}

function TableCellViewer({ item }: { item: Musteri }) {
  const isMobile = useIsMobile()
  return (
    <Drawer direction={isMobile ? "bottom" : "right"}>
      <DrawerTrigger asChild>
        <Button variant="link" className="text-foreground w-fit px-0 text-left cursor-pointer font-medium">
          {item.adSoyad}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{item.adSoyad}</DrawerTitle>
          <DrawerDescription>Müşteri detay bilgilerini görüntüle ve düzenle.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 space-y-4">
            <div className="grid gap-2">
                <Label>Görev / Pozisyon</Label>
                <Input defaultValue={item.gorev || ""} />
            </div>
            <div className="grid gap-2">
                <Label>E-posta</Label>
                <Input defaultValue={item.email || ""} />
            </div>
            <div className="grid gap-2">
                <Label>Telefon</Label>
                <Input defaultValue={item.telefon || ""} />
            </div>
        </div>
        <DrawerFooter>
          <Button>Değişiklikleri Kaydet</Button>
          <DrawerClose asChild><Button variant="outline">Kapat</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}