"use client"
import React, { useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import useUser from "@/app/Store/User"
import UplaodFile from "@/components/admin/UplaodFile/oneFile"
import {Input} from "@/components/ui/input"
import CircularProgress from "@/components/ui/circular-progress"


const formSchema = z.object({
  firstName: z.string().min(2, {
    message: "Le nom doit contenir au moins 2 caractères.",
  }),
  lastName: z.string().min(2, {
    message: "Le prénom doit contenir au moins 2 caractères.",
  }),
  email: z.string().email({
    message: "Veuillez entrer une adresse e-mail valide.",
  }),
  password: z.string().min(6, {
    message: "Le mot de passe doit contenir au moins 6 caractères.",
  }).optional(),
  img: z.string().optional(),
  _id: z.string().optional(),
  type: z.string().optional(),
})

export function DialogUtilisateur() {
  const {
    handleChange,
    onSubmit: onSubmitUser,
    info,
    openDialog,
    toggleOpenDialog,
    onDelete,
    onBlock,
    loadingUpdate,
  } = useUser()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      _id: info?._id || "",
      firstName: info?.firstName || "",
      lastName: info?.lastName || "",
      email: info?.email || "",
      password: info.type === "create" ? "1234@" : "",
      img: info?.img || "",
      type: info?.type || "",
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmitUser(values)
  }

  useEffect(() => {
    if(!openDialog){
      form.reset()
    }else{
      form.reset(info)
    }
  }, [openDialog])

  return (
    <Dialog open={openDialog} onOpenChange={toggleOpenDialog}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {info.type === "create" ? "Ajouter un" : "Modifier cet"} Utilisateur
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="img"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image</FormLabel>
                  <FormControl>
                    <UplaodFile
                      name="img"
                      onChange={(e) => {
                        handleChange(e)
                        field.onChange(e)
                      }}
                      folder="user"
                      path={field.value || ""}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom</FormLabel>
                  <FormControl>
                    <Input placeholder="Nom" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prénom</FormLabel>
                  <FormControl>
                    <Input placeholder="Prénom" {...field} />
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
                  <FormLabel>Adresse e-mail</FormLabel>
                  <FormControl>
                    <Input placeholder="Adresse e-mail" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mot de passe</FormLabel>
                  <FormControl>
                    <Input
                      type={info.type === "create" ? "text" : "password"}
                      disabled={info.type === "create"}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {info?.err && info?.err === "create" && (
              <p className="text-destructive flex items-center">
                <span className="material-symbols-outlined mr-2">warning</span>
                Adresse e-mail déjà utilisée
              </p>
            )}
            {loadingUpdate ? (
              <CircularProgress size="sm" color="primary" />
            ) : (
              <>
                <Button type="submit" className="w-full">
                  {info.type === "create" ? "Enregistrer" : "Modifier"}
                </Button>
                {info.type !== "create" && (
                  <div className="flex justify-between mt-4">
                    <Button
                      variant="destructive"
                      onClick={onDelete(info._id)}
                      className="w-[48%]"
                    >
                      Supprimer
                    </Button>
                    <Button
                      variant="outline"
                      onClick={onBlock(info._id)}
                      className="w-[48%]"
                    >
                      {!info.block ? "Bloquer" : "Débloquer"}
                    </Button>
                  </div>
                )}
              </>
            )}
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default DialogUtilisateur

