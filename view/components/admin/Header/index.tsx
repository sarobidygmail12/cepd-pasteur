"use client"
import { Button } from "@/components/ui/button"
import { LogOut } from 'lucide-react'
import { SidebarToggle } from "@/components/admin/Sidebar/SideBar-Toggle"
import React from "react"

export default function HeaderAdmin() {

  const handleLogout = () => {
    window.location.href = "/admin"
  }

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center">
      <div className="flex items-center">
        <SidebarToggle />
        <h1 className="text-xl font-bold ml-2">Tableau de bord</h1>
      </div>
      <Button variant="outline" onClick={handleLogout}>
        <LogOut className="mr-2 h-4 w-4" /> Déconnexion
      </Button>
    </header>
  )
}

