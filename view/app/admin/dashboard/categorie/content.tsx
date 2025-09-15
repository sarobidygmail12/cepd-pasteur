"use client";
import React, { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from 'lucide-react';
import useCategory from "@/app/Store/Category";
import DialogCategory from "./form";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from 'framer-motion'

const Category = () => {
  const { listCategory, loading, getCategory, onCreate, onSelect } = useCategory();

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold flex items-center">
          Les categories
        </h2>
        <Button onClick={onCreate} variant="outline" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[...Array(18)].map((_, index) => (
              <div key={index} className="border rounded-lg p-2 shadow-sm mb-2">
                <div className="space-y-4">
                 <Skeleton className="h-[75px] w-full rounded-xl" />
               </div>
              </div>
            ))}
          </div>  
      ) : (
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          layout={true}
        >
          <AnimatePresence>
            {listCategory.map((x: any, index: number) => (
               <motion.div
                  key={x.id}
                  layout={true}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card key={index} className="cursor-pointer" onClick={onSelect(x)}>
                    <CardContent className="flex items-center p-4">
                      <span className="material-symbols-outlined mr-2">{x.textIcon}</span>
                      <span>{x.name}</span>
                    </CardContent>
                  </Card>
               </motion.div>
            ))}
          </AnimatePresence>
        </motion.div >
        )}
      <DialogCategory />
    </div>
  );
};

export default Category;

