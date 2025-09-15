"use client"
import React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import useChat from "@/app/Store/Chat"

const DialogChat = () => {
  const {
    selected,
    onChange,
    loadingUpdate,
    onSubmit,
    toggleDialog,
    openDialog,
    onDelete,
  } = useChat()

  return (
    <Dialog open={openDialog} onOpenChange={toggleDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {selected.type === "create" ? "Ajouter un" : "Modifier ce"} canal de conversation
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nom du canal</Label>
            <Input
              id="name"
              required
              onChange={onChange}
              name="name"
              value={selected.name || ""}
              placeholder="Nom du canal"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              required
              name="description"
              placeholder="Ajouter une description et le but du chat"
              value={selected?.description || ""}
              onChange={onChange}
            />
          </div>
          <DialogFooter>
            {loadingUpdate ? (
              <Button disabled>
                <span className="animate-spin mr-2">&#9696;</span>
                Chargement...
              </Button>
            ) : (
              <>
                <Button type="submit">
                  {selected.type === "create" ? "Ajouter" : "Modifier"}
                </Button>
                {selected.type !== "create" && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">Supprimer</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer ce canal ?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Cette action est irréversible. Cela supprimera définitivement le canal et toutes les conversations associées.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={onDelete(selected._id)}>
                          Supprimer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default DialogChat

