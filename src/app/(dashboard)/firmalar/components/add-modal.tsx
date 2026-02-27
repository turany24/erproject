"use client"

import { useState, useRef } from "react"
import { Plus, Loader2 } from "lucide-react"
import { useForm, type Resolver, type UseFormSetValue } from "react-hook-form"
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
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { SearchableSelect } from "@/components/ui/searchable-select"
import { cityList, getDistrictsByCity } from "@/lib/data/cities"
import { formatPhoneInput } from "@/lib/utils/format"
import { firmaService } from "@/lib/services/firma-service"
import { notify } from "@/lib/notifications"
import {
  firmaCreateSchema,
  type FirmaCreateFormData,
} from "@/lib/validation/schemas/firma-schema"
import { useMikrokomByVergiNo } from "@/hooks/use-mikrokom-by-vergi-no"
import type { MikrokomSuggestion } from "@/types/mikrokom.types"

interface AddTaskModalProps {
  onSuccess?: () => void
  trigger?: React.ReactNode
}

const defaultValues: FirmaCreateFormData = {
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

const VERGI_DIGITS_REGEX = /^\d{10}$|^\d{11}$/

function fillFormFromMikrokom(
  setValue: UseFormSetValue<FirmaCreateFormData>,
  suggestion: MikrokomSuggestion
) {
  if (suggestion.title) setValue("unvan", suggestion.title)
  setValue("vergiDairesi", suggestion.taxOffice ?? "")
  setValue("sehir", suggestion.address?.cityName ?? suggestion.city ?? "")
  setValue("ilce", suggestion.address?.citySubdivisionName ?? "")
  const adresParts = [
    suggestion.address?.streetName,
    suggestion.address?.postalAddressRoom,
  ].filter((p): p is string => Boolean(p?.trim()))
  setValue("adres", adresParts.length > 0 ? adresParts.join(" ") : "")
  setValue("postaKodu", suggestion.address?.postalZone ?? "")
}

export function AddTaskModal({ onSuccess, trigger }: AddTaskModalProps) {
  const [open, setOpen] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const lastFetchedVergiNoRef = useRef<string | null>(null)
  const { fetchByVergiNo, loading: mikrokomLoading } = useMikrokomByVergiNo()

  const form = useForm<FirmaCreateFormData>({
    resolver: zodResolver(firmaCreateSchema) as Resolver<FirmaCreateFormData>,
    defaultValues,
  })

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: FirmaCreateFormData) {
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

    const res = await firmaService.createFirma(payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Firma eklenemedi", res.error)
      return
    }
    form.reset(defaultValues)
    setOpen(false)
    onSuccess?.()
    notify.success("Firma başarıyla eklendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) {
      form.reset(defaultValues)
      setApiError(null)
      lastFetchedVergiNoRef.current = null
    }
    setOpen(next)
  }

  async function handleVergiNumarasiChange(value: string) {
    const digits = value.replace(/\D/g, "")
    if (!VERGI_DIGITS_REGEX.test(digits)) return
    if (lastFetchedVergiNoRef.current === digits) return
    const suggestion = await fetchByVergiNo(digits)
    if (suggestion) {
      lastFetchedVergiNoRef.current = digits
      fillFormFromMikrokom(form.setValue, suggestion)
      notify.success("Firma bilgileri Mikrokom'dan dolduruldu")
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="default" size="sm" className="cursor-pointer">
            <Plus className="w-4 h-4" />
            Yeni Ekle
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Yeni Firma Ekle</DialogTitle>
          <DialogDescription>

          </DialogDescription>
        </DialogHeader>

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
                  <FormLabel>Ünvan *</FormLabel>
                  <FormControl>
                    <Input placeholder="Firma Ünvanı" {...field} />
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
                    <div className="relative">
                      <Input
                        placeholder="10 veya 11 haneli"
                        value={field.value ?? ""}
                        onChange={(e) => {
                          const next = e.target.value.replace(/\D/g, "")
                          field.onChange(next)
                          if (VERGI_DIGITS_REGEX.test(next)) {
                            handleVergiNumarasiChange(next)
                          }
                        }}
                        onBlur={field.onBlur}
                        inputMode="numeric"
                        maxLength={11}
                        disabled={mikrokomLoading}
                        className="pr-9"
                      />
                      {mikrokomLoading && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                        </span>
                      )}
                    </div>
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
                          onChange={(val) => {
                            field.onChange(val)
                          }}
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
                        placeholder="0 512 345 67 89"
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
                      <Input
                        type="email"
                        placeholder="E-posta"
                        {...field}
                      />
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
                <Plus className="w-4 h-4 mr-2" />
                {isSubmitting ? "Kaydediliyor..." : "Firma Ekle"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
