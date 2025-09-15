"use client";
import React, { FC, useState, useRef } from "react";
import Image from "next/image";
import axios from "axios";
import { urlApi } from "@/app/Utils/api";
import { img } from "@/app/Utils/img";
import Audio from "@/components/admin/Audio/controller";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload } from 'lucide-react';


interface Props {
  name: string;
  folder: string;
  path: string;
  onChange: (e: any) => void;
  placeHolder?: string;
  type?: "img" | "audio";
}

const UploadFile: FC<Props> = React.memo(function UploadFile({
  name,
  folder,
  path,
  placeHolder = "Ajouter une image",
  onChange,
  type = "img",
}) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChangeImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("images", e.target.files[0]);

    try {
      const response = await axios.post(
        `${urlApi}/file/oneFile?folder=${folder}`,
        formData,
        {
          onUploadProgress: (e: any) => {
            const percent = Math.round(e.progress * 100);
            setProgress(percent);
          },
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      onChange({
        target: {
          name: name,
          value: response?.data?.path || "",
        },
      });

      return response.data;
    } catch (error) {
      console.error("Error uploading images:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="w-64 mx-auto">
      <CardContent className="p-6">
        {uploading ? (
          <div className="text-center">
            <Progress value={progress} className="w-full mb-2" />
            <p className="text-sm text-muted-foreground">{progress}%</p>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4">
            {path ? (
              <>
                {type === "img" ? (
                    <div className="w-48 h-48 relative overflow-hidden rounded-lg mx-auto">
                        <Image
                          src={img(path)}
                          alt={path}
                          layout="fill"
                          objectFit="cover"
                          className="rounded-lg"
                        />
                    </div>
                ) : (
                  <Audio src={img(path)} />
                )}
              </>
            ) : (
              <div className="w-48 h-48 flex items-center justify-center bg-muted rounded-lg mx-auto">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
            )}

            <Button type="button" onClick={handleButtonClick}>
              {path ? "Modifier" : placeHolder}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              name="path"
              id={`add-img-${name}`}
              onChange={handleChangeImage}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
});

export default UploadFile;

