"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { PawPrint, Utensils, Clock, CheckCircle, AlertCircle, Calendar, Plus, HeartPulse, Printer } from "lucide-react"
import { useEffect, useState } from "react"

export default function CaretakerDashboard() {
  const [myAnimals, setMyAnimals] = useState<any[]>([])
  const [loadingAnimals, setLoadingAnimals] = useState(true)
  const [feedingStatus, setFeedingStatus] = useState<{ [id: number]: "completado" | "pendiente" }>({})
  const [loadingFeedings, setLoadingFeedings] = useState<{ [id: number]: boolean }>({})
  const [showObsModal, setShowObsModal] = useState(false)
  const [obsAnimalId, setObsAnimalId] = useState<number | null>(null)
  const [observaciones, setObservaciones] = useState("")
  const [obsLoading, setObsLoading] = useState(false)
  const [obsError, setObsError] = useState<string | null>(null)
  const [completedFeedings, setCompletedFeedings] = useState(0)
  const [totalFeedings, setTotalFeedings] = useState(0)
  const [completionRate, setCompletionRate] = useState(0)
  const [dietas, setDietas] = useState<{ [id: number]: any }>({})
  const [showDietaModal, setShowDietaModal] = useState(false)
  const [dietaSeleccionada, setDietaSeleccionada] = useState<any>(null)
  const [estadosSalud, setEstadosSalud] = useState<{ [id: number]: any }>({})
  const [showRegistrarModal, setShowRegistrarModal] = useState(false)
  const [search, setSearch] = useState("")
  const [dietasParaImprimir, setDietasParaImprimir] = useState<any[] | null>(null)

  useEffect(() => {
    const fetchAnimals = async () => {
      setLoadingAnimals(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch("http://localhost:8080/api/admin/animals", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setMyAnimals(Array.isArray(data) ? data : [])
      } catch {
        setMyAnimals([])
      }
      setLoadingAnimals(false)
    }
    fetchAnimals()
  }, [])

  // Cargar estado de alimentación real de cada animal
  const fetchFeedingsStatus = () => {
    const token = localStorage.getItem("zoo_token")
    if (!token || myAnimals.length === 0) return

    myAnimals.forEach((animal) => {
      setLoadingFeedings(prev => ({ ...prev, [animal.id]: true }))
      fetch(`http://localhost:8080/api/user/alimentacion/animal/${animal.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.ok ? res.json() : [])
        .then(data => {
          // Obtén la fecha local de hoy en formato YYYY-MM-DD
          const today = new Date();
          const todayStr = today.getFullYear() + "-" +
            String(today.getMonth() + 1).padStart(2, "0") + "-" +
            String(today.getDate()).padStart(2, "0");

          // Compara solo la parte de la fecha
          const hasToday = Array.isArray(data)
            ? data.some((a) => a.fechaHora && a.fechaHora.slice(0, 10) === todayStr)
            : false;

          setFeedingStatus(prev => ({
            ...prev,
            [animal.id]: hasToday ? "completado" : "pendiente"
          }))
        })
        .catch(() => {
          setFeedingStatus(prev => ({ ...prev, [animal.id]: "pendiente" }))
        })
        .finally(() => {
          setLoadingFeedings(prev => ({ ...prev, [animal.id]: false }))
        })
    })
  }

  useEffect(() => {
    fetchFeedingsStatus()
  }, [myAnimals])

  useEffect(() => {
    // Calcular alimentaciones completadas y total de animales
    const fetchFeedings = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        // Obtener alimentaciones de hoy
        const res = await fetch("http://localhost:8080/api/user/alimentacion", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        const today = new Date();
        const todayStr = today.getFullYear() + "-" +
          String(today.getMonth() + 1).padStart(2, "0") + "-" +
          String(today.getDate()).padStart(2, "0");

        // Filtra alimentaciones de hoy y cuenta animales únicos
        const feedingsToday = Array.isArray(data)
          ? data.filter((f) => f.fechaHora && f.fechaHora.slice(0, 10) === todayStr)
          : [];
        const uniqueAnimals = new Set(feedingsToday.map(f => f.animalId));
        setCompletedFeedings(uniqueAnimals.size);
      } catch {
        setCompletedFeedings(0)
      }
    }

    // Obtener total de animales
    const fetchAnimals = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch("http://localhost:8080/api/admin/animals", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setTotalFeedings(Array.isArray(data) ? data.length : 0)
      } catch {
        setTotalFeedings(0)
      }
    }

    fetchFeedings()
    fetchAnimals()
  }, [])

  useEffect(() => {
    setCompletionRate(totalFeedings > 0 ? (completedFeedings / totalFeedings) * 100 : 0)
  }, [completedFeedings, totalFeedings])

  // Cargar dietas de los animales
  useEffect(() => {
    const token = localStorage.getItem("zoo_token")
    if (!token || myAnimals.length === 0) return

    myAnimals.forEach((animal) => {
      fetch(`http://localhost:8080/api/dietas/${animal.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.ok ? res.json() : null)
        .then(data => {
          if (data && data.id) {
            setDietas(prev => ({ ...prev, [animal.id]: data }))
          } else {
            setDietas(prev => ({ ...prev, [animal.id]: null }))
          }
        })
        .catch(() => {
          setDietas(prev => ({ ...prev, [animal.id]: null }))
        })
    })
  }, [myAnimals])

  // Cargar estado de salud de cada animal
  useEffect(() => {
    const token = localStorage.getItem("zoo_token")
    if (!token || myAnimals.length === 0) return

    myAnimals.forEach((animal) => {
      fetch(`http://localhost:8080/admin/estado-salud/animal/${animal.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.ok ? res.json() : [])
        .then(data => {
          // Tomar el último estado si hay varios
          if (Array.isArray(data) && data.length > 0) {
            setEstadosSalud(prev => ({
              ...prev,
              [animal.id]: data[data.length - 1]
            }))
          } else {
            setEstadosSalud(prev => ({
              ...prev,
              [animal.id]: null
            }))
          }
        })
        .catch(() => {
          setEstadosSalud(prev => ({
            ...prev,
            [animal.id]: null
          }))
        })
    })
  }, [myAnimals])

  const todayFeedings = [
    { id: 1, animal: "Leo (León)", time: "08:00", type: "Desayuno", status: "completado" },
    { id: 2, animal: "Ella (Elefante)", time: "09:00", type: "Desayuno", status: "completado" },
    { id: 3, animal: "Max (Mono)", time: "12:00", type: "Almuerzo", status: "pendiente" },
    { id: 4, animal: "Zara (Cebra)", time: "12:30", type: "Almuerzo", status: "pendiente" },
    { id: 5, animal: "Leo (León)", time: "18:00", type: "Cena", status: "programado" },
  ]

  const completedFeedingsCount = todayFeedings.filter((f) => f.status === "completado").length
  const totalFeedingsCount = todayFeedings.length
  const completionRateCount = (completedFeedingsCount / totalFeedingsCount) * 100

  // Filtrado de animales por nombre o especie
  const filteredAnimals = myAnimals.filter(animal =>
    animal.nombre.toLowerCase().includes(search.toLowerCase()) ||
    animal.especie.toLowerCase().includes(search.toLowerCase())
  )

  const handleImprimirDietas = async () => {
    const token = localStorage.getItem("zoo_token");
    if (!token) return;
    try {
      const res = await fetch("http://localhost:8080/api/dietas", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error();
      const dietas = await res.json();
      setDietasParaImprimir(dietas);
      setTimeout(() => window.print(), 300); // Espera a renderizar antes de imprimir
    } catch {
      alert("No se pudo cargar la información de dietas.");
    }
  };

  return (
    <ProtectedRoute allowedRoles={["CUIDADOR"]}>
      <MainLayout>
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Panel de Cuidador</h2>
          <div className="flex items-center space-x-2">
            <Button onClick={() => setShowRegistrarModal(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Registrar Alimentación
            </Button>
            <Button variant="outline" onClick={handleImprimirDietas}>
              <Printer className="mr-2 h-4 w-4" />
              Imprimir dietas
            </Button>
          </div>
        </div>

        {/* Tarjetas de Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mis Animales</CardTitle>
              <PawPrint className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loadingAnimals ? "..." : myAnimals.length}
              </div>
              <p className="text-xs text-muted-foreground">Animales a tu cuidado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Alimentaciones de Hoy</CardTitle>
              <Utensils className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {completedFeedings}/{totalFeedings}
              </div>
              <Progress value={completionRate} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tareas Pendientes</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {
                  // Cuenta los animales con estado pendiente
                  myAnimals.filter(a => feedingStatus[a.id] === "pendiente").length
                }
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">
                  {myAnimals.filter(a => feedingStatus[a.id] === "pendiente").length === 1
                    ? "animal falta por alimentar"
                    : "animales faltan por alimentar"}
                </span>
              </p>
              {/* Lista los nombres de los animales pendientes */}
              <ul className="mt-2 text-xs text-muted-foreground">
                {myAnimals
                  .filter(a => feedingStatus[a.id] === "pendiente")
                  .map(a => (
                    <li key={a.id}>• {a.nombre}</li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4">
          {/* Agenda de Alimentación de Hoy */}
          <Card className="w-full mt-4">
            <CardHeader>
              <CardTitle>Agenda de Alimentación de Hoy</CardTitle>
              <CardDescription>
                Tus tareas de alimentación para {new Date().toLocaleDateString("es-ES")}
              </CardDescription>
              <div className="mt-4">
                <input
                  type="text"
                  className="w-full md:w-1/3 border rounded p-2"
                  placeholder="Buscar por nombre o especie..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              {loadingAnimals ? (
                <div>Cargando animales...</div>
              ) : filteredAnimals.length === 0 ? (
                <div>No hay animales asignados.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full border-separate border-spacing-y-2">
                    <thead>
                      <tr className="bg-muted">
                        <th className="px-3 py-2 font-bold text-center">Foto</th>
                        <th className="px-3 py-2 font-bold text-center">Nombre</th>
                        <th className="px-3 py-2 font-bold text-center">Especie</th>
                        <th className="px-3 py-2 font-bold text-center">Sexo</th>
                        <th className="px-3 py-2 font-bold text-center">Edad</th>
                        <th className="px-3 py-2 font-bold text-center">Fecha Ingreso</th>
                        <th className="px-3 py-2 font-bold text-center">Dieta</th>
                        <th className="px-3 py-2 font-bold text-center">Estado Salud</th>
                        <th className="px-3 py-2 font-bold text-center">Alimentación</th>
                        <th className="px-3 py-2 font-bold text-center"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAnimals.map((animal) => (
                        <tr key={animal.id} className="bg-white rounded-lg shadow-sm">
                          <td className="px-3 py-2 align-middle text-center">
                            <img
                              src={`data:image/jpeg;base64,${animal.imagenBase64}`}
                              alt={animal.nombre}
                              className="w-[50px] h-[50px] rounded-full object-cover border mx-auto"
                            />
                          </td>
                          <td className="px-3 py-2 align-middle font-medium text-center">{animal.nombre}</td>
                          <td className="px-3 py-2 align-middle text-center">{animal.especie}</td>
                          <td className="px-3 py-2 align-middle text-center">{animal.sexo}</td>
                          <td className="px-3 py-2 align-middle text-center">{animal.edad}</td>
                          <td className="px-3 py-2 align-middle text-center">{animal.fechaIngreso}</td>
                          <td className="px-3 py-2 align-middle text-center">
                            {dietas[animal.id] ? (
                              <Button
                                variant="outline"
                                className="flex items-center mx-auto"
                                onClick={() => {
                                  setDietaSeleccionada(dietas[animal.id])
                                  setShowDietaModal(true)
                                }}
                              >
                                <Utensils className="w-4 h-4 mr-2" />
                                Dieta
                              </Button>
                            ) : (
                              <span className="text-sm text-muted-foreground font-semibold">Por asignar</span>
                            )}
                          </td>
                          <td className="px-3 py-2 align-middle text-center">
                            <div className="flex items-center justify-center">
                              <div className="w-4 h-4 mr-1 text-red-500" />
                              {estadosSalud[animal.id]?.estado ? (
                                <Badge
                                  className={`
                                    text-xs font-bold select-none pointer-events-none
                                    ${
                                      estadosSalud[animal.id].estado === "Enfermo"
                                        ? "bg-red-500 text-white"
                                        : estadosSalud[animal.id].estado === "Bajo observación"
                                        ? "bg-orange-400 text-white"
                                        : estadosSalud[animal.id].estado === "Saludable"
                                        ? "bg-green-500 text-white"
                                        : "bg-gray-200 text-black"
                                    }
                                    hover:bg-inherit hover:text-inherit focus:bg-inherit focus:text-inherit active:bg-inherit active:text-inherit
                                  `}
                                >
                                  {estadosSalud[animal.id].estado}
                                </Badge>
                              ) : (
                                <Badge className="text-sm font-bold bg-gray-200 text-black select-none pointer-events-none hover:bg-inherit hover:text-inherit">
                                  Sin registro
                                </Badge>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-2 align-middle text-center">
                            <Badge
                              variant={
                                feedingStatus[animal.id] === "completado"
                                  ? "default"
                                  : "secondary"
                              }
                              className="select-none pointer-events-none hover:bg-inherit hover:text-inherit focus:bg-inherit focus:text-inherit active:bg-inherit active:text-inherit"
                            >
                              {loadingFeedings[animal.id]
                                ? "..."
                                : feedingStatus[animal.id] === "completado"
                                ? (
                                  <>
                                    <CheckCircle className="inline mr-1 w-4 h-4 text-white" />
                                    Completado
                                  </>
                                )
                                : (
                                  <>
                                    <Clock className="inline mr-1 w-4 h-4 text-black" />
                                    Pendiente
                                  </>
                                )
                              }
                            </Badge>
                          </td>
                          <td className="px-3 py-2 align-middle text-center">
                            {!loadingFeedings[animal.id] && feedingStatus[animal.id] === "pendiente" && (
                              <Button
                                size="sm"
                                onClick={() => {
                                  setObsAnimalId(animal.id)
                                  setShowObsModal(true)
                                  setObservaciones("")
                                  setObsError(null)
                                }}
                              >
                                Completar
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        

        {/* Modal de observaciones */}
        {showObsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Registrar Alimentación</h2>
              <label className="block mb-2 font-semibold">Observaciones</label>
              <textarea
                className="w-full border rounded p-2 mb-4"
                rows={3}
                value={observaciones}
                onChange={e => setObservaciones(e.target.value)}
                placeholder="Ingrese observaciones (opcional)"
              />
              {obsError && (
                <div className="mb-2 text-red-600 text-sm">{obsError}</div>
              )}
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowObsModal(false)
                    setObsAnimalId(null)
                    setObservaciones("")
                    setObsError(null)
                  }}
                  disabled={obsLoading}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={async () => {
                    setObsError(null)
                    setObsLoading(true)
                    const token = localStorage.getItem("zoo_token")
                    if (!token || !obsAnimalId) {
                      setObsError("Error de autenticación.")
                      setObsLoading(false)
                      return
                    }
                    try {
                      const res = await fetch("http://localhost:8080/api/user/alimentacion", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                          animalId: obsAnimalId,
                          observaciones,
                        }),
                      })
                      if (!res.ok) throw new Error()
                      setShowObsModal(false)
                      setObsAnimalId(null)
                      setObservaciones("")
                      // Actualiza el estado a completado
                      setFeedingStatus(prev => ({
                        ...prev,
                        [obsAnimalId]: "completado"
                      }))
                    } catch {
                      setObsError("No se pudo registrar la alimentación.")
                    }
                    setObsLoading(false)
                  }}
                  disabled={obsLoading}
                >
                  {obsLoading ? "Registrando..." : "Registrar"}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Dieta */}
        {showDietaModal && dietaSeleccionada && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Dieta asignada</h2>
              <div className="mb-2"><span className="font-semibold">Nombre:</span> {dietaSeleccionada.nombre}</div>
              <div className="mb-2"><span className="font-semibold">Descripción:</span> {dietaSeleccionada.descripcion}</div>
              <div className="mb-2"><span className="font-semibold">Tipo de alimento:</span> {dietaSeleccionada.tipoAlimento}</div>
              <div className="mb-2">
                <span className="font-semibold">Cantidad:</span> {dietaSeleccionada.cantidad} kg
              </div>
              <div className="mb-2"><span className="font-semibold">Fecha inicio:</span> {dietaSeleccionada.fechaInicio}</div>
              <div className="mb-2"><span className="font-semibold">Fecha fin:</span> {dietaSeleccionada.fechaFin}</div>
              <div className="flex justify-end mt-4">
                <Button variant="outline" onClick={() => setShowDietaModal(false)}>
                  Cerrar
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Modal para Registrar Alimentación manual */}
        {showRegistrarModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Registrar Alimentación</h2>
              <label className="block mb-2 font-semibold">Animal</label>
              <select
                className="w-full border rounded p-2 mb-4"
                value={obsAnimalId ?? ""}
                onChange={e => setObsAnimalId(Number(e.target.value))}
              >
                <option value="" disabled>Seleccione un animal</option>
                {myAnimals.map(animal => (
                  <option key={animal.id} value={animal.id}>
                    {animal.nombre} ({animal.especie})
                  </option>
                ))}
              </select>
              <label className="block mb-2 font-semibold">Observaciones</label>
              <textarea
                className="w-full border rounded p-2 mb-4"
                rows={3}
                value={observaciones}
                onChange={e => setObservaciones(e.target.value)}
                placeholder="Ingrese observaciones (opcional)"
              />
              {obsError && (
                <div className="mb-2 text-red-600 text-sm">{obsError}</div>
              )}
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowRegistrarModal(false)
                    setObsAnimalId(null)
                    setObservaciones("")
                    setObsError(null)
                  }}
                  disabled={obsLoading}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={async () => {
                    setObsError(null)
                    setObsLoading(true)
                    const token = localStorage.getItem("zoo_token")
                    if (!token || !obsAnimalId) {
                      setObsError("Seleccione un animal.")
                      setObsLoading(false)
                      return
                    }
                    try {
                      const res = await fetch("http://localhost:8080/api/user/alimentacion", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                          animalId: obsAnimalId,
                          observaciones,
                        }),
                      })
                      if (!res.ok) throw new Error()
                      setShowRegistrarModal(false)
                      setObsAnimalId(null)
                      setObservaciones("")
                      // Actualiza la tabla automáticamente
                      fetchFeedingsStatus()
                    } catch {
                      setObsError("No se pudo registrar la alimentación.")
                    }
                    setObsLoading(false)
                  }}
                  disabled={obsLoading}
                >
                  {obsLoading ? "Registrando..." : "Registrar"}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Reporte de Dietas para Imprimir */}
        {dietasParaImprimir && (
          <div className="fixed inset-0 bg-white z-[9999] p-8 overflow-auto print:block" style={{display: "block"}}>
            <h2 className="text-2xl font-bold mb-4">Reporte de Dietas de Animales</h2>
            <table className="min-w-full border mb-8">
              <thead>
                <tr>
                  <th className="border px-2 py-1">#</th>
                  <th className="border px-2 py-1">Animal</th>
                  <th className="border px-2 py-1">Especie</th>
                  <th className="border px-2 py-1">Nombre Dieta</th>
                  <th className="border px-2 py-1">Descripción</th>
                  <th className="border px-2 py-1">Tipo Alimento</th>
                  <th className="border px-2 py-1">Cantidad</th>
                  <th className="border px-2 py-1">Inicio</th>
                  <th className="border px-2 py-1">Fin</th>
                </tr>
              </thead>
              <tbody>
                {dietasParaImprimir.map((d, idx) => {
                  const animal = myAnimals.find(a => a.id === d.animalId);
                  return (
                    <tr key={d.id}>
                      <td className="border px-2 py-1">{idx + 1}</td>
                      <td className="border px-2 py-1">{animal?.nombre || d.animalId}</td>
                      <td className="border px-2 py-1">{animal?.especie || ""}</td>
                      <td className="border px-2 py-1">{d.nombre}</td>
                      <td className="border px-2 py-1">{d.descripcion}</td>
                      <td className="border px-2 py-1">{d.tipoAlimento}</td>
                      <td className="border px-2 py-1">{d.cantidad} kg</td>
                      <td className="border px-2 py-1">{d.fechaInicio}</td>
                      <td className="border px-2 py-1">{d.fechaFin}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex justify-end">
              <Button onClick={() => setDietasParaImprimir(null)}>Cerrar</Button>
            </div>
          </div>
        )}
      </MainLayout>
    </ProtectedRoute>
  )
}
