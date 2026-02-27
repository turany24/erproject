"use client"

import { useEffect, useState } from "react"
import { Pencil, Trash2, ChevronLeft, ChevronRight, Plus } from "lucide-react"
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
import { SearchableFirmaSelect } from "@/components/ui/searchable-firma-select"
import { SearchableUrunSelect } from "@/components/ui/searchable-urun-select"
import { teklifService } from "@/lib/services/teklif-service"
import type { Teklif } from "@/lib/services/teklif-service"
import { notify } from "@/lib/notifications"
import {
  teklifUpdateSchema,
  type TeklifUpdateFormData,
} from "@/lib/validation/schemas/teklif-schema"

const TUR_OPTIONS = [
  { value: "KIRALAMA", label: "Kiralama" },
  { value: "SATIS", label: "Satış" },
  { value: "GERI_ALISLI_SATIS", label: "Geri Alışlı Satış" },
] as const

const DURUM_OPTIONS = [
  { value: "TASLAK", label: "Taslak" },
  { value: "GONDERILDI", label: "Gönderildi" },
  { value: "ONAYLANDI", label: "Onaylandı" },
  { value: "REDDEDILDI", label: "Reddedildi" },
] as const

const defaultUrunRow = {
  urunId: 0,
  miktar: 1,
  aylikKiraUcreti: undefined as number | undefined,
  satisBirimUcreti: undefined as number | undefined,
  iscilikBirimUcreti: undefined as number | undefined,
  geriAlisBedeli: undefined as number | undefined,
}

const emptyFormValues: TeklifUpdateFormData = {
  tur: "KIRALAMA",
  durum: "TASLAK",
  tarihi: undefined,
  gecerlilikTarihi: undefined,
  teklifSuresi: undefined,
  hasarliUrunBedeli: undefined,
  teminatBedeli: undefined,
  nakitYuzdesi: undefined,
  cekVadeleri: "",
  teklifNotu: "",
  urunleri: [],
}

function teklifToFormValues(teklif: Teklif): TeklifUpdateFormData {
  return {
    tur: (teklif.tur as TeklifUpdateFormData["tur"]) ?? "KIRALAMA",
    durum: (teklif.durum as TeklifUpdateFormData["durum"]) ?? "TASLAK",
    tarihi: teklif.tarihi ? new Date(teklif.tarihi) : undefined,
    gecerlilikTarihi: teklif.gecerlilikTarihi
      ? new Date(teklif.gecerlilikTarihi)
      : undefined,
    teklifSuresi: teklif.teklifSuresi ?? undefined,
    hasarliUrunBedeli: teklif.hasarliUrunBedeli ?? undefined,
    teminatBedeli: teklif.teminatBedeli ?? undefined,
    nakitYuzdesi: teklif.nakitYuzdesi ?? undefined,
    cekVadeleri: teklif.cekVadeleri ?? "",
    teklifNotu: teklif.teklifNotu ?? "",
    urunleri:
      teklif.urunleri?.map((u) => ({
        urunId: u.urunId,
        miktar: u.miktar,
        aylikKiraUcreti: u.aylikKiraUcreti ?? undefined,
        satisBirimUcreti: u.satisBirimUcreti ?? undefined,
        iscilikBirimUcreti: u.iscilikBirimUcreti ?? undefined,
        geriAlisBedeli: u.geriAlisBedeli ?? undefined,
      })) ?? [],
  }
}

interface TeklifEditDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  teklif: Teklif | null
  onSuccess?: () => void
}

