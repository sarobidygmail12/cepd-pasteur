import React  from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Metadata } from "next";
import { img } from "../Utils/img";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation - Rosy Mihigo Mbala",
  description:  "Conditions Générales d'Utilisation",
  openGraph: {
    title: "Conditions Générales d'Utilisation - Rosy Mihigo Mbala",
    description: "Conditions Générales d'Utilisation",
    images: [img("File/seo_/enseignement.png")],
  },
};

export default function CGUPage() {
  return (
    <div className="container mx-auto py-8 md:py-32">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Conditions Générales d'Utilisation - Pasteur Rozy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-2">1. Objet</h2>
            <p>Les présentes Conditions Générales d'Utilisation (CGU) régissent l'utilisation du site web Pasteur Rozy, plateforme dédiée au partage de l'évangile. En accédant à ce site, vous acceptez de vous conformer à ces CGU.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">2. Contenu</h2>
            <p>Le contenu partagé sur Pasteur Rozy est de nature religieuse et vise à diffuser l'évangile. Les utilisateurs s'engagent à respecter les croyances d'autrui et à maintenir un esprit d'ouverture et de bienveillance dans leurs interactions.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">3. Utilisation du site</h2>
            <p>Les utilisateurs s'engagent à utiliser le site de manière éthique et légale. Tout contenu offensant, discriminatoire ou contraire aux valeurs chrétiennes sera supprimé. Pasteur Rozy se réserve le droit de suspendre ou supprimer les comptes ne respectant pas ces conditions.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Propriété intellectuelle</h2>
            <p>Les contenus partagés sur Pasteur Rozy restent la propriété de leurs auteurs. En les publiant, les utilisateurs accordent à Pasteur Rozy le droit de les diffuser sur la plateforme.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">5. Protection des données personnelles</h2>
            <p>Pasteur Rozy s'engage à protéger les données personnelles de ses utilisateurs conformément au RGPD. Pour plus d'informations, veuillez consulter notre Politique de Confidentialité.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Limitation de responsabilité</h2>
            <p>Pasteur Rozy ne peut être tenu responsable des contenus publiés par les utilisateurs. Nous nous efforçons de maintenir un environnement sain et respectueux, mais nous comptons sur la vigilance de notre communauté pour signaler tout contenu inapproprié.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">7. Modification des CGU</h2>
            <p>Pasteur Rozy se réserve le droit de modifier ces CGU à tout moment. Les utilisateurs seront informés des changements significatifs.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">8. Contact</h2>
            <p>Pour toute question concernant ces CGU, veuillez nous contacter à : contact@rosy-mihigo.com  </p>
          </section>

          <p className="text-sm text-gray-600 mt-8">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
        </CardContent>
      </Card>
    </div>
  )
}

