import React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { img } from "@/app/Utils/img";
import { cn } from "@/lib/utils";
import { Clock } from 'lucide-react';

interface CustomCardProps {
  title: string;
  path: string;
  time: string;
  createdAt?: Date;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

const CustomCard: React.FC<CustomCardProps> = ({ title, path, time,createdAt, onClick }) => {
  return (
    <Card 
      className={cn(
        "overflow-hidden cursor-pointer transition-shadow hover:shadow-lg",
        "flex p-4 gap-4"
      )}
      onClick={onClick}
    >
      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden shadow-md">
        <Image 
          src={img(path)} 
          alt={title} 
          fill 
          className="object-cover"
        />
      </div>
      <CardContent className="p-0 flex-grow">
        <h2 className="text-lg font-semibold line-clamp-2 mb-2">{title}</h2>
        {time ? 
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-1" />
            <time>{time} min</time>
          </div> :null}
      </CardContent>
    </Card>
  );
};

export default CustomCard;

