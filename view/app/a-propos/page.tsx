import React from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { User, Eye, Users } from 'lucide-react'

export default function PasteurRosyMihigo() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Section 1: Image arrondie et texte */}
      <section className="flex flex-col md:flex-row items-center justify-between mb-16">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <Image
            src="/placeholder.svg?height=400&width=400"
            alt="Pasteur Rosy Mihigo"
            width={400}
            height={400}
            className="rounded-full"
          />
        </div>
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold mb-4 flex items-center text-[#048b9a]">
            <User className="mr-2 text-[#048b9a]" />
            Pasteur Rosy Mihigo
          </h1>
          <p className="text-xl text-black">
            Bienvenue sur le site de partage de l'évangile de Pasteur Rosy Mihigo. Nous sommes dédiés à répandre la parole de Dieu et à inspirer les gens à travers le monde.
          </p>
        </div>
      </section>

      {/* Section 2: Notre vision */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center text-[#048b9a]">
          <Eye className="mr-2 text-[#048b9a]" />
          Notre Vision
        </h2>
            <p className="text-lg text-black">
              Notre vision est de toucher les cœurs et les esprits des gens avec le message de l'amour de Dieu. Nous croyons en la puissance transformatrice de l'évangile et nous nous efforçons de créer une communauté unie dans la foi, l'espérance et l'amour.
            </p>
      </section>

      {/* Section 3: Équipe groupée */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center text-[#048b9a]">
          <Users className="mr-2 text-[#048b9a]" />
          Notre Équipe
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center justify-center">
          {[
            { name: "Pasteur Rosy Mihigo", role: "Fondateur et Leader", image: "rosy-mihigo" },
            { name: "Jean Dupont", role: "Coordinateur des Ministères", image: "jean-dupont" },
            { name: "Marie Lambert", role: "Responsable de l'Enseignement", image: "marie-lambert" },
            { name: "Pierre Martin", role: "Directeur de la Louange", image: "pierre-martin" },
            { name: "Sophie Lefebvre", role: "Coordinatrice des Événements", image: "sophie-lefebvre" },
            { name: "Luc Tremblay", role: "Responsable de l'Évangélisation", image: "luc-tremblay" }
          ].map((member, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <Image
                  src={`/placeholder.svg?height=150&width=150&text=${member.image}`}
                  alt={member.name}
                  width={150}
                  height={150}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold mb-2 text-center text-[#048b9a]">{member.name}</h3>
                <p className="text-gray-600 text-center">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}

