"use client"

import { useEffect, useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { useForm, type Resolver, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { DatePicker } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SearchableUrunSelect } from "@/components/ui/searchable-urun-select"
import { sozlesmeService } from "@/lib/services/sozlesme-service"
import type { Sozlesme } from "@/lib/services/sozlesme-service"
import { notify } from "@/lib/notifications"
import {
  sozlesmeUpdateSchema,
  type SozlesmeUpdateFormData,
} from "@/lib/validation/schemas/sozlesme-schema"

const TUR_OPTIONS = [
  { value: "KIRALAMA", label: "Kiralama" },
  { value: "SATIS", label: "Satış" },
  { value: "GERI_ALISLI_SATIS", label: "Geri Alışlı Satış" },
] as const

const DURUM_OPTIONS = [
  { value: "TASLAK", label: "Taslak" },
  { value: "AKTIF", label: "Aktif" },
  { value: "BITMIS", label: "Bitti" },
] as const

const defaultUrunRow = {
  urunId: 0,
  miktar: 1,
  iscilikUygula: false,
}

const emptyFormValues: SozlesmeUpdateFormData = {
  tur: "KIRALAMA",
  durum: "TASLAK",
  tarihi: undefined,
  baslagicTarihi: undefined,
  bitisTarihi: undefined,
  projeAdresi: "",
  sozlesmeSuresi: undefined,
  kiraUzamaYuzdesi: undefined,
  aylikKiraUcreti: undefined,
  hasarliUrunBedeli: undefined,
  teminatBedeli: undefined,
  iscilikBirimUcreti: undefined,
  geriAlisBedeli: undefined,
  satisBirimUcreti: undefined,
  nakitYuzdesi: undefined,
  cekVadeleri: "",
  urunleri: [],
  odemePlani: [],
}

function sozlesmeToFormValues(sozlesme: Sozlesme): SozlesmeUpdateFormData {
  return {
    tur: (sozlesme.tur as SozlesmeUpdateFormData["tur"]) ?? "KIRALAMA",
    durum: (sozlesme.durum as SozlesmeUpdateFormData["durum"]) ?? "TASLAK",
    tarihi: sozlesme.tarihi ? new Date(sozlesme.tarihi) : undefined,
    baslagicTarihi: sozlesme.baslagicTarihi
      ? new Date(sozlesme.baslagicTarihi)
      : undefined,
    bitisTarihi: sozlesme.bitisTarihi
      ? new Date(sozlesme.bitisTarihi)
      : undefined,
    projeAdresi: sozlesme.projeAdresi ?? "",
    sozlesmeSuresi: sozlesme.sozlesmeSuresi ?? undefined,
    kiraUzamaYuzdesi: sozlesme.kiraUzamaYuzdesi ?? undefined,
    aylikKiraUcreti: sozlesme.aylikKiraUcreti ?? undefined,
    hasarliUrunBedeli: sozlesme.hasarliUrunBedeli ?? undefined,
    teminatBedeli: sozlesme.teminatBedeli ?? undefined,
    iscilikBirimUcreti: sozlesme.iscilikBirimUcreti ?? undefined,
    geriAlisBedeli: sozlesme.geriAlisBedeli ?? undefined,
    satisBirimUcreti: sozlesme.satisBirimUcreti ?? undefined,
    nakitYuzdesi: sozlesme.nakitYuzdesi ?? undefined,
    cekVadeleri: sozlesme.cekVadeleri ?? "",
    urunleri:
      sozlesme.urunleri?.map((u) => ({
        urunId: u.urunId,
        miktar: u.miktar,
        iscilikUygula: u.iscilikUygula ?? false,
      })) ?? [],
    odemePlani: [],
  }
}

interface SozlesmeEditDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  sozlesme: Sozlesme | null
  onSuccess?: () => void
}

