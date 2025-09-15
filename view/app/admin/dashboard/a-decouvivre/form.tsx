"use client";

import React, { FC, useState } from "react";
import useDiscover from "@/app/Store/Discover";
import UplaodFile from "@/components/admin/UplaodFile/oneFile";
import dynamic from "next/dynamic";
import Categorie from "@/components/admin/ListCategorie";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import CircularProgress from "@/components/ui/circular-progress";
import { Skeleton } from "@/components/ui/skeleton";

const Editor = dynamic(() => import("@/components/admin/Editor"), {
  loading: () => <Skeleton className="w-full h-64" />,
  ssr: false,
});

const DialogDiscover: FC = () => {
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
  } = useDiscover();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <Dialog open={openDialog} onOpenChange={toggleOpenDialog}>
      <DialogContent className="sm:max-w-[90vw] h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>
            {selected.type === "create" ? "Ajouter un" : "Modifier cette"} à découvrir
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-auto">
          <div className="flex gap-4">
            <div  className="flex-1">
              <div className="space-y-4">
                <div>
                <label htmlFor="titre" className="block text-sm font-medium text-gray-700">Ajouter une photo</label>
                  <UplaodFile
                    name="path"
                    onChange={handleChange}
                    folder="bestCkristiant"
                    path={selected.path || ""}
                  />
                </div>

                <div>
                  <label htmlFor="titre" className="block text-sm font-medium text-gray-700">Titre</label>
                  <Input
                    type="text"
                    required={true}
                    name="title"
                    placeholder="Ajouter un titre"
                    value={selected?.title || ""}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Seo description</label>
                  <Textarea
                    required={true}
                    name="seoDescription"
                    placeholder="Ajouter l'SEO description"
                    value={selected?.seoDescription || ""}
                    onChange={handleChange}
                  />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700">Sélectionner votre catégorie</label>
                  <Categorie
                    name="category"
                    value={selected.category}
                    onChange={(value)=> handleChange({target:{name:"category",value}})}
                  />
                </div>

               
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Ajouter la description</label>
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
        </div>
        <DialogFooter>
          {loadingUpdated ? (
            <CircularProgress size="sm" color="primary" />
          ) : (
            <>
              <Button type="submit" onClick={onSubmit} >
                {selected.type === "create" ? "Enregistrer" : "Modifier"}
              </Button>
              {selected.type !== "create" && (
                <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">Supprimer</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer ?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Cette action ne peut pas être annulée. Cela supprimera définitivement cet élément.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Annuler</AlertDialogCancel>
                      <AlertDialogAction onClick={onDelete(selected._id)}>
                        Confirmer la suppression
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DialogDiscover;

