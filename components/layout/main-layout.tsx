"use client"

import type React from "react"

import { Sidebar } from "./sidebar"
import { Header } from "./header"

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar className="hidden border-r bg-muted/40 md:block" />
      <div className="flex flex-col">
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">{children}</main>
      </div>
    </div>
  )
}
