import React from "react"
import type { Metadata } from "next";
import NewsletterSubscribers from "@/components/admin/Displaying/NewLetter";
import TotalUserList from "@/components/admin/Displaying/User";
import AlbumFavorite from "@/components/admin/Displaying/AlbumFavorite";

export const metadata: Metadata = {
  title: "Administration",
  description: "Administration",
};

export default function DashboardContent() {
  return (
    <div>
     <NewsletterSubscribers />
     <TotalUserList />
     <AlbumFavorite />
    </div>
  )
}

