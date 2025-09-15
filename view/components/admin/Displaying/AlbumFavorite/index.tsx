"use client"
import React, { FC, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import usePicture from "@/app/Store/Picture"
import { Loader2 } from 'lucide-react'


const FavoriteAlbums: FC = () => {
  const [loading, setLoading] = useState(false)
  const { listAlbum, handleFavorite, saveFavoriteAlbum,getListAlbum } = usePicture()

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    try {
      await saveFavoriteAlbum()
    } catch (err: any) {
      console.error("Erreur lors de l'enregistrement des albums favoris:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=>{
    getListAlbum()
  },[])

  return (
    <Card className="w-full mt-5">
      <CardHeader>
        <CardTitle>Ajouter un album à l'accueil</CardTitle>
      </CardHeader>
      <form onSubmit={onSubmit}>
        <CardContent className="space-y-4">
          {listAlbum.map((album: any, index: number) => (
            <div key={index} className="flex items-center space-x-2">
              <Checkbox
                id={album.name}
                checked={!!album.favorite}
                onCheckedChange={(checked: boolean) => handleFavorite({target:{ name: album.name, checked }})}
              />
              <label
                htmlFor={album.name}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {album.name}
              </label>
            </div>
          ))}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enregistrement...
              </>
            ) : (
              "Enregistrer"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

export default FavoriteAlbums

