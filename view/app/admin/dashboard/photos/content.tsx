"use client";
import React, { useEffect } from "react";
import usePicture from "@/app/Store/Picture";
import { Card, CardContent, CardHeader, CardTitle ,CardFooter} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"
import { Trash2 } from 'lucide-react'
import DialogComfirmDeletedAlbum  from "./Dialog/dialog.comfirm.delete";
import CreateAlbumDialog from "./Dialog/dialog.create.album";
import { motion, AnimatePresence } from 'framer-motion'

const AdminPhoto = () => {

  const { 
    getListAlbum,
    loading,
    listAlbum,
    handleAlbumDelete,
    albumSelected ,
    comfirmDeleteAlbum,
    dialogDeleted,
    setDialogDeleted,
    loadingUpdate
  } = usePicture();

  useEffect(() => {
    getListAlbum();
  }, []);

  return (
    <div className="container mx-auto px-4">

      <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold mb-10">Album photo</h1>
          <CreateAlbumDialog />
      </div>
      {loading ? (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {[...Array(6)].map((_, index) => (
           <div key={index} className="border rounded-lg p-4 shadow-sm">
             <div className="space-y-4">
              <Skeleton className="h-[125px] w-full rounded-xl" />
              <div className="flex justify-between">
                <Skeleton className="h-4 w-[100px]" />
                <Skeleton className="h-4 w-[50px]" />
              </div>
            </div>
           </div>
         ))}
       </div>
      ) : (
      <>
        <motion.div 
          className="grid grid-cols-1 items-stretch sm:grid-cols-2 md:grid-cols-3 gap-4"
          layout={true}
        >
          <AnimatePresence>
            {listAlbum
            .map((album) => (
              <motion.div
                 key={album.id}
                 layout={true}
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.8 }}
                 transition={{ duration: 0.3 }}
               >
                <Card>
                  <CardHeader>
                    <CardTitle>{album.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{album.pictureCount} photos</p>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Link href={`/admin/dashboard/photos/${album.name}`} passHref={true}>
                      <Button>Voir les photos</Button>
                    </Link>
                    <Button variant="destructive" size="icon"
                      onClick={handleAlbumDelete(album)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardFooter>
              </Card>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      </>)}

      <DialogComfirmDeletedAlbum 
        title="Supprimer l'album"
        description={`Etes-vous sûr de vouloir supprimer l'album ${albumSelected.name} ?`}
        dialogDeleted={dialogDeleted}
        setDialogDeleted={setDialogDeleted}
        loadingUpdate={loadingUpdate}
        comfirmDeleteAlbum={comfirmDeleteAlbum}
      />

    </div>
  );
};

export default AdminPhoto;
