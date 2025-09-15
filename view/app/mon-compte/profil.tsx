"use client";
import React from "react";
import useUser from "@/app/Store/User/index";
import { useRouter } from "next/navigation";
import style from "./style.module.css";
import Image from "next/image";
import { img } from "../Utils/img";


const Profil = () => {
  const { info } = useUser();
  return (
    <div className={style.profil}>
      {info.img ? (
        <>
          <Image
            src={img(info.img)}
            alt={info.lastName}
            width={120}
            height={120}
            data-aos="flip-left"
          />
        </>
      ) : (
        <>
          {info.gender === "homme" ? (
            <span className="material-symbols-outlined" data-aos="zoom-in">
              face
            </span>
          ) : (
            <span className="material-symbols-outlined" data-aos="zoom-in">
              face_3
            </span>
          )}
        </>
      )}

      <h2 data-aos="zoom-in">
        {info.lastName || "NOM"} {info.firstName || "Prenom"}
      </h2>
    </div>
  );
};

export default Profil;