export function TeklifEditDialog({
  open,
  onOpenChange,
  teklif,
  onSuccess,
}: TeklifEditDialogProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<TeklifUpdateFormData>({
    resolver: zodResolver(teklifUpdateSchema) as Resolver<TeklifUpdateFormData>,
    defaultValues: emptyFormValues,
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "urunleri",
  })

  const tur = form.watch("tur")
  const nakitYuzdesi = form.watch("nakitYuzdesi")

  useEffect(() => {
    if (open && teklif) {
      const formValues = teklifToFormValues(teklif)
      form.reset(formValues)
      setStep(1)
      setApiError(null)
    }
  }, [open, teklif, form])

  const isSubmitting = form.formState.isSubmitting

  async function handleNext(e?: React.MouseEvent<HTMLButtonElement>) {
    e?.preventDefault()
    e?.stopPropagation()

    const fields: (keyof TeklifUpdateFormData)[] = [
      "tur",
      "durum",
      "tarihi",
      "gecerlilikTarihi",
    ]
    if (form.getValues("tur") === "KIRALAMA") fields.push("teklifSuresi")
    const valid = await form.trigger(fields)
    if (!valid) return
    setStep(2)
  }

  async function onSubmit(data: TeklifUpdateFormData) {
    if (!teklif) return
    setApiError(null)

    const payload = {
      tur: data.tur,
      durum: data.durum,
      tarihi:
        data.tarihi instanceof Date
          ? data.tarihi.toISOString()
          : data.tarihi
            ? String(data.tarihi)
            : undefined,
      gecerlilikTarihi:
        data.gecerlilikTarihi instanceof Date
          ? data.gecerlilikTarihi.toISOString()
          : data.gecerlilikTarihi
            ? String(data.gecerlilikTarihi)
            : undefined,
      teklifSuresi: data.teklifSuresi ?? null,
      hasarliUrunBedeli: data.hasarliUrunBedeli ?? null,
      teminatBedeli: data.teminatBedeli ?? null,
      nakitYuzdesi: data.nakitYuzdesi ?? null,
      cekVadeleri: data.cekVadeleri?.trim() || null,
      teklifNotu: data.teklifNotu?.trim() || null,
      urunleri: (data.urunleri ?? []).map((u) => ({
        urunId: u.urunId,
        miktar: u.miktar,
        aylikKiraUcreti: u.aylikKiraUcreti ?? null,
        satisBirimUcreti: u.satisBirimUcreti ?? null,
        iscilikBirimUcreti: u.iscilikBirimUcreti ?? null,
        geriAlisBedeli: u.geriAlisBedeli ?? null,
      })),
    }

    const res = await teklifService.updateTeklif(teklif.id, payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Teklif güncellenemedi", res.error)
      return
    }
    form.reset(emptyFormValues)
    setStep(1)
    onOpenChange(false)
    onSuccess?.()
    notify.success("Teklif başarıyla güncellendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) {
      setApiError(null)
      setStep(1)
    }
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[525px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Teklif Düzenle</DialogTitle>
          <DialogDescription>
            {step === 1
              ? ""
              : ""}
          </DialogDescription>
        </DialogHeader>

        {teklif && (
          <Form {...form}>
            <form
              onSubmit={(e) => {
                if (step === 1) {
                  e.preventDefault()
                  e.stopPropagation()
                  handleNext(e as any)
                  return
                }
                form.handleSubmit(onSubmit)(e)
              }}
              className="space-y-4"
            >
              {/* ════════════════ STEP 1 ════════════════ */}
              {step === 1 && (
                <>
                  {/* Firma (salt okunur - düzenlemede değiştirilemez) */}
                  <FormItem>
                    <FormLabel>Firma</FormLabel>
                    <FormControl>
                      <SearchableFirmaSelect
                        value={teklif.firmaId ?? null}
                        onChange={() => {}}
                        disabled
                        placeholder="Firma seçiniz"
                        searchPlaceholder="Firma ara..."
                        emptyText="Firma bulunamadı."
                        minSearchLength={3}
                      />
                    </FormControl>
                  </FormItem>

                  {/* Teklif Türü & Durum */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="tur"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teklif Türü *</FormLabel>
                          <FormControl>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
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
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <SelectTrigger className="w-full cursor-pointer">
                                <SelectValue placeholder="Durum seçiniz" />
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

                  {/* Teklif Tarihi & Geçerlilik Tarihi */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="tarihi"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teklif Tarihi *</FormLabel>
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
                              placeholder="Teklif tarihini seçin"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="gecerlilikTarihi"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Geçerlilik Tarihi *</FormLabel>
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
                              placeholder="Geçerlilik tarihini seçin"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Kira Süresi (Kiralama türünde zorunlu) */}
                  <FormField
                    control={form.control}
                    name="teklifSuresi"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Kira Süresi (gün){tur === "KIRALAMA" ? " *" : ""}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={tur === "KIRALAMA" ? 1 : 0}
                            placeholder={tur === "KIRALAMA" ? "Zorunlu" : "Opsiyonel"}
                            value={field.value ?? ""}
                            onChange={(e) =>
                              field.onChange(
                                e.target.value === ""
                                  ? undefined
                                  : Number(e.target.value)
                              )
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Hasarlı Ürün Bedeli & Teminat Bedeli */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="hasarliUrunBedeli"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Hasarlı Ürün Birim Bedeli</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min={0}
                              step={0.01}
                              placeholder="Opsiyonel"
                              value={field.value ?? ""}
                              onChange={(e) =>
                                field.onChange(
                                  e.target.value === ""
                                    ? undefined
                                    : Number(e.target.value)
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
                          <FormLabel>Teminat Birim Bedeli</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min={0}
                              step={0.01}
                              placeholder="Opsiyonel"
                              value={field.value ?? ""}
                              onChange={(e) =>
                                field.onChange(
                                  e.target.value === ""
                                    ? undefined
                                    : Number(e.target.value)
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
                                  e.target.value === ""
                                    ? undefined
                                    : Number(e.target.value)
                                field.onChange(value)
                                // Nakit yüzdesi 100 ise çek vadelerini temizle
                                if (value === 100) {
                                  form.setValue("cekVadeleri", "")
                                }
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

                  {/* Teklif Notu */}
                  <FormField
                    control={form.control}
                    name="teklifNotu"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Teklif Notu</FormLabel>
                        <FormControl>
                          <Input placeholder="Opsiyonel" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              {/* ════════════════ STEP 2 ════════════════ */}
              {step === 2 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <FormLabel>Ürünler</FormLabel>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => append({ ...defaultUrunRow })}
                      className="cursor-pointer"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Ürün Ekle
                    </Button>
                  </div>

                  {fields.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      Henüz ürün eklenmedi. Ürün eklemek için yukarıdaki butona
                      tıklayın.
                    </p>
                  )}

                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className="border rounded-lg p-4 space-y-3 bg-muted/30"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Ürün {index + 1}</span>
                        {index > 0 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => remove(index)}
                            className="cursor-pointer text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>

                      {tur === "KIRALAMA" ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 min-w-0">
                          <FormField
                            control={form.control}
                            name={`urunleri.${index}.urunId`}
                            render={({ field }) => (
                              <FormItem className="min-w-0">
                                <FormLabel>Ürün *</FormLabel>
                                <SearchableUrunSelect
                                  value={field.value ?? null}
                                  onChange={(val) => field.onChange(val ?? 0)}
                                  placeholder="Ürün seçiniz"
                                  searchPlaceholder="Ürün ara..."
                                  emptyText="Ürün bulunamadı."
                                />
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`urunleri.${index}.miktar`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Miktar *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    min={1}
                                    placeholder="Miktar"
                                    value={field.value ?? ""}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value === ""
                                          ? undefined
                                          : Number(e.target.value)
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
                            name={`urunleri.${index}.aylikKiraUcreti`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Kira Ücreti *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    min={0}
                                    step={0.01}
                                    placeholder="Zorunlu"
                                    value={field.value ?? ""}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value === ""
                                          ? undefined
                                          : Number(e.target.value)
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
                            name={`urunleri.${index}.iscilikBirimUcreti`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>İşçilik Ücreti</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    min={0}
                                    step={0.01}
                                    placeholder="Opsiyonel"
                                    value={field.value ?? ""}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value === ""
                                          ? undefined
                                          : Number(e.target.value)
                                      )
                                    }
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      ) : tur === "SATIS" ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 min-w-0">
                          <FormField
                            control={form.control}
                            name={`urunleri.${index}.urunId`}
                            render={({ field }) => (
                              <FormItem className="min-w-0">
                                <FormLabel>Ürün *</FormLabel>
                                <SearchableUrunSelect
                                  value={field.value ?? null}
                                  onChange={(val) => field.onChange(val ?? 0)}
                                  placeholder="Ürün seçiniz"
                                  searchPlaceholder="Ürün ara..."
                                  emptyText="Ürün bulunamadı."
                                />
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`urunleri.${index}.miktar`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Miktar *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    min={1}
                                    placeholder="Miktar"
                                    value={field.value ?? ""}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value === ""
                                          ? undefined
                                          : Number(e.target.value)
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
                            name={`urunleri.${index}.satisBirimUcreti`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Satış Ücreti *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    min={0}
                                    step={0.01}
                                    placeholder="Zorunlu"
                                    value={field.value ?? ""}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value === ""
                                          ? undefined
                                          : Number(e.target.value)
                                      )
                                    }
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 min-w-0">
                            <FormField
                              control={form.control}
                              name={`urunleri.${index}.urunId`}
                              render={({ field }) => (
                                <FormItem className="min-w-0">
                                  <FormLabel>Ürün *</FormLabel>
                                  <SearchableUrunSelect
                                    value={field.value ?? null}
                                    onChange={(val) => field.onChange(val ?? 0)}
                                    placeholder="Ürün seçiniz"
                                    searchPlaceholder="Ürün ara..."
                                    emptyText="Ürün bulunamadı."
                                  />
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name={`urunleri.${index}.miktar`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Miktar *</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      min={1}
                                      placeholder="Miktar"
                                      value={field.value ?? ""}
                                      onChange={(e) =>
                                        field.onChange(
                                          e.target.value === ""
                                            ? undefined
                                            : Number(e.target.value)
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
                              name={`urunleri.${index}.aylikKiraUcreti`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Aylık Kira Ücreti *</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      min={0}
                                      step={0.01}
                                      placeholder="Zorunlu"
                                      value={field.value ?? ""}
                                      onChange={(e) =>
                                        field.onChange(
                                          e.target.value === ""
                                            ? undefined
                                            : Number(e.target.value)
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
                              name={`urunleri.${index}.satisBirimUcreti`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Satış Ücreti *</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      min={0}
                                      step={0.01}
                                      placeholder="Zorunlu"
                                      value={field.value ?? ""}
                                      onChange={(e) =>
                                        field.onChange(
                                          e.target.value === ""
                                            ? undefined
                                            : Number(e.target.value)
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
                              name={`urunleri.${index}.geriAlisBedeli`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Geri Alış Birim Ücreti *</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      min={0}
                                      step={0.01}
                                      placeholder="Zorunlu"
                                      value={field.value ?? ""}
                                      onChange={(e) =>
                                        field.onChange(
                                          e.target.value === ""
                                            ? undefined
                                            : Number(e.target.value)
                                        )
                                      }
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {apiError && (
                <p className="text-sm text-destructive">{apiError}</p>
              )}

              {/* ── Footer Buttons ── */}
              <div className="flex justify-between pt-4">
                {step === 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleOpenChange(false)}
                    className="cursor-pointer"
                  >
                    İptal
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Geri
                  </Button>
                )}

                {step === 1 ? (
                  <Button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleNext(e)
                    }}
                    className="cursor-pointer"
                  >
                    İlerle
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <Pencil className="w-4 h-4 mr-2" />
                    {isSubmitting ? "Kaydediliyor..." : "Değişiklikleri Kaydet"}
                  </Button>
                )}
              </div>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  )
}
