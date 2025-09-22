"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PawPrint, Plus, Search, MoreHorizontal, Edit, Eye, Trash2, Filter } from "lucide-react"
import { useEffect, useState } from "react"

export default function AnimalsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [animals, setAnimals] = useState<any[]>([])
  const [healthMap, setHealthMap] = useState<Record<number, string>>({})
  const [weightMap, setWeightMap] = useState<Record<number, number | null>>({})
  const [showAddModal, setShowAddModal] = useState(false)
  const [addForm, setAddForm] = useState({
    nombre: "",
    especie: "",
    sexo: "",
    edad: "",
    imagen: null as File | null,
  })
  const [addMessage, setAddMessage] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editForm, setEditForm] = useState({
    id: "",
    nombre: "",
    especie: "",
    sexo: "",
    edad: "",
    imagen: null as File | null, // <--- Añade esto
  })
  const [editMessage, setEditMessage] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [animalToDelete, setAnimalToDelete] = useState<number | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // Fetch animals
  useEffect(() => {
    const fetchAnimals = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch("http://localhost:8080/api/admin/animals", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error("No se pudo obtener los animales")
        const data = await res.json()
        setAnimals(Array.isArray(data) ? data : [])
      } catch {
        setAnimals([])
      }
    }
    fetchAnimals()
  }, [])

  // Fetch health status for each animal
  useEffect(() => {
    const fetchHealth = async (animalId: number) => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/admin/estado-salud/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        // Tomar el último estado si hay varios
        if (Array.isArray(data) && data.length > 0) {
          setHealthMap(prev => ({
            ...prev,
            [animalId]: data[data.length - 1].estado || "Desconocido",
          }))
        } else {
          setHealthMap(prev => ({
            ...prev,
            [animalId]: "Desconocido",
          }))
        }
      } catch {
        setHealthMap(prev => ({
          ...prev,
          [animalId]: "Desconocido",
        }))
      }
    }
    animals.forEach(animal => fetchHealth(animal.id))
  }, [animals])

  // Fetch weight for each animal
  useEffect(() => {
    const fetchWeight = async (animalId: number) => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/api/user/peso/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          // Buscar el registro con la fecha más reciente
          const mostRecent = data.reduce((a, b) =>
            new Date(a.fechaHora) > new Date(b.fechaHora) ? a : b
          )
          setWeightMap(prev => ({
            ...prev,
            [animalId]: mostRecent.peso,
          }))
        } else {
          setWeightMap(prev => ({
            ...prev,
            [animalId]: null,
          }))
        }
      } catch {
        setWeightMap(prev => ({
          ...prev,
          [animalId]: null,
        }))
      }
    }
    animals.forEach(animal => fetchWeight(animal.id))
  }, [animals])

  const filteredAnimals = animals.filter(
    (animal) =>
      animal.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.especie.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getHealthBadgeVariant = (health: string) => {
    switch (health.toLowerCase()) {
      case "saludable":
        return "default"
      case "bajo observación":
        return "secondary"
      case "enfermo":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <ProtectedRoute allowedRoles={["VETERINARIO"]}>
      <MainLayout>
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Gestión de Animales</h2>
          <div className="flex items-center space-x-2">
            <Button onClick={() => setShowAddModal(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Agregar Animal
            </Button>
          </div>
        </div>
        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Animales</CardTitle>
              <PawPrint className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{animals.length}</div>
              <p className="text-xs text-muted-foreground">En todas las especies</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saludables</CardTitle>
              <div className="w-4 h-4 bg-green-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Object.values(healthMap).filter((h) => h && h.toLowerCase() === "saludable").length}
              </div>
              <p className="text-xs text-muted-foreground">
                {animals.length > 0
                  ? Math.round(
                      (Object.values(healthMap).filter((h) => h && h.toLowerCase() === "saludable").length /
                        animals.length) *
                        100,
                    )
                  : 0}
                % del total
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bajo Observación</CardTitle>
              <div className="w-4 h-4 bg-orange-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Object.values(healthMap).filter((h) => h && h.toLowerCase().includes("observación")).length}
              </div>
              <p className="text-xs text-muted-foreground">En monitoreo</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enfermos</CardTitle>
              <div className="w-4 h-4 bg-red-500 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Object.values(healthMap).filter((h) => h && h.toLowerCase() === "enfermo").length}
              </div>
              <p className="text-xs text-muted-foreground">Atención inmediata</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Todos los Animales</CardTitle>
            <CardDescription>Administra todos los animales del zoológico</CardDescription>
            <div className="flex items-center space-x-2">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar animales..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filtrar
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Especie</TableHead>
                  <TableHead>Edad</TableHead>
                  <TableHead>Sexo</TableHead>
                  <TableHead>Estado de Salud</TableHead>
                  <TableHead>Peso</TableHead>
                  <TableHead>Fecha Ingreso</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAnimals.map((animal) => (
                  <TableRow key={animal.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center space-x-2">
                        {animal.imagenBase64 ? (
                          <img
                            src={`data:image/jpeg;base64,${animal.imagenBase64}`}
                            alt={animal.nombre}
                            className="w-10 h-10 rounded-full object-cover border"
                            style={{ width: 40, height: 40 }}
                          />
                        ) : (
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <PawPrint className="w-5 h-5 text-primary" />
                          </div>
                        )}
                        <span>{animal.nombre}</span>
                      </div>
                    </TableCell>
                    <TableCell>{animal.especie}</TableCell>
                    <TableCell>{animal.edad} años</TableCell>
                    <TableCell>{animal.sexo}</TableCell>
                    <TableCell>
                      <Badge variant={getHealthBadgeVariant(healthMap[animal.id] || "Desconocido")}>
                        {healthMap[animal.id] || "Desconocido"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {weightMap[animal.id] !== null && weightMap[animal.id] !== undefined ? (
                        `${weightMap[animal.id]} kg`
                      ) : (
                        <span className="text-muted-foreground italic">Sin datos</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {animal.fechaIngreso ? new Date(animal.fechaIngreso).toLocaleDateString() : "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={async () => {
                              const token = localStorage.getItem("zoo_token")
                              if (!token) return
                              try {
                                const res = await fetch(`http://localhost:8080/api/admin/animals/${animal.id}`, {
                                  headers: { Authorization: `Bearer ${token}` },
                                })
                                if (!res.ok) throw new Error()
                                const data = await res.json()
                                setEditForm({
                                  id: data.id,
                                  nombre: data.nombre,
                                  especie: data.especie,
                                  sexo: data.sexo,
                                  edad: data.edad,
                                  imagen: null,
                                })
                                setEditMessage(null)
                                setShowEditModal(true)
                              } catch {
                                // Manejo de error opcional
                              }
                            }}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Editar Animal
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                              setAnimalToDelete(animal.id)
                              setShowDeleteModal(true)
                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar Animal
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Agregar nuevo animal</h2>
              {addMessage && (
                <div
                  className={`mb-4 px-4 py-2 rounded text-sm ${
                    addMessage.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                  }`}
                >
                  {addMessage.text}
                </div>
              )}
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setAddMessage(null)
                  if (!addForm.nombre || !addForm.especie || !addForm.sexo || !addForm.edad || !addForm.imagen) {
                    setAddMessage({ type: "error", text: "Todos los campos son obligatorios." })
                    return
                  }
                  const token = localStorage.getItem("zoo_token")
                  if (!token) {
                    setAddMessage({ type: "error", text: "No hay token de autenticación." })
                    return
                  }
                  try {
                    const formData = new FormData()
                    formData.append("nombre", addForm.nombre)
                    formData.append("especie", addForm.especie)
                    formData.append("sexo", addForm.sexo)
                    formData.append("edad", addForm.edad)
                    formData.append("imagen", addForm.imagen) // Aquí va la imagen

                    const res = await fetch("http://localhost:8080/api/admin/animals", {
                      method: "POST",
                      headers: {
                        Authorization: `Bearer ${token}`,
                        // No pongas Content-Type, el navegador lo pone automáticamente
                      },
                      body: formData,
                    })
                    if (!res.ok) throw new Error("No se pudo agregar el animal")
                    const newAnimal = await res.json()
                    setAnimals(prev => [...prev, newAnimal])
                    setShowAddModal(false)
                    setAddMessage(null)
                  } catch {
                    setAddMessage({ type: "error", text: "Error al agregar el animal." })
                  }
                }}
                className="space-y-4"
              >
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Nombre"
                  value={addForm.nombre}
                  onChange={e => setAddForm(f => ({ ...f, nombre: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Especie"
                  value={addForm.especie}
                  onChange={e => setAddForm(f => ({ ...f, especie: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Sexo"
                  value={addForm.sexo}
                  onChange={e => setAddForm(f => ({ ...f, sexo: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Edad"
                  type="number"
                  min={0}
                  value={addForm.edad}
                  onChange={e => setAddForm(f => ({ ...f, edad: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  type="file"
                  accept="image/*"
                  onChange={e => setAddForm(f => ({ ...f, imagen: e.target.files?.[0] || null }))}
                  required
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Agregar</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Editar animal</h2>
              {editMessage && (
                <div
                  className={`mb-4 px-4 py-2 rounded text-sm ${
                    editMessage.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                  }`}
                >
                  {editMessage.text}
                </div>
              )}
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setEditMessage(null)
                  if (!editForm.nombre || !editForm.especie || !editForm.sexo || !editForm.edad) {
                    setEditMessage({ type: "error", text: "Todos los campos son obligatorios." })
                    return
                  }
                  const token = localStorage.getItem("zoo_token")
                  if (!token) {
                    setEditMessage({ type: "error", text: "No hay token de autenticación." })
                    return
                  }
                  try {
                    let res
                    if (editForm.imagen) {
                      // Si hay nueva imagen, usa FormData
                      const formData = new FormData()
                      formData.append("nombre", editForm.nombre)
                      formData.append("especie", editForm.especie)
                      formData.append("sexo", editForm.sexo)
                      formData.append("edad", editForm.edad)
                      formData.append("imagen", editForm.imagen)
                      res = await fetch(`http://localhost:8080/api/admin/animals/${editForm.id}`, {
                        method: "PUT",
                        headers: {
                          Authorization: `Bearer ${token}`,
                        },
                        body: formData,
                      })
                    } else {
                      // Si no hay nueva imagen, envía JSON
                      res = await fetch(`http://localhost:8080/api/admin/animals/${editForm.id}`, {
                        method: "PUT",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                          nombre: editForm.nombre,
                          especie: editForm.especie,
                          sexo: editForm.sexo,
                          edad: Number(editForm.edad),
                        }),
                      })
                    }
                    if (!res.ok) throw new Error("No se pudo editar el animal")
                    setEditMessage({ type: "success", text: "Animal editado correctamente." })
                    setTimeout(() => {
                      setShowEditModal(false)
                      setEditMessage(null)
                      window.location.reload()
                    }, 1500)
                  } catch {
                    setEditMessage({ type: "error", text: "Error al editar el animal." })
                  }
                }}
                className="space-y-4"
              >
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Nombre"
                  value={editForm.nombre}
                  onChange={e => setEditForm(f => ({ ...f, nombre: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Especie"
                  value={editForm.especie}
                  onChange={e => setEditForm(f => ({ ...f, especie: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Sexo"
                  value={editForm.sexo}
                  onChange={e => setEditForm(f => ({ ...f, sexo: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Edad"
                  type="number"
                  min={0}
                  value={editForm.edad}
                  onChange={e => setEditForm(f => ({ ...f, edad: e.target.value }))}
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  type="file"
                  accept="image/*"
                  onChange={e => setEditForm(f => ({ ...f, imagen: e.target.files?.[0] || null }))}
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setShowEditModal(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Guardar</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">¿Eliminar animal?</h2>
              <p className="mb-4">¿Estás seguro de que deseas eliminar este animal? Esta acción no se puede deshacer.</p>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
                  Cancelar
                </Button>
                <Button
                  variant="destructive"
                  onClick={async () => {
                    const token = localStorage.getItem("zoo_token")
                    if (!token || !animalToDelete) return
                    try {
                      const res = await fetch(`http://localhost:8080/api/admin/animals/${animalToDelete}`, {
                        method: "DELETE",
                        headers: { Authorization: `Bearer ${token}` },
                      })
                      if (!res.ok) throw new Error()
                      setShowDeleteModal(false)
                      setAnimalToDelete(null)
                      window.location.reload()
                    } catch {
                      setShowDeleteModal(false)
                      setAnimalToDelete(null)
                      alert("Error al eliminar el animal.")
                    }
                  }}
                >
                  Eliminar
                </Button>
              </div>
            </div>
          </div>
        )}
      </MainLayout>
    </ProtectedRoute>
  )
}
