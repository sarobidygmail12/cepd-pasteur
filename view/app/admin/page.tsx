import React from "react"
import { Metadata } from 'next'
import AdminLoginForm from '@/components/admin/Login'
import { Toaster } from "@/components/ui/toaster"

import "./admin-globals.css"

export const metadata: Metadata = {
  title: 'Admin Login',
  description: 'Login to the admin dashboard',
}

export default function AdminLoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <AdminLoginForm />
      <Toaster />
    </div>
  )
}

