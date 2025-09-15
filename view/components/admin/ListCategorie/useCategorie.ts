import { useState, useEffect } from "react"
import { urlApi } from "@/app/Utils/api"
import { toast } from "@/hooks/use-toast"

export function useCategorie() {
  const [list, setList] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const getCategory = async (cat: boolean) => {
    setLoading(true)
    try {
      const res = await fetch(`${urlApi}/category?favorite=${cat}`)
      const json = await res.json()
      setList(json)
    } catch (err: any) {
        toast({
          title: 'Erreur',
          description: 'Une erreur est survenue lors de la récupération des catégories',
          variant: "destructive",
        })
        throw err;
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCategory(false)
  }, [])

  return {
    list,
    loading,
    getCategory,
  }
}