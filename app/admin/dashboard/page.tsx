"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PawPrint, Utensils, Syringe, AlertTriangle, Calendar, Users, Activity } from "lucide-react"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useEffect, useState } from "react"
import { useToast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import React from "react"

export default function AdminDashboard() {
  const [totalAnimales, setTotalAnimales] = useState<number | null>(null)
  const [animalesUltimoMes, setAnimalesUltimoMes] = useState<number>(0)
  const [alimentadosHoy, setAlimentadosHoy] = useState<number>(0)
  const [alimentadosAyer, setAlimentadosAyer] = useState<number>(0)
  const [porcentajeCambio, setPorcentajeCambio] = useState<number>(0)
  const [esMayor, setEsMayor] = useState<boolean>(true)
  const [vacunasPendientes, setVacunasPendientes] = useState<number>(0)
  const [alertasSalud, setAlertasSalud] = useState<number>(0)
  const [feedingChartData, setFeedingChartData] = useState<{ day: string, feedings: number }[]>([])
  const [healthChartData, setHealthChartData] = useState<
    { day: string; healthy: number; sick: number; observation: number }[]
  >([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ nombre: "", especie: "", sexo: "", edad: "" })
  const { toast } = useToast()
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" | "warning" }>({
    open: false,
    message: "",
    severity: "success",
  })
  const [formMessage, setFormMessage] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDietaModal, setShowDietaModal] = useState(false)
  const [dietaForm, setDietaForm] = useState({
    nombre: "",
    descripcion: "",
    fechaInicio: "",
    fechaFin: "",
    tipoAlimento: "",
    cantidad: "",
    animalId: "",
  })
  const [dietaMessage, setDietaMessage] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [animalesDropdown, setAnimalesDropdown] = useState<{ id: number; nombre: string }[]>([])
  const [showVacunaModal, setShowVacunaModal] = useState(false)
  const [vacunaForm, setVacunaForm] = useState({
    nombre: "",
    descripcion: "",
    fechaAplicacion: "",
    proveedor: "",
    dosis: "",
    animalId: "",
  })
  const [vacunaMessage, setVacunaMessage] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showVacunasPendientesModal, setShowVacunasPendientesModal] = useState(false)
  const [vacunasPendientesLista, setVacunasPendientesLista] = useState<any[]>([])

  useEffect(() => {
    const fetchAnimales = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return

      try {
        const res = await fetch("http://localhost:8080/api/admin/animals", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error("No se pudo obtener la lista de animales")
        const data = await res.json()
        setTotalAnimales(Array.isArray(data) ? data.length : 0)

        // Calcular animales añadidos en el último mes
        if (Array.isArray(data)) {
          const ahora = new Date()
          const haceUnMes = new Date()
          haceUnMes.setMonth(ahora.getMonth() - 1)
          const count = data.filter(
            (animal) =>
              animal.fechaIngreso &&
              new Date(animal.fechaIngreso) >= haceUnMes &&
              new Date(animal.fechaIngreso) <= ahora
          ).length
          setAnimalesUltimoMes(count)
        } else {
          setAnimalesUltimoMes(0)
        }
      } catch (err) {
        setTotalAnimales(0)
        setAnimalesUltimoMes(0)
      }
    }
    const fetchAlimentacionHoyYAyer = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return

      try {
        const res = await fetch("http://localhost:8080/api/user/alimentacion", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error("No se pudo obtener la alimentación")
        const data = await res.json()
        const hoy = new Date()
        const ayer = new Date()
        ayer.setDate(hoy.getDate() - 1)

        const idsHoy = new Set<number>()
        const idsAyer = new Set<number>()

        data.forEach((registro: any) => {
          const fecha = new Date(registro.fechaHora)
          if (
            fecha.getFullYear() === hoy.getFullYear() &&
            fecha.getMonth() === hoy.getMonth() &&
            fecha.getDate() === hoy.getDate()
          ) {
            idsHoy.add(registro.animalId)
          }
          if (
            fecha.getFullYear() === ayer.getFullYear() &&
            fecha.getMonth() === ayer.getMonth() &&
            fecha.getDate() === ayer.getDate()
          ) {
            idsAyer.add(registro.animalId)
          }
        })
        setAlimentadosHoy(idsHoy.size)
        setAlimentadosAyer(idsAyer.size)

        // Calcular porcentaje aquí
        let porcentaje = 0
        let mayor = true
        if (idsAyer.size === 0) {
          porcentaje = idsHoy.size === 0 ? 0 : 100
          mayor = idsHoy.size > 0
        } else {
          porcentaje = Math.round(((idsHoy.size - idsAyer.size) / idsAyer.size) * 100)
          mayor = idsHoy.size >= idsAyer.size
          porcentaje = Math.abs(porcentaje)
        }
        setPorcentajeCambio(porcentaje)
        setEsMayor(mayor)
      } catch (err) {
        setAlimentadosHoy(0)
        setAlimentadosAyer(0)
        setPorcentajeCambio(0)
        setEsMayor(true)
      }
    }
    const fetchVacunasPendientes = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return

      try {
        const res = await fetch("http://localhost:8080/api/vacunas", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error("No se pudo obtener las vacunas")
        const data = await res.json()

        // Contar todas las vacunas con estado === false (pendientes)
        const count = Array.isArray(data) ? data.filter((vacuna: any) => vacuna.estado === false).length : 0

        setVacunasPendientes(count)
      } catch (err) {
        setVacunasPendientes(0)
      }
    }

    const fetchAlertasSalud = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return

      try {
        const res = await fetch("http://localhost:8080/admin/estado-salud", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error("No se pudo obtener el estado de salud")
        const data = await res.json()

        // Filtrar animales con estado "Enfermo" y contar únicos por animalId
        const idsEnfermos = new Set<number>()
        data.forEach((registro: any) => {
          if (registro.estado && registro.estado.toLowerCase() === "enfermo") {
            idsEnfermos.add(registro.animalId)
          }
        })
        setAlertasSalud(idsEnfermos.size)
      } catch (err) {
        setAlertasSalud(0)
      }
    }

    const fetchFeedingChartData = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return

      try {
        const res = await fetch("http://localhost:8080/api/user/alimentacion", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error("No se pudo obtener la alimentación")
        const data = await res.json()

        // Días de la semana en orden
        const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
        // Inicializa el objeto para cada día
        const weekFeedings: { [key: string]: Set<number> } = {}
        days.forEach(day => { weekFeedings[day] = new Set() })

        // Obtén el rango de la semana actual
        const hoy = new Date()
        const primerDiaSemana = new Date(hoy)
        primerDiaSemana.setDate(hoy.getDate() - hoy.getDay()) // Domingo

        data.forEach((registro: any) => {
          const fecha = new Date(registro.fechaHora)
          // Solo cuenta si es de la semana actual
          if (fecha >= primerDiaSemana && fecha <= hoy) {
            const dayName = days[fecha.getDay()]
            weekFeedings[dayName].add(registro.animalId)
          }
        })

        // Prepara los datos para el chart
        const chartData = days.map(day => ({
          day,
          feedings: weekFeedings[day].size,
        }))
        setFeedingChartData(chartData)
      } catch (err) {
        setFeedingChartData([])
      }
    }

    const fetchHealthChartData = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return

      try {
        const res = await fetch("http://localhost:8080/admin/estado-salud", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error("No se pudo obtener el estado de salud")
        const data = await res.json()

        // Días de la semana en español
        const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
        const hoy = new Date()
        const primerDiaSemana = new Date(hoy)
        primerDiaSemana.setDate(hoy.getDate() - hoy.getDay()) // Domingo

        // Solo hasta el día actual (por ejemplo, si hoy es lunes, solo domingo y lunes)
        const diaActual = hoy.getDay() // 0=Dom, 1=Lun, etc.
        const fechasSemana = Array.from({ length: diaActual + 1 }).map((_, i) => {
          const d = new Date(primerDiaSemana)
          d.setDate(primerDiaSemana.getDate() + i)
          d.setHours(23, 59, 59, 999)
          return d
        })

        // Para cada día, calcular el último estado de cada animal hasta ese día
        const chartData = fechasSemana.map((fechaDia, idx) => {
          // Map para el último estado por animal hasta ese día
          const ultimoEstadoPorAnimal: Record<number, any> = {}

          data.forEach((registro: any) => {
            const fechaRegistro = new Date(registro.fecha)
            if (fechaRegistro <= fechaDia) {
              const animalId = registro.animalId
              if (
                !ultimoEstadoPorAnimal[animalId] ||
                new Date(ultimoEstadoPorAnimal[animalId].fecha) < fechaRegistro
              ) {
                ultimoEstadoPorAnimal[animalId] = registro
              }
            }
          })

          // Contar estados
          let healthy = 0
          let sick = 0
          let observation = 0

          Object.values(ultimoEstadoPorAnimal).forEach((registro: any) => {
            const estado = (registro.estado || "").toLowerCase()
            if (estado === "saludable") healthy++
            else if (estado === "enfermo") sick++
            else if (estado.includes("observación")) observation++
          })

          return {
            day: days[idx],
            healthy,
            sick,
            observation,
          }
        })

        setHealthChartData(chartData)
      } catch (err) {
        setHealthChartData([])
      }
    }

    fetchAnimales()
    fetchAlimentacionHoyYAyer()
    fetchVacunasPendientes()
    fetchAlertasSalud()
    fetchFeedingChartData()
    fetchHealthChartData()
  }, [])

  // Cargar animales para el dropdown cuando se abre el modal
  useEffect(() => {
    if (!showDietaModal) return
    const fetchAnimalesDropdown = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch("http://localhost:8080/api/admin/animals", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error("No se pudo obtener la lista de animales")
        const data = await res.json()
        setAnimalesDropdown(Array.isArray(data) ? data.map((a: any) => ({ id: a.id, nombre: a.nombre })) : [])
      } catch {
        setAnimalesDropdown([])
      }
    }
    fetchAnimalesDropdown()
  }, [showDietaModal])

  // Reutiliza el useEffect para cargar animales en el dropdown de vacunación
  useEffect(() => {
    if (!showVacunaModal) return
    const fetchAnimalesDropdown = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch("http://localhost:8080/api/admin/animals", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error("No se pudo obtener la lista de animales")
        const data = await res.json()
        setAnimalesDropdown(Array.isArray(data) ? data.map((a: any) => ({ id: a.id, nombre: a.nombre })) : [])
      } catch {
        setAnimalesDropdown([])
      }
    }
    fetchAnimalesDropdown()
  }, [showVacunaModal])

  const fetchVacunasPendientesLista = async () => {
    const token = localStorage.getItem("zoo_token")
    if (!token) return
    try {
      const res = await fetch("http://localhost:8080/api/vacunas", {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) throw new Error("No se pudo obtener las vacunas")
      const data = await res.json()
      // Solo las que tienen estado === false
      const pendientes = Array.isArray(data) ? data.filter((v: any) => v.estado === false) : []
      setVacunasPendientesLista(pendientes)
    } catch {
      setVacunasPendientesLista([])
    }
  }

  return (
    <ProtectedRoute allowedRoles={["VETERINARIO"]}>
      <MainLayout>
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Panel Veterinario</h2>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total animales</CardTitle>
              <PawPrint className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalAnimales !== null ? totalAnimales : "Cargando..."}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+{animalesUltimoMes}</span> en el último mes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Alimentación hoy</CardTitle>
              <Utensils className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alimentadosHoy}</div>
              <p className="text-xs text-muted-foreground">
                <span className={esMayor ? "text-green-600" : "text-red-600"}>
                  {esMayor ? "+" : "-"}
                  {porcentajeCambio}%
                </span>{" "}
                {esMayor ? "más" : "menos"} que ayer
              </p>
            </CardContent>
          </Card>

          <Card
            onClick={() => {
              fetchVacunasPendientesLista()
              setShowVacunasPendientesModal(true)
            }}
            className="cursor-pointer"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vacunas pendientes</CardTitle>
              <Syringe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{vacunasPendientes}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">Vacunas pendientes esta semana</span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Alertas de salud</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertasSalud}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600">Requieren atención</span>
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Feeding Chart */}
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Resumen de alimentación semanal</CardTitle>
              <CardDescription>Finalizaciones diarias de alimentación para la semana actual</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ChartContainer
                config={{
                  feedings: {
                    label: "Feedings",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[300px]"
              >
                <BarChart data={feedingChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="feedings" fill="var(--color-feedings)" />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Tendencias del estado de salud</CardTitle>
              <CardDescription>Distribución semanal del estado de salud</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  healthy: {
                    label: "Saludable",
                    color: "hsl(var(--chart-1))",
                  },
                  observation: {
                    label: "Bajo observación",
                    color: "hsl(var(--chart-3))",
                  },
                  sick: {
                    label: "Enfermo",
                    color: "hsl(var(--chart-5))",
                  },
                }}
                className="h-[300px]"
              >
                <LineChart data={healthChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="healthy" stroke="var(--color-healthy)" strokeWidth={2} />
                  <Line type="monotone" dataKey="observation" stroke="var(--color-observation)" strokeWidth={2} />
                  <Line type="monotone" dataKey="sick" stroke="var(--color-sick)" strokeWidth={2} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Health Status Overview */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Acciones Rápidas</CardTitle>
              <CardDescription>Tareas administrativas comunes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full justify-start" variant="outline" onClick={() => setShowModal(true)}>
                <PawPrint className="mr-2 h-4 w-4" />
                Agregar nuevo animal
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => setShowDietaModal(true)}>
                <Utensils className="mr-2 h-4 w-4" />
                Crear plan de dieta
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => setShowVacunaModal(true)}>
                <Syringe className="mr-2 h-4 w-4" />
                Agendar vacunación
              </Button>
            </CardContent>
          </Card>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Agregar nuevo animal</h2>
              {formMessage && (
                <div
                  className={`mb-4 px-4 py-2 rounded text-sm ${
                    formMessage.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                  }`}
                >
                  {formMessage.text}
                </div>
              )}
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setFormMessage(null)
                  if (!form.nombre || !form.especie || !form.sexo || !form.edad) {
                    setFormMessage({ type: "error", text: "Todos los campos son obligatorios." })
                    return
                  }
                  const token = localStorage.getItem("zoo_token")
                  if (!token) {
                    setFormMessage({ type: "error", text: "No hay token de autenticación." })
                    return
                  }
                  try {
                    const res = await fetch("http://localhost:8080/api/admin/animals", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        nombre: form.nombre,
                        especie: form.especie,
                        sexo: form.sexo,
                        edad: Number(form.edad),
                      }),
                    })
                    if (!res.ok) throw new Error("No se pudo agregar el animal")
                    setFormMessage({ type: "success", text: "Animal agregado correctamente." })
                    setForm({ nombre: "", especie: "", sexo: "", edad: "" })
                    setTimeout(() => {
                      setShowModal(false)
                      setFormMessage(null)
                    }, 1500)
                  } catch (err) {
                    setFormMessage({ type: "error", text: "Error al agregar el animal." })
                  }
                }}
                className="space-y-4"
              >
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Nombre"
                  value={form.nombre}
                  onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Especie"
                  value={form.especie}
                  onChange={e => setForm(f => ({ ...f, especie: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Sexo"
                  value={form.sexo}
                  onChange={e => setForm(f => ({ ...f, sexo: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Edad"
                  type="number"
                  min={0}
                  value={form.edad}
                  onChange={e => setForm(f => ({ ...f, edad: e.target.value }))}
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Agregar</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal para crear plan de dieta */}
        {showDietaModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Crear plan de dieta</h2>
              {dietaMessage && (
                <div
                  className={`mb-4 px-4 py-2 rounded text-sm ${
                    dietaMessage.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                  }`}
                >
                  {dietaMessage.text}
                </div>
              )}
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setDietaMessage(null)
                  // Validación simple
                  if (
                    !dietaForm.nombre ||
                    !dietaForm.descripcion ||
                    !dietaForm.fechaInicio ||
                    !dietaForm.fechaFin ||
                    !dietaForm.tipoAlimento ||
                    !dietaForm.cantidad ||
                    !dietaForm.animalId
                  ) {
                    setDietaMessage({ type: "error", text: "Todos los campos son obligatorios." })
                    return
                  }
                  const token = localStorage.getItem("zoo_token")
                  if (!token) {
                    setDietaMessage({ type: "error", text: "No hay token de autenticación." })
                    return
                  }
                  try {
                    const res = await fetch("http://localhost:8080/api/dietas", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        nombre: dietaForm.nombre,
                        descripcion: dietaForm.descripcion,
                        fechaInicio: dietaForm.fechaInicio,
                        fechaFin: dietaForm.fechaFin,
                        tipoAlimento: dietaForm.tipoAlimento,
                        cantidad: Number(dietaForm.cantidad),
                        animalId: Number(dietaForm.animalId),
                      }),
                    })
                    if (!res.ok) throw new Error("No se pudo crear el plan de dieta")
                    setDietaMessage({ type: "success", text: "Plan de dieta creado correctamente." })
                    setDietaForm({
                      nombre: "",
                      descripcion: "",
                      fechaInicio: "",
                      fechaFin: "",
                      tipoAlimento: "",
                      cantidad: "",
                      animalId: "",
                    })
                    setTimeout(() => {
                      setShowDietaModal(false)
                      setDietaMessage(null)
                    }, 1500)
                  } catch {
                    setDietaMessage({ type: "error", text: "Error al crear el plan de dieta." })
                  }
                }}
                className="space-y-4"
              >
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Nombre"
                  value={dietaForm.nombre}
                  onChange={e => setDietaForm(f => ({ ...f, nombre: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Descripción"
                  value={dietaForm.descripcion}
                  onChange={e => setDietaForm(f => ({ ...f, descripcion: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  type="date"
                  placeholder="Fecha inicio"
                  value={dietaForm.fechaInicio}
                  onChange={e => setDietaForm(f => ({ ...f, fechaInicio: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  type="date"
                  placeholder="Fecha fin"
                  value={dietaForm.fechaFin}
                  onChange={e => setDietaForm(f => ({ ...f, fechaFin: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Tipo de alimento"
                  value={dietaForm.tipoAlimento}
                  onChange={e => setDietaForm(f => ({ ...f, tipoAlimento: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  type="number"
                  min={0}
                  step={0.1}
                  placeholder="Cantidad"
                  value={dietaForm.cantidad}
                  onChange={e => setDietaForm(f => ({ ...f, cantidad: e.target.value }))}
                />
                <select
                  className="w-full border rounded px-3 py-2"
                  value={dietaForm.animalId}
                  onChange={e => setDietaForm(f => ({ ...f, animalId: e.target.value }))}
                >
                  <option value="">Selecciona un animal</option>
                  {animalesDropdown.map(animal => (
                    <option key={animal.id} value={animal.id}>
                      {animal.nombre} (ID: {animal.id})
                    </option>
                  ))}
                </select>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setShowDietaModal(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Crear</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal para agendar vacunación */}
        {showVacunaModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Agendar vacunación</h2>
              {vacunaMessage && (
                <div
                  className={`mb-4 px-4 py-2 rounded text-sm ${
                    vacunaMessage.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                  }`}
                >
                  {vacunaMessage.text}
                </div>
              )}
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setVacunaMessage(null)
                  if (
                    !vacunaForm.nombre ||
                    !vacunaForm.descripcion ||
                    !vacunaForm.fechaAplicacion ||
                    !vacunaForm.proveedor ||
                    !vacunaForm.dosis ||
                    !vacunaForm.animalId
                  ) {
                    setVacunaMessage({ type: "error", text: "Todos los campos son obligatorios." })
                    return
                  }
                  const token = localStorage.getItem("zoo_token")
                  if (!token) {
                    setVacunaMessage({ type: "error", text: "No hay token de autenticación." })
                    return
                  }
                  try {
                    const res = await fetch("http://localhost:8080/api/vacunas", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        nombre: vacunaForm.nombre,
                        descripcion: vacunaForm.descripcion,
                        fechaAplicacion: vacunaForm.fechaAplicacion,
                        proveedor: vacunaForm.proveedor,
                        dosis: vacunaForm.dosis,
                        animalId: Number(vacunaForm.animalId),
                      }),
                    })
                    if (!res.ok) throw new Error("No se pudo agendar la vacunación")
                    setVacunaMessage({ type: "success", text: "Vacunación agendada correctamente." })
                    setVacunaForm({
                      nombre: "",
                      descripcion: "",
                      fechaAplicacion: "",
                      proveedor: "",
                      dosis: "",
                      animalId: "",
                    })
                    setTimeout(() => {
                      setShowVacunaModal(false)
                      setVacunaMessage(null)
                    }, 1500)
                  } catch {
                    setVacunaMessage({ type: "error", text: "Error al agendar la vacunación." })
                  }
                }}
                className="space-y-4"
              >
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Nombre"
                  value={vacunaForm.nombre}
                  onChange={e => setVacunaForm(f => ({ ...f, nombre: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Descripción"
                  value={vacunaForm.descripcion}
                  onChange={e => setVacunaForm(f => ({ ...f, descripcion: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  type="date"
                  placeholder="Fecha de aplicación"
                  value={vacunaForm.fechaAplicacion}
                  onChange={e => setVacunaForm(f => ({ ...f, fechaAplicacion: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Proveedor"
                  value={vacunaForm.proveedor}
                  onChange={e => setVacunaForm(f => ({ ...f, proveedor: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Dosis"
                  value={vacunaForm.dosis}
                  onChange={e => setVacunaForm(f => ({ ...f, dosis: e.target.value }))}
                />
                <select
                  className="w-full border rounded px-3 py-2"
                  value={vacunaForm.animalId}
                  onChange={e => setVacunaForm(f => ({ ...f, animalId: e.target.value }))}
                >
                  <option value="">Selecciona un animal</option>
                  {animalesDropdown.map(animal => (
                    <option key={animal.id} value={animal.id}>
                      {animal.nombre} (ID: {animal.id})
                    </option>
                  ))}
                </select>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setShowVacunaModal(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Agendar</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal para ver y gestionar vacunas pendientes */}
        {showVacunasPendientesModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">Vacunas pendientes</h2>
              {vacunasPendientesLista.length === 0 ? (
                <p className="text-gray-600">No hay vacunas pendientes.</p>
              ) : (
                <table className="w-full text-sm border">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2 border">#</th>
                      <th className="p-2 border">Nombre</th>
                      <th className="p-2 border">Descripción</th>
                      <th className="p-2 border">Fecha aplicación</th>
                      <th className="p-2 border">Proveedor</th>
                      <th className="p-2 border">Dosis</th>
                      <th className="p-2 border">Animal ID</th>
                      <th className="p-2 border">Nombre del animal</th>
                      <th className="p-2 border">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vacunasPendientesLista
                      .filter((v) => v.estado === false)
                      .map((v, idx) => (
                        <tr key={v.id}>
                          <td className="p-2 border">{idx + 1}</td>
                          <td className="p-2 border">{v.nombre}</td>
                          <td className="p-2 border">{v.descripcion}</td>
                          <td className="p-2 border">{v.fechaAplicacion}</td>
                          <td className="p-2 border">{v.proveedor}</td>
                          <td className="p-2 border">{v.dosis}</td>
                          <td className="p-2 border">{v.animalId}</td>
                          <td className="p-2 border">{v.nombreAnimal}</td>
                          <td className="p-2 border">
                            <Button
                              size="sm"
                              onClick={async () => {
                                const token = localStorage.getItem("zoo_token")
                                if (!token) return
                                try {
                                  const res = await fetch(`http://localhost:8080/api/vacunas/${v.id}`, {
                                    method: "PUT",
                                    headers: {
                                      "Content-Type": "application/json",
                                      Authorization: `Bearer ${token}`,
                                    },
                                    body: JSON.stringify({
                                      ...v,
                                      estado: true,
                                    }),
                                  })
                                  if (!res.ok) throw new Error("No se pudo aplicar la vacuna")
                                  // Opcional: refresca la lista
                                  fetchVacunasPendientesLista()
                                } catch {
                                  alert("Error al aplicar la vacuna.")
                                }
                              }}
                            >
                              Aplicar vacuna
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              )}
              <div className="flex justify-end mt-4">
                <Button variant="outline" onClick={() => setShowVacunasPendientesModal(false)}>
                  Cerrar
                </Button>
              </div>
            </div>
          </div>
        )}

        <Toaster />
      </MainLayout>
    </ProtectedRoute>
  )
}
