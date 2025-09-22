"use client"

import type React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Utensils,
  Stethoscope,
  Activity,
  LogOut,
  PawPrint,
} from "lucide-react"

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className }: SidebarProps) {
  const { user, logout } = useAuth()
  const pathname = usePathname()

  const adminNavItems = [
    {
      title: "Panel principal",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Animales",
      href: "/admin/animals",
      icon: PawPrint,
    },
    {
      title: "Veterinario",
      href: "/admin/veterinary",
      icon: Stethoscope,
    },
  ]

  const caretakerNavItems = [
    {
      title: "Panel principal",
      href: "/caretaker/dashboard",
      icon: LayoutDashboard,
    },
  ]

  const navItems = user?.role === "VETERINARIO" ? adminNavItems : caretakerNavItems

  return (
    <div className={cn("pb-12 sidebar-gradient", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center mb-6">
            <PawPrint className="h-8 w-8 text-primary mr-2" />
            <h2 className="text-lg font-semibold tracking-tight text-primary">Zoo Tracker</h2>
          </div>
          <div className="space-y-1">
            <ScrollArea className="h-[calc(100vh-200px)]">
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className={cn("w-full justify-start mb-1", pathname === item.href && "bg-primary/10 text-primary")}
                  asChild
                >
                  <Link href={item.href}>
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.title}
                  </Link>
                </Button>
              ))}
            </ScrollArea>
          </div>
        </div>
        <div className="px-3 py-2 border-t">
          <div className="space-y-1">
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={logout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
