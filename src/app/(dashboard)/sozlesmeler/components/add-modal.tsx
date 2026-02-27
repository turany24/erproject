"use client"

import { useState } from "react"
import { Plus, Trash2, ChevronLeft, ChevronRight } from "lucide-react"
import { useForm, type Resolver, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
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
import { sozlesmeService } from "@/lib/services/sozlesme-service"
import { notify } from "@/lib/notifications"
import {
  sozlesmeCreateSchema,
  type SozlesmeCreateFormData,
} from "@/lib/validation/schemas/sozlesme-schema"

const TUR_OPTIONS = [
  { value: "KIRALAMA", label: "Kiralama" },
  { value: "SATIS", label: "Satış" },
  { value: "GERI_ALISLI_SATIS", label: "Geri Alışlı Satış" },
] as const

const defaultUrunRow = {
  urunId: 0,
  miktar: 1,
  iscilikUygula: false,
}

const defaultValues: SozlesmeCreateFormData = {
  firmaId: 0,
  tur: "KIRALAMA",
  durum: "TASLAK",
  tarihi: new Date(),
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
  urunleri: [{ ...defaultUrunRow }],
  odemePlani: [],
}

interface AddSozlesmeModalProps {
  onSuccess?: () => void
  trigger?: React.ReactNode
}

export function AddSozlesmeModal({ onSuccess, trigger }: AddSozlesmeModalProps) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<1 | 2>(1)
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<SozlesmeCreateFormData>({
    resolver: zodResolver(sozlesmeCreateSchema) as Resolver<SozlesmeCreateFormData>,
    defaultValues,
  })

  const { fields: urunFields, append: appendUrun, remove: removeUrun } = useFieldArray({
    control: form.control,
    name: "urunleri",
  })

  const nakitYuzdesi = form.watch("nakitYuzdesi")
  const isSubmitting = form.formState.isSubmitting

  async function handleNext(e?: React.MouseEvent<HTMLButtonElement>) {
    e?.preventDefault()
    e?.stopPropagation()

    const fieldsToValidate: (keyof SozlesmeCreateFormData)[] = [
      "firmaId",
      "tur",
      "tarihi",
      "projeAdresi",
    ]
    const valid = await form.trigger(fieldsToValidate)
    if (!valid) return
    if (!form.getValues("firmaId") || form.getValues("firmaId") < 1) {
      form.setError("firmaId", { message: "Firma seçiniz" })
      return
    }
    setStep(2)
  }

  async function onSubmit(data: SozlesmeCreateFormData) {
    setApiError(null)

    const payload = {
      firmaId: data.firmaId,
      tur: data.tur,
      durum: data.durum,
      tarihi:
        data.tarihi instanceof Date ? data.tarihi.toISOString() : data.tarihi,
      baslagicTarihi: null,
      bitisTarihi: null,
      projeAdresi: data.projeAdresi.trim(),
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
      urunleri: (data.urunleri ?? [])
        .filter((u) => u.urunId > 0)
        .map((u) => ({
          urunId: u.urunId,
          miktar: u.miktar,
          iscilikUygula: u.iscilikUygula ?? false,
        })),
      odemePlani: [],
    }

    const res = await sozlesmeService.createSozlesme(payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Sözleşme eklenemedi", res.error)
      return
    }
    form.reset(defaultValues)
    setStep(1)
    setOpen(false)
    onSuccess?.()
    notify.success("Sözleşme başarıyla eklendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) {
      form.reset(defaultValues)
      setApiError(null)
      setStep(1)
    }
    setOpen(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="default" size="sm" className="cursor-pointer">
            <Plus className="w-4 h-4" />
            Yeni Sözleşme
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Yeni Sözleşme Ekle</DialogTitle>
          <DialogDescription>
  
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={(e) => {
              if (step === 1) {
                e.preventDefault()
                e.stopPropagation()
                handleNext()
                return
              }
              form.handleSubmit(onSubmit)(e)
            }}
            className="space-y-4"
          >
            {/* ════════════════ STEP 1 ════════════════ */}
            {step === 1 && (
              <>
                <FormField
                  control={form.control}
                  name="firmaId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Firma *</FormLabel>
                      <FormControl>
                        <SearchableFirmaSelect
                          value={field.value || null}
                          onChange={(val) => field.onChange(val || 0)}
                          onBlur={field.onBlur}
                          placeholder="Firma seçiniz"
                          searchPlaceholder="Firma ara..."
                          emptyText="Firma bulunamadı."
                          minSearchLength={3}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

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
                      </FormItem>
                    )}
                  />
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
                      </FormItem>
                    )}
                  />
                </div>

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
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="kiraUzamaYuzdesi"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Kira Uzama Yüzdesi</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={0}
                            max={100}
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
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="iscilikBirimUcreti"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>İşçilik Birim Ücreti</FormLabel>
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
                                e.target.value === "" ? undefined : Number(e.target.value)
                              )
                            }
                          />
                        </FormControl>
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
                                e.target.value === "" ? undefined : Number(e.target.value)
                              )
                            }
                          />
                        </FormControl>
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
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* ════════════════ STEP 2: Ürünler ════════════════ */}
            {step === 2 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <FormLabel className="text-base font-medium">Ürünler</FormLabel>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => appendUrun({ ...defaultUrunRow })}
                    className="cursor-pointer"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Ürün Ekle
                  </Button>
                </div>

                {urunFields.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Henüz ürün eklenmedi. Ürün eklemek için yukarıdaki butona tıklayın.
                  </p>
                )}

                {urunFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex flex-col gap-2 py-2 border-b border-border/60 last:border-b-0"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr_40px] gap-2 items-end min-w-0">
                      <FormField
                        control={form.control}
                        name={`urunleri.${index}.urunId`}
                        render={({ field: f }) => (
                          <FormItem className="min-w-0">
                            <FormLabel>Ürün *</FormLabel>
                            <FormControl>
                              <SearchableUrunSelect
                                value={f.value ?? null}
                                onChange={(val) => f.onChange(val ?? 0)}
                                placeholder="Ürün seçiniz"
                                searchPlaceholder="Ürün ara..."
                                emptyText="Ürün bulunamadı."
                                minSearchLength={3}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`urunleri.${index}.miktar`}
                        render={({ field: f }) => (
                          <FormItem className="min-w-0">
                            <FormLabel>Miktar *</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min={1}
                                placeholder="Miktar"
                                value={f.value ?? ""}
                                onChange={(e) =>
                                  f.onChange(
                                    e.target.value === ""
                                      ? undefined
                                      : Number(e.target.value)
                                  )
                                }
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`urunleri.${index}.iscilikUygula`}
                        render={({ field: f }) => (
                          <FormItem className="min-w-0">
                            <FormLabel>İşçilik</FormLabel>
                            <FormControl>
                              <div className="flex h-9 w-full items-center justify-center rounded-md border border-input bg-background px-3">
                                <input
                                  type="checkbox"
                                  checked={f.value}
                                  onChange={(e) => f.onChange(e.target.checked)}
                                  className="cursor-pointer h-4 w-4 rounded border-input"
                                />
                              </div>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <div className="flex flex-col gap-2">
                        <div className="h-7 shrink-0" aria-hidden />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeUrun(index)}
                          disabled={urunFields.length <= 1}
                          className="cursor-pointer text-destructive hover:text-destructive h-9 w-9 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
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
                  <Plus className="w-4 h-4 mr-2" />
                  {isSubmitting ? "Kaydediliyor..." : "Sözleşme Ekle"}
                </Button>
              )}
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
