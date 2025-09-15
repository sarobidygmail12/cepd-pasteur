import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import Audio from "@/components/admin/Audio";

interface PodcastProps {
  name: string
  linkAudio: string
  onClick: (event: React.MouseEvent<HTMLDivElement>) => void
}

const CardPodcast: React.FC<PodcastProps> = ({ linkAudio, name, onClick }) => {
  return (
    <Card 
      className="flex items-center space-x-4 p-4 cursor-pointer hover:bg-accent transition-colors"
      onClick={onClick}
    >
      <CardContent className="flex items-center space-x-4 p-0">
        <div className="relative">
          <Audio audioSrc={linkAudio} />
        </div>
        <h3 className="text-lg font-semibold">{name}</h3>
      </CardContent>
    </Card>
  )
}

export default CardPodcast

