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
import { urunService, type Urun } from "@/lib/services/urun-service"
import { notify } from "@/lib/notifications"
import {
  urunUpdateSchema,
  type UrunUpdateFormData,
} from "@/lib/validation/schemas/urun-schema"

const emptyFormValues: UrunUpdateFormData = {
  genislik: "",
  yukseklik: "",
  derinlik: "",
}

function urunToFormValues(urun: Urun): UrunUpdateFormData {
  return {
    genislik: urun.genislik ?? "",
    yukseklik: urun.yukseklik ?? "",
    derinlik: urun.derinlik ?? "",
  }
}

interface UrunEditDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  urun: Urun | null
  onSuccess?: () => void
}

export function UrunEditDialog({
  open,
  onOpenChange,
  urun,
  onSuccess,
}: UrunEditDialogProps) {
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<UrunUpdateFormData>({
    resolver: zodResolver(urunUpdateSchema) as Resolver<UrunUpdateFormData>,
    defaultValues: emptyFormValues,
  })

  useEffect(() => {
    if (open && urun) {
      form.reset(urunToFormValues(urun))
      setApiError(null)
    }
  }, [open, urun, form])

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: UrunUpdateFormData) {
    if (!urun) return
    setApiError(null)

    const payload = {
      genislik: data.genislik,
      yukseklik: data.yukseklik,
      derinlik: data.derinlik,
    }

    const res = await urunService.updateUrun(String(urun.id), payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Ürün güncellenemedi", res.error)
      return
    }
    form.reset(emptyFormValues)
    onOpenChange(false)
    onSuccess?.()
    notify.success("Ürün başarıyla güncellendi")
  }

  function handleOpenChange(next: boolean) {
    if (!next) {
      setApiError(null)
    }
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Ürün Düzenle</DialogTitle>
          <DialogDescription>
            
          </DialogDescription>
        </DialogHeader>

        {urun && (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="genislik"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Genişlik *</FormLabel>
                    <FormControl>
                      <Input placeholder='Örn: "120" veya "Y"' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="yukseklik"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Yükseklik *</FormLabel>
                    <FormControl>
                      <Input placeholder='Örn: "87.5" veya "Y"' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="derinlik"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Derinlik *</FormLabel>
                    <FormControl>
                      <Input placeholder='Örn: "50" veya "Y"' {...field} />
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

