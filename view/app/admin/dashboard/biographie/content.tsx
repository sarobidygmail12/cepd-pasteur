"use client"
import React, { useEffect } from "react"
import dynamic from "next/dynamic"
import { Save } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import useBiography from "@/app/Store/Biography"
import CircularProgress from "@/components/ui/circular-progress"

const Editor = dynamic(() => import("@/components/admin/Editor"), {
  loading: () => <Skeleton className="w-full h-64" />,
  ssr: false,
})

export default function BiographyEditor() {
  const {
    loading,
    getBiography,
    loadingUpdate,
    content,
    setContent,
    onSubmit,
  } = useBiography()

  useEffect(() => {
    getBiography()
  }, [])

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">
          Biographie de pasteur
        </CardTitle>

        {loadingUpdate ? (
          <CircularProgress  size='sm'/>
        ):(
          <Button
            variant="outline"
            size="icon"
            onClick={onSubmit}
            disabled={loadingUpdate}
          >
              <Save className="h-4 w-4" />
          </Button>
        )}

      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="w-full h-64" />
        ) : (
          <>
            {content ? <Editor
                id="form-content-biography"
                name="content"
                value={content || ""}
                handleChange={setContent}
              /> :null}
          </>
        )}
      </CardContent>
    </Card>
  )
}

