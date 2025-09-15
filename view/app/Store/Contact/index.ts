import { callApi } from '@/app/Utils/api'
import { toast } from '@/hooks/use-toast'
import { useState } from 'react'

  interface FormData {
    nom: string
    email: string
    message: string
  }

  export function useContactForm() {
    const [envoiEnCours, setEnvoiEnCours] = useState(false)

    const soumettreFormulaire = async (data: FormData) => {
      setEnvoiEnCours(true)
      try{
        await callApi("support/contact-us", "POST", { ...data });
        toast({
          title: 'Succès',
          description: 'Votre message a bien été envoyé.',
        })
      }catch(err){
        toast({
          title: 'Erreur',
          description: 'Une erreur est survenue lors de l\'envoi du message',
          variant: "destructive",
        })
        throw err;
      }finally{
        setEnvoiEnCours(false)
      }
 
    }

    return { soumettreFormulaire, envoiEnCours }
  }

