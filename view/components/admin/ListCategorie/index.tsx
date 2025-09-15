"use client"

import React from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCategorie } from "./useCategorie"

interface ListCategorieProps {
  name?: string
  value: string
  onChange: (value: string) => void
}

 function ListCategorie({ name, value, onChange }: ListCategorieProps) {

  const { list }= useCategorie()

  const handleChange = (newValue: string) => {
    onChange(newValue)
  }

  return (
    <div className="space-y-4">
      <Select value={value} onValueChange={handleChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Sélectionner votre catégorie" />
        </SelectTrigger>
        <SelectContent>
          {list.map((category) => (
            <SelectItem key={category._id} value={category._id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default ListCategorie