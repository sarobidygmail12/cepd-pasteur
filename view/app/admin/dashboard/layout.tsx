import React from "react";
import type { Metadata } from "next";
import LayoutAdmin from "@/components/admin/Layout";
import { Toaster } from "@/components/ui/toaster"
import "../admin-globals.css"

export const metadata: Metadata = {
  title: "Admin - Rosy Mihigo Mbala",
  description: "Administration",
};

export default function adminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <LayoutAdmin>
        {children}
        <Toaster />
      </LayoutAdmin>
  );
}
