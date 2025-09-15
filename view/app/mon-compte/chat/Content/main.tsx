"use client";
import React, { Suspense, memo } from "react";
import Redirect from "@/app/Component/Redirect";
import Child from "./child";

const Content = memo(function Content() {
  return (
    <div>
      <div className="head">
        <div className="container">
          <h1 
           className="text-2xl font-bold mb-4 text-white"
          >Liste des Canaux de Discussion</h1>
          <p className="text-white">
            Une compilation des différentes plateformes et espaces de discussion où les membres peuvent échanger des idées, poser des questions et partager des expériences. Ces canaux incluent des forums en ligne, des groupes sur les réseaux sociaux et des applications de messagerie, favorisant ainsi le dialogue et le soutien mutuel au sein de la communauté.
          </p>
        </div>
      </div>
      <div className="container list-content">
        <Suspense
          fallback={
            <>
              <div className="skeleton horizontal" />
              <br />
              <div className="skeleton horizontal" />
              <br />
              <div className="skeleton horizontal" />
              <br />
              <div className="skeleton horizontal" />
              <br />
              <div className="skeleton horizontal" />
            </>
          }
        >
          <Child />
        </Suspense>
      </div>
      <Redirect />
    </div>
  );
});

export default Content;
