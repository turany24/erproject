"use client"

import { useEffect, useState } from "react"
import { Pencil } from "lucide-react"
import { useForm, type Resolver } from "react-hook-form"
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
import { Input } from "@/components/ui/input"
import { SearchableSelect } from "@/components/ui/searchable-select"
import { cityList, getDistrictsByCity } from "@/lib/data/cities"
import { formatPhoneInput } from "@/lib/utils/format"
import { firmaService } from "@/lib/services/firma-service"
import type { Firma } from "@/lib/services/firma-service"
import { notify } from "@/lib/notifications"
import {
  firmaUpdateSchema,
  type FirmaUpdateFormData,
} from "@/lib/validation/schemas/firma-schema"

const emptyFormValues: FirmaUpdateFormData = {
  unvan: "",
  vergiNumarasi: "",
  vergiDairesi: "",
  telefon: "",
  email: "",
  sehir: "",
  ilce: "",
  adres: "",
  postaKodu: "",
  musterileri: [],
}

function firmaToFormValues(firma: Firma): FirmaUpdateFormData {
  return {
    unvan: firma.unvan ?? "",
    vergiNumarasi: firma.vergiNumarasi ?? "",
    vergiDairesi: firma.vergiDairesi ?? "",
    telefon: formatPhoneInput(firma.telefon ?? ""),
    email: firma.email ?? "",
    sehir: firma.sehir ?? "",
    ilce: firma.ilce ?? "",
    adres: firma.adres ?? "",
    postaKodu: firma.postaKodu ?? "",
    musterileri:
      firma.musterileri?.map((y) => ({
        id: y.id,
        adSoyad: y.adSoyad ?? "",
        telefon: y.telefon ?? "",
        email: y.email ?? "",
        gorev: y.gorev ?? "",
      })) ?? [],
  }
}

interface FirmaEditDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  firma: Firma | null
  onSuccess?: () => void
}

export function FirmaEditDialog({
  open,
  onOpenChange,
  firma,
  onSuccess,
}: FirmaEditDialogProps) {
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<FirmaUpdateFormData>({
    resolver: zodResolver(firmaUpdateSchema) as Resolver<FirmaUpdateFormData>,
    defaultValues: emptyFormValues,
  })

  useEffect(() => {
    if (open && firma) {
      form.reset(firmaToFormValues(firma))
      setApiError(null)
    }
  }, [open, firma, form])

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: FirmaUpdateFormData) {
    if (!firma) return
    setApiError(null)
    const payload = {
      unvan: data.unvan.trim(),
      vergiNumarasi: data.vergiNumarasi?.trim() || null,
      vergiDairesi: data.vergiDairesi?.trim() ?? "",
      telefon: data.telefon?.trim() || null,
      email: data.email?.trim() || null,
      sehir: data.sehir?.trim() ?? "",
      ilce: data.ilce?.trim() ?? "",
      adres: data.adres?.trim() ?? "",
      postaKodu: data.postaKodu?.trim() || null,
    }

    const res = await firmaService.updateFirma(String(firma.id), payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Firma güncellenemedi", res.error)
      return
    }
    form.reset(emptyFormValues)
    onOpenChange(false)
    onSuccess?.()
    notify.success("Firma başarıyla güncellendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) {
      setApiError(null)
    }
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Firma Düzenle</DialogTitle>
          <DialogDescription>
            
          </DialogDescription>
        </DialogHeader>

        {firma && (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="unvan"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unvan *</FormLabel>
                    <FormControl>
                      <Input placeholder="Firma ünvanı..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="vergiDairesi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vergi Dairesi</FormLabel>
                    <FormControl>
                      <Input placeholder="Vergi dairesi" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="vergiNumarasi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vergi Numarası</FormLabel>
                    <FormControl>
                      <Input placeholder="10 veya 11 haneli (opsiyonel)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="sehir"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Şehir</FormLabel>
                      <FormControl>
                        <SearchableSelect
                          value={field.value ?? ""}
                          onChange={(val) => {
                            field.onChange(val)
                            form.setValue("ilce", "")
                          }}
                          onBlur={field.onBlur}
                          options={cityList}
                          placeholder="Şehir seçiniz"
                          searchPlaceholder="Şehir ara..."
                          emptyText="Şehir bulunamadı."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ilce"
                  render={({ field }) => {
                    const sehir = form.watch("sehir")?.trim() ?? ""
                    const districtOptions = getDistrictsByCity(sehir)
                    return (
                      <FormItem>
                        <FormLabel>İlçe</FormLabel>
                        <FormControl>
                          <SearchableSelect
                            value={field.value ?? ""}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            options={districtOptions}
                            placeholder="İlçe seçiniz"
                            searchPlaceholder="İlçe ara..."
                            emptyText="İlçe bulunamadı."
                            disabled={!sehir}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )
                  }}
                />
              </div>

              <FormField
                control={form.control}
                name="adres"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adres</FormLabel>
                    <FormControl>
                      <Input placeholder="Adres" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="telefon"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefon</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="0 538 414 27 72"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(formatPhoneInput(e.target.value))
                          }
                          onBlur={field.onBlur}
                          inputMode="numeric"
                          maxLength={15}
                          autoComplete="tel"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-posta</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="E-posta" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="postaKodu"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Posta Kodu</FormLabel>
                    <FormControl>
                      <Input placeholder="Opsiyonel" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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
