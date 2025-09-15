import { Sidebar } from "@/components/admin/Sidebar"
import HeaderAdmin from "@/components/admin/Header"
import React,{ useState } from "react"

interface Props {
  children: React.ReactNode
}

const Layout: React.FC<Props> = ({ children }) => {

  return (
    <>
    <HeaderAdmin />
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-8 pt-6">
        {children}
      </main>
    </div>
    </>
  )
}

export default Layout

