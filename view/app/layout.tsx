import React from "react";
import type { Metadata } from "next";
import ProviderRedux from "./Store/Provider";
import Header from "./Component/Header/index";
import Footer from "./Component/Footer";
import NextTopLoader from "nextjs-toploader";
import moment from "moment";
import { img } from "@/app/Utils/img";
import Provider from "@/app/Component/Provider";
import { Rowdies } from 'next/font/google'
import { Toaster } from "@/components/ui/toaster"
import "./globals.css";
import "./globals.icon.css";

moment.locale("fr");

const rowdies = Rowdies({
  subsets: ['latin'],
  variable: '--font-rowdies',
  weight: "300"
})


export const metadata: Metadata = {
  title: "Rosy Mihigo Mbala",
  description:
    "L'enseignement est un pilier fondamental pour le développement individuel et collectif, façonnant les esprits, guidant les valeurs et ouvrant des horizons pour un avenir meilleur.",
  openGraph: {
    title: "Rosy Mihigo Mbala",
    description:
      "L'enseignement est un pilier fondamental pour le développement individuel et collectif, façonnant les esprits, guidant les valeurs et ouvrant des horizons pour un avenir meilleur.",
    images: [img("File/seo_/pasteur-rosy.png")],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <NextTopLoader
          color="#f8b83f"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
        />
          <ProviderRedux>
            <Provider>
              <Header />
                <div className={rowdies.className}>
                  {children}
                </div>
              <Footer />
            </Provider>
          </ProviderRedux>
          <Toaster />
      </body>
    </html>
  );
}
