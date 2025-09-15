"use client"
import  { useState } from "react"
import { callApi } from "@/app/Utils/api"
import { toast } from "@/hooks/use-toast"


const useNewLetter=()=> {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({ title: "", content: "" })

  const onSubmit = async () => {
    setIsLoading(true)
    try {
      await callApi("newLetter/send-all", "POST", formData)
      setFormData({ title: "", content: "" })
      toast({
        title: 'Succès',
        description: 'Le newsletter a été envoyé avec succès',
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors d\'envoi du newsletter',
        variant: "destructive",
      })
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return {
    formData,
    handleInputChange,
    onSubmit,
    isLoading,
  }
}

export default useNewLetter

