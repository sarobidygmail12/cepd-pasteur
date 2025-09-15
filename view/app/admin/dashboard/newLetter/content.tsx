"use client"
import React from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import CountFollower from "./count"
import { Skeleton } from "@/components/ui/skeleton"
import { Label } from "@/components/ui/label"
import useNewLetter from "./useNewLetter"

const Editor = dynamic(() => import("@/components/admin/Editor"), {
  loading: () => <Skeleton className="w-full h-64" />,
  ssr: false,
})
 

export function NewsletterForm() {

  const { formData, handleInputChange, onSubmit, isLoading } = useNewLetter()
  
  return (
    <Card className="w-full max-w-2xl m-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold">
            Mail quotidien
          </CardTitle>
          <CountFollower />
        </div>
      </CardHeader>
      <CardContent>
                  <Label>Titre</Label>
                    <Input 
                      placeholder="Ajouter un titre" 
                      value={formData.title} 
                      onChange={(e) => handleInputChange("title", e.target.value)} 
                    />
                  <Label>Votre message</Label>
                    <Editor
                      id="form-content-biography"
                      name="content"
                      value={formData.content}
                      handleChange={(value) => handleInputChange("content", value)}
                    />
         </CardContent>
        <CardFooter>
          <Button onClick={onSubmit}   disabled={isLoading}>
            {isLoading ? 'Envoi en cours...' : 'Envoyer'}
          </Button>
        </CardFooter>
    </Card>
  )
}

export default NewsletterForm

