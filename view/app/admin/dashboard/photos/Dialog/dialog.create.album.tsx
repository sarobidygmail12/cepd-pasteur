"use client"
import React, {  useState } from "react"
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
import usePicture from "@/app/Store/Picture"

function CreateAlbumDialog() {
  const [albumName, setAlbumName] = useState("")
  const { saveAlbum,dialogCreateAlbum,setDialogCreateAlbum,loadingUpdate } = usePicture();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if(albumName.trim() !== ""){
      await saveAlbum(albumName.trim());
      setAlbumName("")
    }
  }

  const handleAlbumName=(e:any)=>{
    setAlbumName(e.target.value);
  }

  return (
    <Dialog open={dialogCreateAlbum} onOpenChange={setDialogCreateAlbum}>
      <DialogTrigger asChild>
        <Button>Créer un nouvel album</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Créer un nouvel album</DialogTitle>
          <DialogDescription>
            Saisissez un nom pour votre nouvel album. Cliquez sur Enregistrer lorsque vous avez terminé.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
              <Label htmlFor="name" className="text-right">
                Nom
              </Label>
              <Input
                id="name"
                value={albumName}
                onChange={handleAlbumName}
                className="col-span-3 mb-2"
              />
          <DialogFooter>
            <Button type="submit" disabled={!albumName.trim()}>
              {
                loadingUpdate ? 
                <span className="ml-2 text-xs font-medium text-white">Enregistrement...</span> :
                <span className="ml-2 text-xs font-medium text-white">Enregistrer</span>
              }
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateAlbumDialog
