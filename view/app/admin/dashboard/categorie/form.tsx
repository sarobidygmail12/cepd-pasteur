"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import useCategory from "@/app/Store/Category";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const DialogCategory = () => {
  const {
    selected,
    onChange,
    loadingUpdateCategory,
    onSubmit,
    toggleDialog,
    openDialog,
    onChecked,
    comfirmDelete, // Assuming this function exists in your useCategory hook
  } = useCategory();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async() => {
    await comfirmDelete(selected._id); // Assuming the selected category has an id
    setShowDeleteConfirm(false);
    toggleDialog();
  };

  return (
    <>
      <Dialog open={openDialog} onOpenChange={toggleDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selected.type === "create" ? "Ajouter un" : "Modifier ce"} catégorie
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom du catégorie</Label>
              <Input
                id="name"
                name="name"
                value={selected?.name || ""}
                placeholder="Nom du album"
                required
                onChange={onChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seoDescription">SEO description</Label>
              <Textarea
                id="seoDescription"
                name="seoDescription"
                placeholder="Ajouter l'SEO description"
                value={selected?.seoDescription || ""}
                onChange={onChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="textIcon">Icon</Label>
              <Input
                id="textIcon"
                name="textIcon"
                value={selected?.textIcon || ""}
                placeholder="text des icons [google font]"
                onChange={onChange}
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="favorite"
                checked={!!selected.favorite}
                onCheckedChange={onChecked}
              />
              <Label htmlFor="favorite">Catégorie favorie</Label>
            </div>
            <DialogFooter className="flex justify-between">
              <Button type="submit" disabled={loadingUpdateCategory}>
                {loadingUpdateCategory ? "Loading..." : selected.type === "create" ? "Ajouter" : "Modifier"}
              </Button>
              {selected.type !== "create" && (
                <Button variant="destructive" type="button" onClick={handleDelete}>
                  Supprimer
                </Button>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer cette catégorie ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action ne peut pas être annulée. Cela supprimera définitivement la catégorie.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Confirmer la suppression</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DialogCategory;

