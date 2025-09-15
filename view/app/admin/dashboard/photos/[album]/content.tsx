"use client";
import React, { FC, useEffect } from "react";
import usePicture from "@/app/Store/Picture";
import PhotoUploadDialog from "../Dialog/dialog.upload.picture";
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox"
import { img } from "@/app/Utils/img";
import { motion, AnimatePresence } from 'framer-motion'
import DialogComfirmDeleted from "../Dialog/dialog.comfirm.delete";
import ImageWithDialog from "@/components/admin/Image"

interface Props {
  params: { album: string };
}

const Picture: FC<Props> = ({ params }) => {
  const {
    listPicture,
    getPicture,
    loading,
    handleCheckDeleted,
    listToDeleted,
    dialogDeleted,
    setDialogDeleted,
    loadingUpdate,
    handleDeletePicture,
    comfirmDeletePicture
  } = usePicture();

  const decodedText = decodeURIComponent(params.album);

  useEffect(() => {
    getPicture(decodedText);
  }, [decodedText]);

  if(loading){
   return <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
    {[...Array(24)].map((_, index) => (
      <div key={index} className="border rounded-lg p-4 shadow-sm">
        <div className="space-y-4">
         <Skeleton className="h-[150px] w-full rounded-xl" />
       </div>
      </div>
    ))}
    </div>  
  }

  return (
    <div className="container mx-auto px-4">

    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Photo Album <b>{decodedText}</b>
    </h1>

    <PhotoUploadDialog  folder={decodedText}/>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Vos photos</h2>
        <Button 
          onClick={handleDeletePicture}
          disabled={listToDeleted.length === 0 || loadingUpdate}
        >
          {loadingUpdate ? "Suppression..." : "Supprimer"}
        </Button>
      </div>

      <motion.div 
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        layout={true}
      >
          <AnimatePresence>
            {listPicture.map((photo,index:number) => (
                <motion.div
                    key={photo.id}
                    layout={true}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                >
                  <div key={index} className={`border rounded p-2 ${loadingUpdate && listToDeleted.includes(photo._id) ? "opacity-50" : ""}`}>
                    <div className="flex items-center mb-1">
                      <Checkbox
                        id={`photo-${photo._id}`}
                        checked={listToDeleted.includes(photo._id)}
                        onCheckedChange={handleCheckDeleted(photo._id)}
                        name={photo._id}
                      />
                    </div>
                    <div className="aspect-square relative mb-2">
                      <ImageWithDialog
                        src={img(photo.path)}
                        alt={photo.filename}
                      />
                    </div>
                  </div>
              </motion.div>
            ))}
          </AnimatePresence>
      </motion.div>
    </div>
  
    <DialogComfirmDeleted 
        title="Supprimer les photos"
        description="Etes-vous sûr de vouloir supprimer ces photos ?"
        dialogDeleted={dialogDeleted}
        setDialogDeleted={setDialogDeleted}
        loadingUpdate={loadingUpdate}
        comfirmDeleteAlbum={comfirmDeletePicture}
    />

  </div>

  );
};

export default Picture;
