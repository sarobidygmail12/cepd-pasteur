"use client"
import React, { useEffect } from "react"
import { useRouter } from "next/navigation"
import useWordOfDay from "@/app/Store/WordOfDay"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import CircularProgress from "@/components/ui/circular-progress"

export default function WordOfDay() {
  const {
    loading,
    getWordOfDay,
    loadingUpdate,
    content,
    onSubmit,
    handleChange,
  } = useWordOfDay()

  useEffect(() => {
    getWordOfDay()
  }, [])

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>Parole du jour</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <Input
              type="text"
              name="verse"
              onChange={handleChange}
              value={content?.verse || ""}
              placeholder="Verse"
            />
            <Textarea
              name="content"
              onChange={handleChange}
              value={content?.content || ""}
              placeholder="Content"
              className="min-h-[100px]"
            />
          </form>
        )}
      </CardContent>
      <CardFooter>
        {loadingUpdate ? (
          <CircularProgress size="sm" color="primary" />
        ) : (
          <Button type="submit" className="w-full">
            Enregistrer
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

