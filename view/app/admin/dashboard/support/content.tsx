"use client"

import React from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { ArrowLeft } from 'lucide-react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { callApi } from "@/app/Utils/api"

const formSchema = z.object({
  title: z.string().min(2, {
    message: "Le titre doit contenir au moins 2 caractères.",
  }),
  content: z.string().min(10, {
    message: "La description doit contenir au moins 10 caractères.",
  }),
})

 function SupportForm() {
  const router = useRouter()
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await callApi("support", "POST", values)
      toast({
        title: "Demande envoyée",
        description: "Votre demande de support a été envoyée avec succès.",
      })
      form.reset()
    } catch (error) {
      console.error(error)
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi de votre demande.",
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="w-full max-w-2xl m-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Support Technique
        </CardTitle>
        <CardDescription>
          Le support technique vous assiste pour que vous ayez la meilleure expérience possible.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4">
          Pour décrire votre problème, par exemple, il y a un problème lors de l'ajout du podcast, donc :
        </p>
        <p className="mb-2">
          Titre : <strong>Problème d'ajout podcast</strong>
        </p>
        <p className="mb-4">Description : décrivez le problème, soyez simple et concis.</p>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Titre</FormLabel>
                  <FormControl>
                    <Input placeholder="Titre de votre demande" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Décrivez votre problème en détail"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Envoyer
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default SupportForm;