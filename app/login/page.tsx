"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PawPrint, Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { loginRequest } from "@/services/loginService"

interface LoginForm {
  userName: string
  password: string
}

export default function LoginPage() {
  const { login, loading } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>()

  const onSubmit = async (data: LoginForm) => {
    setIsSubmitting(true)
    setErrorMsg(null)
    try {
      await login(data.userName, data.password)
      // El contexto se encarga de la redirección y almacenamiento
    } catch (error: any) {
      setErrorMsg(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-900 p-4"
      style={{
        backgroundImage: "url('/zoologico.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Card className="w-full max-w-md bg-white/90 backdrop-blur">
        <CardHeader className="space-y-1 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-full bg-primary/10">
              <PawPrint className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Zoo Tracker</CardTitle>
          <CardDescription>
            Inicie sesión en su cuenta para continuar</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="userName">Usuario</Label>
              <Input
                id="userName"
                type="text"
                placeholder="introduzca su usuario"
                {...register("userName", {
                  required: "El usuario es requerido",
                })}
              />
              {errors.userName && <p className="text-sm text-red-600">{errors.userName.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Constraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="Introduzca su contraseña"
                {...register("password", {
                  required: "Password is required",
                })}
              />
              {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full nature-gradient text-white" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

