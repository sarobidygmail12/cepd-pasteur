"use client"
import React from "react"
import Link from 'next/link'
import { Facebook, Instagram, Linkedin } from 'lucide-react'
import NewsletterForm from "./newLetter"
import { usePathname } from "next/navigation";

export default function Footer() {
  const path = usePathname();

  if(path.includes("/admin")){
    return null
  }

  return (
    <>
    <NewsletterForm />
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between">
          {/* Left column: Description and Social Links */}
          <div className="mb-8 lg:mb-0 lg:w-1/3">
            <h2 className="text-2xl font-bold mb-4">Notre mission</h2>
            <p className="text-gray-300 mb-6">
              Notre mission est de diffuser le message d'amour et de pardon de Dieu pour l'humanité. Nous nous engageons également à encourager les chrétiens à approfondir leur foi, à devenir des disciples de Jésus-Christ et à en faire d'autres.
            </p>
            <div className="flex space-x-4">
              <Link href="https://web.facebook.com/rosy.mihigo/?_rdc=1&_rdr" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-6 w-6" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="https://www.linkedin.com/in/rosy-mihigo-26a07510b" target="_blank" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="https://www.instagram.com/rosymihigombala/" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-6 w-6" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          {/* Right column: All Grouped Links */}
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Incontournables</h3>
                <ul className="space-y-2">
                  <li><Link href="/biographie" className="text-gray-300 hover:text-white transition-colors">Biographie du pasteur</Link></li>
                  <li><Link href="/enseignement" className="text-gray-300 hover:text-white transition-colors">Enseignement</Link></li>
                  <li><Link href="/chretiens-qui-fait-exploits" className="text-gray-300 hover:text-white transition-colors">Les chretiens qui fait exploits</Link></li>
                  <li><Link href="/temoignage" className="text-gray-300 hover:text-white transition-colors">Temoignage</Link></li>
                  <li><Link href="/podcast" className="text-gray-300 hover:text-white transition-colors">Podcast</Link></li>
                </ul>
              </div>
          
              <div>
                <h3 className="text-lg font-semibold mb-4">À propos</h3>
                <ul className="space-y-2">
                  <li><Link href="/condition-general-utilisation" className="text-gray-300 hover:text-white transition-colors">Condition d'utilisation</Link></li>
                  <li><Link href="/a-propos" className="text-gray-300 hover:text-white transition-colors">Qui nous sommes ?</Link></li>
                  <li><Link href="/nous-contacter" className="text-gray-300 hover:text-white transition-colors">Nous contacter</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Rejoignez-nous</h3>
                <ul className="space-y-2">
                  <li><Link href="/se-connecter" className="text-gray-300 hover:text-white transition-colors">Se connecter</Link></li>
                  <li><Link href="/s-inscrire" className="text-gray-300 hover:text-white transition-colors">S'inscrire</Link></li>
                </ul>
              </div>

            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} Our Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
    </>

  )
}

