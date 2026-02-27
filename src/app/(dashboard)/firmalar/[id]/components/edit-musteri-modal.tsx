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
import { musteriService } from "@/lib/services/musteri-service"
import type { Musteri } from "@/lib/services/firma-service"
import { notify } from "@/lib/notifications"
import {
  musteriUpdateFormSchema,
  type MusteriUpdateFormData,
} from "@/lib/validation/schemas/firma-schema"

const emptyFormValues: MusteriUpdateFormData = {
  adSoyad: "",
  telefon: "",
  email: "",
  gorev: "",
}

function musteriToFormValues(m: Musteri): MusteriUpdateFormData {
  return {
    adSoyad: m.adSoyad ?? "",
    telefon: m.telefon ?? "",
    email: m.email ?? "",
    gorev: m.gorev ?? "",
  }
}

interface EditMusteriModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  musteri: Musteri | null
  onSuccess?: () => void
}

export function EditMusteriModal({
  open,
  onOpenChange,
  musteri,
  onSuccess,
}: EditMusteriModalProps) {
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<MusteriUpdateFormData>({
    resolver: zodResolver(musteriUpdateFormSchema) as Resolver<MusteriUpdateFormData>,
    defaultValues: emptyFormValues,
  })

  useEffect(() => {
    if (open && musteri) {
      form.reset(musteriToFormValues(musteri))
      setApiError(null)
    }
  }, [open, musteri, form])

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: MusteriUpdateFormData) {
    if (!musteri?.id) return
    setApiError(null)
    const payload = {
      adSoyad: data.adSoyad.trim(),
      telefon: data.telefon?.trim() || null,
      email: data.email?.trim() || null,
      gorev: data.gorev?.trim() || null,
    }

    const res = await musteriService.updateMusteri(musteri.id, payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Müşteri güncellenemedi", res.error)
      return
    }
    form.reset(emptyFormValues)
    onOpenChange(false)
    onSuccess?.()
    notify.success("Müşteri başarıyla güncellendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) {
      setApiError(null)
    }
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[380px]">
        <DialogHeader>
          <DialogTitle>Müşteri Düzenle</DialogTitle>
          <DialogDescription>
            Müşteri bilgilerini güncelleyin.
          </DialogDescription>
        </DialogHeader>

        {musteri && (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="adSoyad"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ad Soyad *</FormLabel>
                    <FormControl>
                      <Input placeholder="Ad Soyad" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gorev"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Görev / Pozisyon</FormLabel>
                    <FormControl>
                      <Input placeholder="Görev veya pozisyon" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="telefon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefon</FormLabel>
                    <FormControl>
                      <Input placeholder="Telefon" {...field} />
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
