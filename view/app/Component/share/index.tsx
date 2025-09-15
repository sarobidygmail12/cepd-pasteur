"use client";
import React, { FC } from "react";
import Link from "next/link";
import style from "./style.module.css";
import { Facebook,  Linkedin } from 'lucide-react'

const Share: FC = () => {
  (window as any).scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <h3 className={style.share}>Partager sur</h3>

      <div className="flex-row-center">

      <Link
          target="_blank"
          href={`https://www.facebook.com/sharer/sharer.php?u=${
            (window as any).location.href
          }`}
          title="Share on Facebook"
        >
          <Facebook />
        </Link>

        <Link
          target="_blank"
          href={`https://www.linkedin.com/shareArticle?mini=true&url=${
            (window as any).location.href
          }`}
          title="Share on LinkedIn"
        >
          <Linkedin />
        </Link>
      </div>
    </>
  );
};

export default Share;
