"use client"

import React from "react"
import dynamic from "next/dynamic"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from 'lucide-react'
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import useEvent from "@/app/Store/Event"
import UplaodFile from "@/components/admin/UplaodFile/oneFile"

const Editor = dynamic(() => import("@/components/admin/Editor"), {
  loading: () => <p>Chargement...</p>,
  ssr: false,
})

export default function EventDialog() {
  const {
    loadingListEventCategory,
    onChange,
    onSubmit,
    selected,
    description,
    setDescription,
    handleToggle,
    openDialog,
    onDelete,
  } = useEvent()

  return (
    <Dialog open={openDialog} onOpenChange={handleToggle}>
      <DialogContent className="sm:max-w-[1500px]">
        <DialogHeader>
          <DialogTitle>
            {selected.type === "create" ? "Ajouter un" : "Modifier cet"} événement
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="space-y-2">
                <Label>Image de l'événement</Label>
                <UplaodFile
                  name="path"
                  onChange={onChange}
                  folder="bestCkristiant"
                  path={selected.path || ""}
                />
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Titre</Label>
                <Input
                  id="title"
                  name="title"
                  value={selected?.title || ""}
                  onChange={onChange}
                  placeholder="Ajouter un titre de l'événement"
                  disabled={selected.type !== "create"}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shortDescription">Description courte</Label>
                <Textarea
                  id="shortDescription"
                  name="shortDescription"
                  value={selected?.shortDescription || ""}
                  onChange={onChange}
                  placeholder="Ajouter une description courte"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO description</Label>
                <Textarea
                  id="seoDescription"
                  name="seoDescription"
                  value={selected?.seoDescription || ""}
                  onChange={onChange}
                  placeholder="Ajouter la description SEO"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date de l'événement</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !selected?.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selected?.date ? format(new Date(selected.date), "PPP") : <span>Choisir une date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={selected?.date ? new Date(selected.date) : undefined}
                      onSelect={(date) => onChange({ target: { name: "date", value: date?.toISOString() } })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label htmlFor="place">Ajouter le map</Label>
                <Input
                  id="place"
                  name="place"
                  value={selected?.place || ""}
                  onChange={onChange}
                  placeholder="Ajouter une URL position géographique (Google Maps)"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="live">Ajouter lien de live</Label>
                <Input
                  id="live"
                  name="live"
                  value={selected?.live || ""}
                  onChange={onChange}
                  placeholder="Ajouter un lien de live"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <div className="space-y-2">
                <Label>Description de l'événement</Label>
                {openDialog && (
                  <Editor
                    id="form-event"
                    name="description"
                    value={description || ""}
                    handleChange={setDescription}
                  />
                )}
              </div>
            
            </div>
          </div>
          {loadingListEventCategory ? (
            <div className="h-10 bg-muted animate-pulse rounded" />
          ) : (
            <div className="flex justify-between mt-4">
              <Button type="submit">
                {selected.type === "create" ? "Enregistrer" : "Modifier"}
              </Button>
              {selected.type !== "create" && (
                <Button variant="destructive" onClick={() => onDelete(selected._id)}>
                  Supprimer
                </Button>
              )}
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}

