"use client"
import React from "react"
import { Button } from "@/components/ui/button"
import { Menu } from 'lucide-react'
import { useSidebarStore } from "./useSidebar"

export function SidebarToggle() {
  const { toggleSidebar } = useSidebarStore()

  return (
    <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
      <Menu className="h-5 w-5" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

