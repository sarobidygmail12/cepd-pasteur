'use client'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useContactForm } from '@/app/Store/Contact'
import { Alert, AlertDescription } from '@/components/ui/alert'

const schema = z.object({
  nom: z.string().min(1, 'Le nom est requis'),
  email: z.string().email('Adresse e-mail invalide'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
})

type FormData = z.infer<typeof schema>

export default function FormulaireContact() {
  const { soumettreFormulaire, envoiEnCours } = useContactForm()
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const onSubmit = (data: FormData) => {
    soumettreFormulaire(data as any)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="nom" className='font-bold  text-[#048b9a]'>Nom</Label>
        <Input id="nom" {...register('nom')} className="w-full h-[50px]" />
        {errors.nom && (
          <p className="text-sm text-destructive">{errors.nom.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email" className='font-bold text-[#048b9a]'>E-mail</Label>
        <Input id="email" type="email" {...register('email')} className="w-full h-[50px]" />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className='font-bold text-[#048b9a]'>Message</Label>
        <Textarea id="message" {...register('message')} className="w-full h-32" />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>
      <Button type="submit" className="w-full h-[50px] bg-[#f8a820] text-white font-bold" disabled={envoiEnCours}>
        {envoiEnCours ? 'Envoi en cours...' : 'Envoyer le message'}
      </Button>
    </form>
  )
}

