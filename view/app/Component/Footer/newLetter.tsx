'use client'
import { Mail } from 'lucide-react'
import React,{ useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { urlApi } from '@/app/Utils/api'
import { toast } from '@/hooks/use-toast'

interface SubscribeResponse {
  success: boolean
  message: string
}

 function NewsletterForm() {
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    const form = e.currentTarget
    const formData = new FormData(form)
    
    try {
      // Replace with your actual API endpoint
      const response = await fetch(`${urlApi}/newLetter/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.get('name'),
          email: formData.get('email'),
        }),
      })

      const data: SubscribeResponse = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Une erreur est survenue')
      }

      toast({
        title: 'Succès',
        description: 'Merci de votre inscription à notre newsletter !',
      })
  
      form.reset()
    } catch (error) {
      toast({
        title: 'Erreur',
        description: error instanceof Error ? error.message : 'Une erreur est survenue',
        duration: 5000,
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-6xl mx-auto bg-[#2596be] text-white mb-5 mt-5  rounded-2xl">
      <CardHeader className="space-y-4 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center">
          <Mail className="w-6 h-6" size={32} />
        </div>
        <CardTitle className="text-2xl font-bold">Newsletter</CardTitle>
        <CardDescription className="text-teal-100 text-base">
          Inscrivez-vous à notre newsletter et recevez chaque matin &quot;La Pensée du Jour&quot;, &quot;Le verset du Jour - PassLeMot&quot; et toutes les nouveautés TopMusic, TopTV, TopMessages, etc. David Nolent, notre directeur, vous dévoilera les coulisses, les projets et les nouveautés en exclusivité ! Restez connecté(e) !
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4 display">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="text"
              name="name"
              placeholder="Votre prénom"
              required
              disabled={isLoading}
              className="bg-white/10 border-white/20 h-14 text-white placeholder:text-white/70  rounded-2xl text-center"
            />
            <Input
              type="email"
              name="email"
              placeholder="Votre address e-mail"
              required
              disabled={isLoading}
              className="bg-white/10 border-white/20  h-14 text-white placeholder:text-white/70  rounded-2xl text-center"
            />
          </div>
          <div className="flex flex-col items-center gap-4">
            <Button 
              type="submit" 
              className="bg-orange-500 hover:bg-orange-600 h-14 rounded-2xl w-full transition-colors" 
              disabled={isLoading}
            >
              {isLoading ? 'Inscription...' : 'Je m\'inscris!'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default NewsletterForm
