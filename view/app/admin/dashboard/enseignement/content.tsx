"use client"
import React from "react"
import { motion, AnimatePresence } from 'framer-motion';
import {  ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import  useTeaching  from "@/app/Store/Teaching"
import  DialogForm  from "./form"
import Categorie from "@/components/admin/ListCategorie";
import { Skeleton } from "@/components/ui/skeleton"
import { img } from "@/app/Utils/img";
import CardList from "@/components/admin/Card/List/card";

function Teaching( ) {
  const [filter, setFilter] = React.useState("")
  const [category, setCategory] = React.useState("")
  const [page, setPage] = React.useState(1)
  
  const { getList, onSelect, loading, list, createNew } = useTeaching()

  React.useEffect(() => {
    getList(filter, page, category)
  }, [filter, page, category])

  const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => setFilter(event.target.value)
  const handleCategoryChange = (value: string) => setCategory(value)
  const handleNextPage = () => setPage((prev) => prev + 1)
  const handlePrevPage = () => setPage((prev) => Math.max(1, prev - 1))

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center">
          Les enseignements
        </h2>
        <Button onClick={createNew} size="sm">
          <Plus className="h-4 w-4 mr-2" />
        </Button>
      </div>

      <div className="flex space-x-4 mb-6">
        <Input
          type="text"
          placeholder="Rechercher..."
          value={filter}
          onChange={handleFilterChange}
        />
        <Categorie onChange={handleCategoryChange} value={category} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {[...Array(12)].map((_, index) => (
          <div key={index} className="border rounded-lg p-4 shadow-sm">
            <div className="space-y-4">
              <Skeleton className="h-[100px] w-full rounded-xl" />
            </div>
          </div>
        ))}
      </div>
      ) : (
        <>
          <motion.div
            layout={true}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6"
          >
         <AnimatePresence>
        {list.map((item: any) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CardList
              title={item.title}
              path={item.path}
              time={item.time}
              onClick={onSelect(item)}
              createdAt={item.Date}
            />

          </motion.div>
        ))}
    </AnimatePresence>
    </motion.div>

        <div className="flex justify-between items-center mt-4">
         <Button
                  onClick={handlePrevPage}
                  disabled={page <= 1}
                  variant="outline"
                  className="flex items-center"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Précédent
        </Button>
        <Button
                  onClick={handleNextPage}
                  
                  variant="outline"
                  className="flex items-center"
        >
          Suivant <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
          </div>
        </>
      )}
      <DialogForm />
    </div>
  )
}

export default Teaching