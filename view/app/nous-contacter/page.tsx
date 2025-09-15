import React from "react"
import FormulaireContact from './FormulaireContact'
import { MapPin, Mail } from 'lucide-react'
import { Metadata } from "next";
import { img } from "../Utils/img";

export const metadata: Metadata = {
  title: "Contact - Rosy Mihigo Mbala",
  description: "Contactez-nous pour toute question",
  openGraph: {
    title: "Contact - Rosy Mihigo Mbala",
    description: "Contactez-nous pour toute question",
    images: [img("File/seo_/enseignement.png")],
  },
};

export default function PageContact() {
  return (
    <div className="mx-auto px-4 py-16 md:py-32">
      <h1 className="text-4xl font-bold text-center mb-12 text-[#f8a820]">Contactez-nous</h1>
      <div className="grid md:grid-cols-2 justify-center gap-12">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-[#048b9a]">Prenez contact</h2>
            <p className="text-black">
              Nous serions ravis d'avoir de vos nouvelles. Veuillez remplir ce formulaire ou utiliser nos coordonnées ci-dessous.
            </p>
          </div>
          <FormulaireContact />
        </div>
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4  text-[#048b9a]">Informations de contacts</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="text-primary  text-[#048b9a]" />
                <span className="text-black">Madagascar</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-primary  text-[#048b9a]" />
                <span className="text-black">contact@rosy-mihigo.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

