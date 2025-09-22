"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "@/hooks/use-toast"
import { loginRequest } from "@/services/loginService"

export interface User {
  id: string
  email: string
  name: string
  role: "VETERINARIO" | "CUIDADOR"
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const login = async (userName: string, password: string) => {
    setLoading(true)
    try {
      const result = await loginRequest(userName, password)
      // Guarda el token y el usuario en localStorage
      localStorage.setItem("zoo_token", result.token)
      localStorage.setItem("zoo_user", JSON.stringify({
        userName: result.userName,
        role: result.role === "ROLE_ADMIN" ? "VETERINARIO" : "CUIDADOR",
      }))
      setUser({
        id: "", // Si el backend no lo manda, puedes dejarlo vacío
        email: "", // Si el backend no lo manda, puedes dejarlo vacío
        name: result.userName,
        role: result.role === "ROLE_ADMIN" ? "VETERINARIO" : "CUIDADOR",
        avatar: "/placeholder.svg?height=40&width=40",
      })
      // Redirige según el rol
      router.push(result.role === "ROLE_ADMIN" ? "/admin/dashboard" : "/caretaker/dashboard")
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem("zoo_token")
    localStorage.removeItem("zoo_user")
    setUser(null)
    router.push("/login")
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión correctamente.",
    })
  }

  useEffect(() => {
    // Cargar usuario desde localStorage si existe
    const storedUser = localStorage.getItem("zoo_user")
    if (storedUser) {
      const parsed = JSON.parse(storedUser)
      setUser({
        id: "",
        email: "",
        name: parsed.userName,
        role: parsed.role === "ROLE_ADMIN" ? "VETERINARIO" : "CUIDADOR",
        avatar: "/placeholder.svg?height=40&width=40",
      })
    }
    setLoading(false)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