export function SozlesmeEditDialog({
  open,
  onOpenChange,
  sozlesme,
  onSuccess,
}: SozlesmeEditDialogProps) {
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<SozlesmeUpdateFormData>({
    resolver: zodResolver(sozlesmeUpdateSchema) as Resolver<SozlesmeUpdateFormData>,
    defaultValues: emptyFormValues,
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "urunleri",
  })

  const nakitYuzdesi = form.watch("nakitYuzdesi")

  useEffect(() => {
    if (open && sozlesme) {
      form.reset(sozlesmeToFormValues(sozlesme))
      setApiError(null)
    }
  }, [open, sozlesme, form])

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: SozlesmeUpdateFormData) {
    if (!sozlesme) return
    setApiError(null)

    const payload = {
      tur: data.tur,
      durum: data.durum,
      tarihi:
        data.tarihi instanceof Date
          ? data.tarihi.toISOString()
          : data.tarihi
            ? new Date(data.tarihi as string).toISOString()
            : undefined,
      baslagicTarihi:
        data.baslagicTarihi instanceof Date
          ? data.baslagicTarihi.toISOString()
          : data.baslagicTarihi
            ? new Date(data.baslagicTarihi as string).toISOString()
            : null,
      bitisTarihi:
        data.bitisTarihi instanceof Date
          ? data.bitisTarihi.toISOString()
          : data.bitisTarihi
            ? new Date(data.bitisTarihi as string).toISOString()
            : null,
      projeAdresi: data.projeAdresi?.trim(),
      sozlesmeSuresi: data.sozlesmeSuresi ?? null,
      kiraUzamaYuzdesi: data.kiraUzamaYuzdesi ?? null,
      aylikKiraUcreti: data.aylikKiraUcreti ?? null,
      hasarliUrunBedeli: data.hasarliUrunBedeli ?? null,
      teminatBedeli: data.teminatBedeli ?? null,
      iscilikBirimUcreti: data.iscilikBirimUcreti ?? null,
      geriAlisBedeli: data.geriAlisBedeli ?? null,
      satisBirimUcreti: data.satisBirimUcreti ?? null,
      nakitYuzdesi: data.nakitYuzdesi ?? null,
      cekVadeleri: data.cekVadeleri?.trim() || null,
      urunleri: (data.urunleri ?? []).map((u) => ({
        urunId: u.urunId,
        miktar: u.miktar,
        iscilikUygula: u.iscilikUygula ?? false,
      })),
      odemePlani: data.odemePlani ?? [],
    }

    const res = await sozlesmeService.updateSozlesme(sozlesme.id, payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Sözleşme güncellenemedi", res.error)
      return
    }
    onOpenChange(false)
    onSuccess?.()
    notify.success("Sözleşme başarıyla güncellendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) setApiError(null)
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Sözleşme Düzenle</DialogTitle>
          <DialogDescription>
            Sözleşme bilgilerini güncelleyin. Sözleşme no değiştirilemez.
          </DialogDescription>
        </DialogHeader>

        {sozlesme && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="tur"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tür *</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className="w-full cursor-pointer">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {TUR_OPTIONS.map((o) => (
                              <SelectItem
                                key={o.value}
                                value={o.value}
                                className="cursor-pointer"
                              >
                                {o.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="durum"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Durum *</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className="w-full cursor-pointer">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {DURUM_OPTIONS.map((o) => (
                              <SelectItem
                                key={o.value}
                                value={o.value}
                                className="cursor-pointer"
                              >
                                {o.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="tarihi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sözleşme Tarihi *</FormLabel>
                    <FormControl>
                      <DatePicker
                        value={
                          field.value instanceof Date
                            ? field.value
                            : field.value
                              ? new Date(field.value as string)
                              : undefined
                        }
                        onChange={field.onChange}
                        placeholder="Tarih seçin"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="baslagicTarihi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Başlangıç Tarihi</FormLabel>
                      <FormControl>
                        <DatePicker
                          value={
                            field.value instanceof Date
                              ? field.value
                              : field.value
                                ? new Date(field.value as string)
                                : undefined
                          }
                          onChange={field.onChange}
                          placeholder="Opsiyonel"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bitisTarihi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bitiş Tarihi</FormLabel>
                      <FormControl>
                        <DatePicker
                          value={
                            field.value instanceof Date
                              ? field.value
                              : field.value
                                ? new Date(field.value as string)
                                : undefined
                          }
                          onChange={field.onChange}
                          placeholder="Opsiyonel"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="projeAdresi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Proje Adresi *</FormLabel>
                    <FormControl>
                      <Input placeholder="Proje adresi" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="sozlesmeSuresi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sözleşme Süresi (gün)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          placeholder="Opsiyonel"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(
                              e.target.value === "" ? undefined : Number(e.target.value)
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="aylikKiraUcreti"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Aylık Kira Ücreti</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          step={0.01}
                          placeholder="Opsiyonel"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(
                              e.target.value === "" ? undefined : Number(e.target.value)
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="hasarliUrunBedeli"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hasarlı Ürün Bedeli</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          step={0.01}
                          placeholder="Opsiyonel"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(
                              e.target.value === "" ? undefined : Number(e.target.value)
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="teminatBedeli"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teminat Bedeli</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          step={0.01}
                          placeholder="Opsiyonel"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(
                              e.target.value === "" ? undefined : Number(e.target.value)
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Nakit Yüzdesi & Çek Vadeleri */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="nakitYuzdesi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ödeme Nakit Yüzdesi (%)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          step={0.01}
                          placeholder="Opsiyonel"
                          value={field.value ?? ""}
                          onChange={(e) => {
                            const value =
                              e.target.value === "" ? undefined : Number(e.target.value)
                            field.onChange(value)
                            if (value === 100) form.setValue("cekVadeleri", "")
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="cekVadeleri"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ödeme Çek Vadeleri</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Örn: 30-60-90 gün"
                          disabled={nakitYuzdesi === 100}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-2">
                  <FormLabel>Sözleşme Ürünleri</FormLabel>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="cursor-pointer"
                    onClick={() => append({ ...defaultUrunRow })}
                  >
                    <Plus className="h-4 w-4" />
                    Ürün Ekle
                  </Button>
                </div>
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex flex-wrap items-end gap-2 py-2 border-b last:border-0"
                  >
                    <FormField
                      control={form.control}
                      name={`urunleri.${index}.urunId`}
                      render={({ field: f }) => (
                        <FormItem className="flex-1 min-w-[120px]">
                          <FormLabel className="text-xs">Ürün</FormLabel>
                          <FormControl>
                            <SearchableUrunSelect
                              value={f.value || null}
                              onChange={(val) => f.onChange(val ?? 0)}
                              onBlur={f.onBlur}
                              placeholder="Ürün seçin"
                              minSearchLength={1}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`urunleri.${index}.miktar`}
                      render={({ field: f }) => (
                        <FormItem className="w-20">
                          <FormLabel className="text-xs">Miktar</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min={1}
                              value={f.value}
                              onChange={(e) =>
                                f.onChange(Number(e.target.value) || 1)
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`urunleri.${index}.iscilikUygula`}
                      render={({ field: f }) => (
                        <FormItem className="flex items-center gap-2 space-y-0">
                          <FormControl>
                            <input
                              type="checkbox"
                              checked={f.value}
                              onChange={(e) => f.onChange(e.target.checked)}
                              className="cursor-pointer"
                            />
                          </FormControl>
                          <FormLabel className="text-xs !mt-0 cursor-pointer">
                            İşçilik
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="cursor-pointer text-destructive"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {apiError && (
                <p className="text-sm text-destructive">{apiError}</p>
              )}

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenChange(false)}
                  className="cursor-pointer"
                >
                  İptal
                </Button>
                <Button
                  type="submit"
                  className="cursor-pointer"
                  disabled={isSubmitting}
                >
                  <Pencil className="w-4 h-4 mr-2" />
                  {isSubmitting ? "Kaydediliyor..." : "Değişiklikleri Kaydet"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  )
}
