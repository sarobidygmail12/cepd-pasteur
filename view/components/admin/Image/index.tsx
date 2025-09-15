'use client'
import React,{ useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

interface ImageWithDialogProps {
  src: string
  alt: string
}

function ImageWithDialog({ src, alt, }: ImageWithDialogProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className="aspect-square  cursor-pointer relative mb-2">
          <Image
            src={src}
            alt={alt}
            fill={true}
            objectFit='cover'
          />
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[90vw] sm:max-h-[90vh] p-0">
        <div className="relative w-full h-[80vh]">
          <Image
            src={src}
            alt={alt}
            fill
            style={{ objectFit: 'contain' }}
            className="rounded-lg"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ImageWithDialog