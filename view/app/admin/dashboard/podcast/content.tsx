"use client";

import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CardPodcast from "@/components/admin/Card/List/podcast";
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import usePodcast from "@/app/Store/Podcast";
import { img } from "@/app/Utils/img";
import Dialog from "./form";
import Category from "@/components/admin/ListCategorie";
import { Skeleton } from "@/components/ui/skeleton";

const Podcast = () => {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const [category, setCategory] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setFilter(e.target.value);
  const handleChangeCategory = (value: any) => {
    setCategory(value);
  }
  const next = () => setPage(page + 1);
  const back = () => setPage(page - 1);

  const { listPodcast, loading, getPodcast, onSelect, createNew } = usePodcast();

  useEffect(() => {
    getPodcast(filter, page, category);
  }, [page, filter, category]);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold flex items-center">
          Les podcasts
        </h2>
        <Button variant="ghost" onClick={createNew}>
          <Plus className="h-6 w-6" />
        </Button>
      </div>
  
      <div className="flex flex-col xs:flex-row space-y-4 xs:space-y-0 xs:space-x-4 mb-4">
        <div>
          <Input
            type="text"
            onChange={handleChange}
            placeholder="Rechercher..."
            className="w-full xs:w-auto"
          />
        </div>
        <div>
          <Category onChange={handleChangeCategory}  value={category} />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {[...Array(12)].map((_, index) => (
            <div key={index} className="border rounded-lg p-2 shadow-sm mb-2">
              <div className="space-y-4">
              <Skeleton className="h-[75px] w-full rounded-xl" />
            </div>
            </div>
          ))}
        </div>  
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {listPodcast.map((x: any, index: number) => (
              <CardPodcast key={index} name={x.title} onClick={onSelect(x)} linkAudio={img(x?.urlUpload)} />
            ))}
          </div>
          <div className="flex justify-between">
            <Button
              onClick={back}
              disabled={page <= 1}
              variant="outline"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Precedent
            </Button>
            <Button onClick={next} variant="outline">
              Suivant <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </>
      )}

      <Dialog />
    </div>
  );
};

export default Podcast;

