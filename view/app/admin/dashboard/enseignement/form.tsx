"use client"
import React from "react"
import dynamic from "next/dynamic"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import  useTeaching  from "@/app/Store/Teaching"
import  UplaodFile  from "@/components/admin/UplaodFile/oneFile"
import  Categorie  from "@/components/admin/ListCategorie"
import { Skeleton } from "@/components/ui/skeleton"
import CircularProgress from "@/components/ui/circular-progress"

const Editor = dynamic(() => import("@/components/admin/Editor"), {
  loading: () => <Skeleton className="w-full h-64" />,
  ssr: false,
})

 function DialogTeaching() {
  const {
    loadingUpdated,
    handleChange,
    onSubmit,
    selected,
    description,
    setDescription,
    openDialog,
    toggleOpenDialog,
    onDelete,
    handleChecked,
  } = useTeaching()

  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false)

  return (
    <Dialog open={openDialog} onOpenChange={toggleOpenDialog}>
      <DialogContent className="sm:max-w-[90%] h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {selected.type === "create" ? "Ajouter un" : "Modifier cet"} enseignement
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="flex flex-col h-full">
          <div className="flex gap-4 flex-grow overflow-y-auto">
            <div className="flex-1 space-y-4">
            <UplaodFile
                name="path"
                onChange={handleChange}
                folder="teaching"
                path={selected.path || ""}
              />
              <div className="space-y-2">
                <Label htmlFor="title">Titre</Label>
                <Input
                  id="title"
                  name="title"
                  value={selected?.title || ""}
                  onChange={handleChange}
                  placeholder="Ajouter un titre"
                  required
                  disabled={selected.type !== "create"}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO Description</Label>
                <Textarea
                  id="seoDescription"
                  name="seoDescription"
                  value={selected?.seoDescription || ""}
                  onChange={handleChange}
                  placeholder="Ajouter la description SEO"
                  required
                />
              </div>

              <Categorie
                name="category"
                value={selected.category}
                onChange={(value) => handleChange({target:{name:"category",value}})}
              />

              <div className="space-y-2">
                <Label htmlFor="linkVideo">URL Vidéo</Label>
                <Input
                  id="linkVideo"
                  name="linkVideo"
                  value={selected?.linkVideo || ""}
                  onChange={handleChange}
                  placeholder="Ajouter une URL vidéo (YouTube/TikTok)"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="favorite"
                  name="favorite"
                  checked={!!selected.favorite}
                  onCheckedChange={handleChecked}
                />
                <Label htmlFor="favorite">Enseignement favori</Label>
              </div>
            </div>
            <div className="flex-1">
              <Label>Ajouter le contenue</Label>
              {openDialog && (
                <Editor
                  id="form-life-with-jesus"
                  name="description"
                  value={description || ""}
                  handleChange={setDescription}
                />
              )}
            </div>
          </div>
             <DialogFooter>
                    {loadingUpdated ? (
                      <CircularProgress size="sm" color="primary" />
                    ) : (
              <>
                <Button type="submit">
                  {selected.type === "create" ? "Enregistrer" : "Modifier"}
                </Button>
                {selected.type !== "create" && (
                  <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">
                        Supprimer
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer ?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Cette action ne peut pas être annulée. Cela supprimera définitivement cet enseignement.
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


export default DialogTeaching