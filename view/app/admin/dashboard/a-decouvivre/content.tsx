"use client";
import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useDiscover from "@/app/Store/Discover";
import DialogForm from "./form";
import Card from "@/components/admin/Card/List/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card as ShadcnCard, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const Discover = () => {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const { getList, loading, list, createNew, onSelect } = useDiscover();

  useEffect(() => {
    getList(filter, page);
  }, [filter, page]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setFilter(e.target.value);
  const next = () => setPage(page + 1);
  const back = () => setPage(page - 1);

  return (
    <div className="container mx-auto px-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">
          Les choses à découvrir
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={createNew}>
          <Plus className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col xs:flex-row space-y-4 xs:space-y-0 xs:space-x-4 mb-4">
          <div>
            <Input
              type="text"
              onChange={handleChange}
              placeholder="Rechercher..."
              className="w-full xs:w-auto"
            />
          </div>
        </div>
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {[...Array(12)].map((_, index) => (
                <div key={index} className="border rounded-lg p-4 shadow-sm">
                  <div className="space-y-4">
                    <Skeleton className="h-[100px] w-full rounded-xl" />
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              layout={true}
            >

               
                <div
                 className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                >
                {list.map((x: any, index: number) => (
                    <motion.div
                    key={x.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    layout={true}
                  >
                  <Card
                    title={x.title}
                    path={x.path}
                    time={x.time}
                    key={index}
                    onClick={onSelect(x)}
                  />
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-4">
                <Button
                  onClick={back}
                  disabled={page <= 1}
                  variant="outline"
                  className="flex items-center"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Précédent
                </Button>
                <Button
                  onClick={next}
                  variant="outline"
                  className="flex items-center"
                >
                  Suivant <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <DialogForm />
      </CardContent>
    </div>
  );
};

export default Discover;

