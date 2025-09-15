import React, { FC } from 'react'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog"

interface Props {
  title: string;
  description: string;
  dialogDeleted: boolean;
  setDialogDeleted: any;
  comfirmDeleteAlbum: ()=>void;
  loadingUpdate: boolean;
}

 const  DialogComfirmDeleted:FC<Props> = ({
  title,
  description,
  dialogDeleted,
  setDialogDeleted,
  loadingUpdate,
  comfirmDeleteAlbum
 }) => {

  return (
    <AlertDialog open={dialogDeleted} onOpenChange={setDialogDeleted}>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>
          {description}
          </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel disabled={loadingUpdate} onClick={setDialogDeleted}>Annuler</AlertDialogCancel>
        <AlertDialogAction disabled={loadingUpdate} onClick={comfirmDeleteAlbum}>{loadingUpdate ? "Suppression..." : "Supprimer"}</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
  )
}

export default DialogComfirmDeleted