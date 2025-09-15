'use client'
import React,{ FC, useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { urlApi } from '@/app/Utils/api'
import axios from 'axios'
import usePicture from '@/app/Store/Picture'
import { toast } from '@/hooks/use-toast'

interface Props {
  folder: string;
}

const PhotoUploadDialog:FC<Props> = ({ folder }) => {

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [files, setFiles] = useState<any>([]);

  const {setDialogUploadPhoto,dialogUploadPhoto,setListPicture,listPicture}= usePicture()

  const handleChangeImage = async (e: any) => {
    const formData = new FormData();
    Array.from(e.target.files).forEach((element:any) => {
        formData.append("images", element);
    });
    setFiles(formData)
  };

  const comfirmUpload = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setUploading(true);

    try {
        const response = await axios.post(
        `${urlApi}/picture/upload?folder=${folder}`, files,
          {
            onUploadProgress: (e: any) => {
              const pourcent = Math.round(e.progress * 100);
              setProgress(pourcent);
            },
            headers: {
              "Content-Type": "multipart/form-data",
              // Authorization: `${window.sessionStorage.getItem("token")}`,
            },
          }
        );
  
        setListPicture([...listPicture,...response.data]);
        toast({
            title: "Succès",
            description: "L'image a été envoyée avec succès",
        })
        return response.data;
      } catch (error) {
          toast({
            title: 'Erreur',
            description: 'Une erreur est survenue lors de l\'upload de l\'image',
            variant: "destructive",
          })
        console.error("Error uploading images:", error);
      } finally {
        setUploading(false);
        setDialogUploadPhoto(false);
      }
    }

  return (
    <Dialog open={dialogUploadPhoto} onOpenChange={setDialogUploadPhoto}>
      <DialogTrigger asChild>
        <Button variant="outline">Enregister vos photos</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Enregister vos photos</DialogTitle>
                    <DialogDescription>
                        Selectionner vos photos à enregistrer dans votre album.
                    </DialogDescription>
                    </DialogHeader>
                      {uploading && progress ?
                      <div className="flex justify-center items-center gap-2">
                        <Progress value={progress} className='bg-primary text-white' />
                        <p className="text-sm">{progress}%</p>
                      </div>
                       :
                        <form onSubmit={comfirmUpload}>
                            <Label htmlFor="photo" className="text-right bold">
                                Photo
                            </Label>
                            <Input
                                id="photo"
                                type="file"
                                accept="image/*"
                                className="col-span-3 mb-2"
                                onChange={handleChangeImage}
                                multiple={true}
                            />
                        <DialogFooter>
                            <Button type="submit" disabled={files.length > 0}>
                                {uploading ? "Uploading..." : "Envoyer"}
                            </Button>
                        </DialogFooter>
                        </form>
                    }
      </DialogContent>
    </Dialog>
  )
}

export default PhotoUploadDialog

