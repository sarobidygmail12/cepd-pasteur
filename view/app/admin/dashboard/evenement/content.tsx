"use client"

import React, { useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, Plus } from 'lucide-react'
import useEvent from "@/app/Store/Event"
import { img } from "@/app/Utils/img"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import DialogForm from "./form"

export default function EventList() {
  const { getEvent, loading, listEvent, onSelect, createNew } = useEvent()

  useEffect(() => {
    getEvent()
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold flex items-center">
          Les événements
        </h2>
        <Button onClick={createNew} variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          Ajouter
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <Card key={index}>
              <CardHeader>
                <Skeleton className="h-4 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-32 w-full" />
              </CardContent>
              <CardFooter>
                <Skeleton className="h-4 w-1/2" />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listEvent.map((event: any) => (
            <Card key={event._id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={onSelect(event)}>
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <img src={img(event.path)} alt={event.title} className="w-full h-48 object-cover rounded-md" />
              </CardContent>
              <CardFooter>
                <CardDescription>{event.shortDescription}</CardDescription>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      <DialogForm />
    </div>
  )
}

