"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import {sidebarItems} from "@/config/app-admin"
import { useSidebarStore } from "./useSidebar"
import React from "react"

export function Sidebar() {
  const pathname = usePathname()
  const { isOpen, toggleSidebar } = useSidebarStore()

  const handleToogleSidebar = () => {
    if (isOpen){
      toggleSidebar()
    }
  }

  return (
    <>
      <Sheet open={isOpen} onOpenChange={toggleSidebar}>
        <SheetContent side="left" className="p-0">
          <SidebarContent pathname={pathname} closeSidebar={handleToogleSidebar} />
        </SheetContent>
      </Sheet>
      <aside className="hidden md:block bg-gray-800 text-white w-64 min-h-screen">
        <SidebarContent pathname={pathname} closeSidebar={handleToogleSidebar} />
      </aside>
    </>
  )
}

function SidebarContent({ pathname, closeSidebar }: { pathname: string, closeSidebar: () => void }) {
  return (
    <ScrollArea className="h-full py-6 px-3">
      <nav className="space-y-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center space-x-2 p-2 rounded-lg transition-colors duration-200 ${
              pathname === item.href
                ? "bg-gray-700 text-white"
                : "text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
            onClick={closeSidebar}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </ScrollArea>
  )
}

