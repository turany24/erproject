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
import { urunService } from "@/lib/services/urun-service"
import { notify } from "@/lib/notifications"
import {
  urunCreateSchema,
  type UrunCreateFormData,
} from "@/lib/validation/schemas/urun-schema"

interface AddUrunModalProps {
  onSuccess?: () => void
  trigger?: React.ReactNode
}

const defaultValues: UrunCreateFormData = {
  genislik: "",
  yukseklik: "",
  derinlik: "",
}

export function AddUrunModal({ onSuccess, trigger }: AddUrunModalProps) {
  const [open, setOpen] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const form = useForm<UrunCreateFormData>({
    resolver: zodResolver(urunCreateSchema) as Resolver<UrunCreateFormData>,
    defaultValues,
  })

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(data: UrunCreateFormData) {
    setApiError(null)

    const payload = {
      genislik: data.genislik,
      yukseklik: data.yukseklik,
      derinlik: data.derinlik,
    }

    const res = await urunService.createUrun(payload)
    if (res.error) {
      setApiError(res.error)
      notify.error("Ürün eklenemedi", res.error)
      return
    }

    form.reset(defaultValues)
    setOpen(false)
    onSuccess?.()
    notify.success("Ürün başarıyla eklendi")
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
            Yeni Ürün
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Yeni Ürün Ekle</DialogTitle>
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
                <Plus className="w-4 h-4 mr-2" />
                {isSubmitting ? "Kaydediliyor..." : "Ürün Ekle"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

