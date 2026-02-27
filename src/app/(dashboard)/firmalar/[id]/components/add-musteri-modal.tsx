"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { useForm, type Resolver } from "react-hook-form"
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
import { musteriService } from "@/lib/services/musteri-service"
import { notify } from "@/lib/notifications"
import {
  musteriCreateFormSchema,
  type MusteriCreateFormData,
} from "@/lib/validation/schemas/firma-schema"

interface AddMusteriModalProps {
  firmaId: number
  onSuccess?: () => void
  trigger?: React.ReactNode
}

const defaultValues: MusteriCreateFormData = {
  adSoyad: "",
  telefon: "",
  email: "",
  gorev: "",
}

export function AddMusteriModal({ firmaId, onSuccess, trigger }: AddMusteriModalProps) {
  const [open, setOpen] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<MusteriCreateFormData>({
    resolver: zodResolver(musteriCreateFormSchema) as Resolver<MusteriCreateFormData>,
    defaultValues,
  })

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: MusteriCreateFormData) {
    setApiError(null)
    const payload = {
      adSoyad: data.adSoyad.trim(),
      telefon: data.telefon?.trim() || null,
      email: data.email?.trim() || null,
      gorev: data.gorev?.trim() || null,
      firmaId,
    }

    const res = await musteriService.createMusteri(payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Müşteri eklenemedi", res.error)
      return
    }
    form.reset(defaultValues)
    setOpen(false)
    onSuccess?.()
    notify.success("Müşteri başarıyla eklendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) {
      form.reset(defaultValues)
      setApiError(null)
    }
    setOpen(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="default" size="sm" className="cursor-pointer">
            <Plus className="w-4 h-4" />
            Yeni Müşteri
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[380px]">
        <DialogHeader>
          <DialogTitle>Yeni Müşteri Ekle</DialogTitle>
          <DialogDescription>
            Bu firmaya bağlı yeni müşteri bilgilerini girin.
          </DialogDescription>
        </DialogHeader>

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
                <Plus className="w-4 h-4 mr-2" />
                {isSubmitting ? "Kaydediliyor..." : "Müşteri Ekle"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
