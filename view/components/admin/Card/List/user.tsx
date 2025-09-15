import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { img } from '@/app/Utils/img'

interface UserCardProps {
  name: string
  gender: string
  imageUrl: string
  onClick: () => void
}

export function UserCard({ name, gender, imageUrl, onClick }: UserCardProps) {
  return (
    <Card className="cursor-pointer hover:bg-accent" onClick={onClick}>
      <CardContent className="flex items-center p-4">
        <Avatar className="h-12 w-12 mr-4">
          <AvatarImage src={img(imageUrl)} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-medium">{name}</h3>
          <p className="text-sm text-muted-foreground">{gender}</p>
        </div>
      </CardContent>
    </Card>
  )
}

