"use client";
import React, { FC, useState } from "react";
import usePodcast from "@/app/Store/Podcast";
import UplaodFile from "@/components/admin/UplaodFile/oneFile";
import Categorie from "@/components/admin/ListCategorie";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import CircularProgress from "@/components/ui/circular-progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const DialogPodcast: FC = () => {
  const {
    selected,
    onChange,
    loadingUpdate,
    onSubmit,
    toggleDialog,
    openDialog,
    onDelete,
  } = usePodcast();

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleDeleteClick = () => {
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    onDelete(selected._id)();
    setIsDeleteDialogOpen(false);
  };

  const handleDeleteCancel = () => {
    setIsDeleteDialogOpen(false);
  };

  return (
    <>
      <Dialog open={openDialog} onOpenChange={toggleDialog}>
        <DialogContent className="sm:max-w-[1200px]">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">
              {selected.type === "create" ? "Ajouter un" : "Modifier ce"} podcast
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-3 gap-6">
            <div className="space-y-2">
                  <Label>Image du podcast</Label>
                  <UplaodFile
                    name="urlImg"
                    onChange={onChange}
                    folder="podcastImg"
                    path={selected.urlImg || ""}
                  />
                </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Nom du catégorie</Label>
                  <Input
                    id="title"
                    required
                    onChange={onChange}
                    type="text"
                    name="title"
                    value={selected.title || ""}
                    placeholder="Titre du podcast"
                    disabled={selected.type !== "create"}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="seoDescription">SEO description</Label>
                  <Textarea
                    id="seoDescription"
                    required
                    name="seoDescription"
                    placeholder="Ajouter le SEO description"
                    value={selected?.seoDescription || ""}
                    onChange={onChange}
                  />
                </div>
                <div className="space-y-2">
                  <Categorie
                    name="category"
                    value={selected.category}
                    onChange={(value) => onChange({target:{name:"category",value}})}
                  />
                </div>
              </div>
              <div className="space-y-4">
              
                <div className="space-y-2">
                  <Label>Fichier audio</Label>
                  <UplaodFile
                    name="urlUpload"
                    onChange={onChange}
                    folder="podcast"
                    path={selected.urlUpload || ""}
                    placeHolder="Ajouter une audio"
                    type="audio"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              {loadingUpdate ? (
                <CircularProgress size="sm" color="primary" />
              ) : (
                <>
                  <Button type="submit" className="w-1/3">
                    {selected.type === "create" ? "Enregistrer" : "Modifier"}
                  </Button>
                  {selected.type !== "create" && (
                    <Button
                      type="button"
                      variant="destructive"
                      className="w-1/3"
                      onClick={handleDeleteClick}
                    >
                      Supprimer
                    </Button>
                  )}
                </>
              )}
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer ce podcast ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action ne peut pas être annulée. Cela supprimera définitivement le podcast
              et toutes les données associées.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleDeleteCancel}>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Supprimer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DialogPodcast;

