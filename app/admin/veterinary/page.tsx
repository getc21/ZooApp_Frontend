"use client"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Trash2 } from "lucide-react"
import * as ResizablePrimitive from 'react-resizable-panels';

export default function VeterinarioPage() {
  const [animales, setAnimales] = useState<any[]>([])
  const [animalId, setAnimalId] = useState("")
  const [tab, setTab] = useState("revisiones")
  const [showAddRevision, setShowAddRevision] = useState(false)
  const [revisiones, setRevisiones] = useState<any[]>([])
  const [loadingRevisiones, setLoadingRevisiones] = useState(false)
  const today = new Date().toISOString().split("T")[0]
  const [revisionForm, setRevisionForm] = useState({
    fecha: today,
    motivo: "",
    diagnostico: "",
    recomendaciones: "",
    veterinario: "",
  })
  const [revisionMsg, setRevisionMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditRevision, setShowEditRevision] = useState(false)
  const [editRevisionId, setEditRevisionId] = useState<number | null>(null)
  const [editRevisionForm, setEditRevisionForm] = useState({
    fecha: today,
    motivo: "",
    diagnostico: "",
    recomendaciones: "",
    veterinario: "",
  })
  const [editRevisionMsg, setEditRevisionMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDeleteRevision, setShowDeleteRevision] = useState(false)
  const [deleteRevisionId, setDeleteRevisionId] = useState<number | null>(null)
  const [deleteRevisionMsg, setDeleteRevisionMsg] = useState<string | null>(null)
  const [historiales, setHistoriales] = useState<any[]>([])
  const [loadingHistoriales, setLoadingHistoriales] = useState(false)
  const [showAddHistorial, setShowAddHistorial] = useState(false)
  const [historialForm, setHistorialForm] = useState({
    fecha: today,
    diagnostico: "",
    tratamiento: "",
    veterinario: "",
    observaciones: "",
  })
  const [historialMsg, setHistorialMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditHistorial, setShowEditHistorial] = useState(false)
  const [editHistorialId, setEditHistorialId] = useState<number | null>(null)
  const [editHistorialForm, setEditHistorialForm] = useState({
    fecha: today,
    diagnostico: "",
    tratamiento: "",
    veterinario: "",
    observaciones: "",
  })
  const [editHistorialMsg, setEditHistorialMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDeleteHistorial, setShowDeleteHistorial] = useState(false)
  const [deleteHistorialId, setDeleteHistorialId] = useState<number | null>(null)
  const [deleteHistorialMsg, setDeleteHistorialMsg] = useState<string | null>(null)
  const [dietas, setDietas] = useState<any[]>([])
  const [loadingDietas, setLoadingDietas] = useState(false)
  const [showAddDieta, setShowAddDieta] = useState(false)
  const [dietaForm, setDietaForm] = useState({
    nombre: "",
    descripcion: "",
    fechaInicio: "",
    fechaFin: "",
    tipoAlimento: "",
    cantidad: "",
  })
  const [dietaMsg, setDietaMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditDieta, setShowEditDieta] = useState(false)
  const [editDietaId, setEditDietaId] = useState<number | null>(null)
  const [editDietaForm, setEditDietaForm] = useState({
    nombre: "",
    descripcion: "",
    fechaInicio: "",
    fechaFin: "",
    tipoAlimento: "",
    cantidad: "",
  })
  const [editDietaMsg, setEditDietaMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDeleteDieta, setShowDeleteDieta] = useState(false)
  const [deleteDietaId, setDeleteDietaId] = useState<number | null>(null)
  const [deleteDietaMsg, setDeleteDietaMsg] = useState<string | null>(null)
  const [pesos, setPesos] = useState<any[]>([])
  const [loadingPesos, setLoadingPesos] = useState(false)
  const [showAddPeso, setShowAddPeso] = useState(false)
  const [pesoForm, setPesoForm] = useState({
    peso: "",
    fechaHora: "",
    observaciones: "",
  })
  const [pesoMsg, setPesoMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditPeso, setShowEditPeso] = useState(false)
  const [editPesoId, setEditPesoId] = useState<number | null>(null)
  const [editPesoForm, setEditPesoForm] = useState({
    peso: "",
    fechaHora: "",
    observaciones: "",
  })
  const [editPesoMsg, setEditPesoMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDeletePeso, setShowDeletePeso] = useState(false)
  const [deletePesoId, setDeletePesoId] = useState<number | null>(null)
  const [deletePesoMsg, setDeletePesoMsg] = useState<string | null>(null)
  const [vacunas, setVacunas] = useState<any[]>([])
  const [loadingVacunas, setLoadingVacunas] = useState(false)
  const [showAddVacuna, setShowAddVacuna] = useState(false)
  const [vacunaForm, setVacunaForm] = useState({
    nombre: "",
    descripcion: "",
    fechaAplicacion: "",
    proveedor: "",
    dosis: "",
  })
  const [vacunaMsg, setVacunaMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditVacuna, setShowEditVacuna] = useState(false)
  const [editVacunaId, setEditVacunaId] = useState<number | null>(null)
  const [editVacunaForm, setEditVacunaForm] = useState({
    nombre: "",
    descripcion: "",
    fechaAplicacion: "",
    proveedor: "",
    dosis: "",
  })
  const [editVacunaMsg, setEditVacunaMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDeleteVacuna, setShowDeleteVacuna] = useState(false)
  const [deleteVacunaId, setDeleteVacunaId] = useState<number | null>(null)
  const [deleteVacunaMsg, setDeleteVacunaMsg] = useState<string | null>(null)
  const [archivos, setArchivos] = useState<any[]>([])
  const [loadingArchivos, setLoadingArchivos] = useState(false)
  const [showAddArchivo, setShowAddArchivo] = useState(false)
  const [archivoForm, setArchivoForm] = useState({
    nombre: "",
    descripcion: "",
    fecha: "",
    imagen: null as File | null,
  })
  const [archivoMsg, setArchivoMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditArchivo, setShowEditArchivo] = useState(false)
  const [editArchivoId, setEditArchivoId] = useState<number | null>(null)
  const [editArchivoForm, setEditArchivoForm] = useState({
    nombre: "",
    descripcion: "",
    fecha: "",
    imagen: null as File | null,
  })
  const [editArchivoMsg, setEditArchivoMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDeleteArchivo, setShowDeleteArchivo] = useState(false)
  const [deleteArchivoId, setDeleteArchivoId] = useState<number | null>(null)
  const [deleteArchivoMsg, setDeleteArchivoMsg] = useState<string | null>(null)
  const [showViewArchivo, setShowViewArchivo] = useState(false)
  const [archivoUrlToView, setArchivoUrlToView] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [estadosSalud, setEstadosSalud] = useState<any[]>([])
  const [loadingEstadosSalud, setLoadingEstadosSalud] = useState(false)
  const [showAddEstadoSalud, setShowAddEstadoSalud] = useState(false)
  const [estadoSaludForm, setEstadoSaludForm] = useState({
    descripcion: "",
    estado: "",
    fecha: "",
  })
  const [estadoSaludMsg, setEstadoSaludMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showEditEstadoSalud, setShowEditEstadoSalud] = useState(false)
  const [editEstadoSaludId, setEditEstadoSaludId] = useState<number | null>(null)
  const [editEstadoSaludForm, setEditEstadoSaludForm] = useState({
    descripcion: "",
    estado: "",
    fecha: "",
  })
  const [editEstadoSaludMsg, setEditEstadoSaludMsg] = useState<{ type: "error" | "success"; text: string } | null>(null)
  const [showDeleteEstadoSalud, setShowDeleteEstadoSalud] = useState(false)
  const [deleteEstadoSaludId, setDeleteEstadoSaludId] = useState<number | null>(null)
  const [deleteEstadoSaludMsg, setDeleteEstadoSaludMsg] = useState<string | null>(null)

  // Cargar animales para el selector
  useEffect(() => {
    const fetchAnimales = async () => {
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      const res = await fetch("http://localhost:8080/api/admin/animals", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setAnimales(Array.isArray(data) ? data : [])
    }
    fetchAnimales()
  }, [])

  // Cargar revisiones cuando cambia el animal seleccionado
  useEffect(() => {
    if (!animalId) {
      setRevisiones([])
      return
    }
    const fetchRevisiones = async () => {
      setLoadingRevisiones(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/api/admin/revisiones/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setRevisiones(Array.isArray(data) ? data : [])
      } catch {
        setRevisiones([])
      }
      setLoadingRevisiones(false)
    }
    fetchRevisiones()
  }, [animalId, showAddRevision])

  // Cargar historiales cuando cambia el animal seleccionado
  useEffect(() => {
    if (!animalId) {
      setHistoriales([])
      return
    }
    const fetchHistoriales = async () => {
      setLoadingHistoriales(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/api/historiales/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setHistoriales(Array.isArray(data) ? data : [])
      } catch {
        setHistoriales([])
      }
      setLoadingHistoriales(false)
    }
    fetchHistoriales()
  }, [animalId, showAddHistorial, showEditHistorial, showDeleteHistorial])

  // Cargar dietas cuando cambia el animal seleccionado
  useEffect(() => {
    if (!animalId) {
      setDietas([])
      return
    }
    const fetchDietas = async () => {
      setLoadingDietas(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/api/dietas/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        // Si la respuesta es un objeto único, lo convertimos a array para la tabla
        setDietas(data ? [data] : [])
      } catch {
        setDietas([])
      }
      setLoadingDietas(false)
    }
    fetchDietas()
  }, [animalId, showAddDieta, showEditDieta, showDeleteDieta])

  // Cargar pesos cuando cambia el animal seleccionado
  useEffect(() => {
    if (!animalId) {
      setPesos([])
      return
    }
    const fetchPesos = async () => {
      setLoadingPesos(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/api/user/peso/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setPesos(Array.isArray(data) ? data : [])
      } catch {
        setPesos([])
      }
      setLoadingPesos(false)
    }
    fetchPesos()
  }, [animalId, showAddPeso, showEditPeso, showDeletePeso])

  // Cargar vacunas cuando cambia el animal seleccionado
  useEffect(() => {
    if (!animalId) {
      setVacunas([])
      return
    }
    const fetchVacunas = async () => {
      setLoadingVacunas(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/api/vacunas/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setVacunas(Array.isArray(data) ? data : [])
      } catch {
        setVacunas([])
      }
      setLoadingVacunas(false)
    }
    fetchVacunas()
  }, [animalId, showAddVacuna, showEditVacuna, showDeleteVacuna])

  // Cargar archivos cuando cambia el animal seleccionado
  useEffect(() => {
    if (!animalId) {
      setArchivos([])
      return
    }
    const fetchArchivos = async () => {
      setLoadingArchivos(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/admin/archivos/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setArchivos(Array.isArray(data) ? data : [])
      } catch {
        setArchivos([])
      }
      setLoadingArchivos(false)
    }
    fetchArchivos()
  }, [animalId, showAddArchivo, showEditArchivo, showDeleteArchivo])

  // Cargar estados de salud cuando cambia el animal seleccionado
  useEffect(() => {
    if (!animalId) {
      setEstadosSalud([])
      return
    }
    const fetchEstadosSalud = async () => {
      setLoadingEstadosSalud(true)
      const token = localStorage.getItem("zoo_token")
      if (!token) return
      try {
        const res = await fetch(`http://localhost:8080/admin/estado-salud/animal/${animalId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error()
        const data = await res.json()
        setEstadosSalud(Array.isArray(data) ? data : [])
      } catch {
        setEstadosSalud([])
      }
      setLoadingEstadosSalud(false)
    }
    fetchEstadosSalud()
  }, [animalId, showAddEstadoSalud, showEditEstadoSalud, showDeleteEstadoSalud])

  return (
    <ProtectedRoute allowedRoles={["VETERINARIO"]}>
      <MainLayout>
        <div className="flex items-center justify-between space-y-2 mb-6">
          <h2 className="text-3xl font-bold tracking-tight">Servicio Veterinario</h2>
        </div>
        {/* Selector de animal */}
        <div className="mb-6 flex items-center gap-4">
          <label className="font-semibold">Animal:</label>
          <select
            className="border rounded px-3 py-2"
            value={animalId}
            onChange={e => setAnimalId(e.target.value)}
          >
            <option value="">Selecciona un animal</option>
            {animales.map(a => (
              <option key={a.id} value={a.id}>
                {a.nombre} ({a.especie})
              </option>
            ))}
          </select>
        </div>

        {/* Tabs para cada función */}
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="revisiones">Revisiones médicas</TabsTrigger>
            <TabsTrigger value="historiales">Historial clínico</TabsTrigger>
            <TabsTrigger value="dietas">Dietas</TabsTrigger>
            <TabsTrigger value="pesos">Pesos</TabsTrigger>
            <TabsTrigger value="vacunas">Vacunas</TabsTrigger>
            <TabsTrigger value="archivos">Archivos médicos</TabsTrigger>
            <TabsTrigger value="estados-salud">Estados de salud</TabsTrigger>
          </TabsList>

          {/* Revisiones médicas */}
          <TabsContent value="revisiones">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setRevisionMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddRevision(true)
                setRevisionMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar revisión
            </Button>
            {revisionMsg && revisionMsg.type === "error" && !showAddRevision && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {revisionMsg.text}
              </div>
            )}
            {loadingRevisiones ? (
              <div className="text-center text-muted-foreground my-8">Cargando revisiones...</div>
            ) : revisiones.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay revisiones registradas para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Motivo</TableHead>
                      <TableHead>Diagnóstico</TableHead>
                      <TableHead>Recomendaciones</TableHead>
                      <TableHead>Veterinario</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {revisiones.map((rev) => (
                      <TableRow key={rev.id}>
                        <TableCell>{rev.fecha ? new Date(rev.fecha).toLocaleDateString() : "-"}</TableCell>
                        <TableCell>{rev.motivo}</TableCell>
                        <TableCell>{rev.diagnostico}</TableCell>
                        <TableCell>{rev.recomendaciones}</TableCell>
                        <TableCell>{rev.veterinario}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditRevisionId(rev.id)
                              setEditRevisionForm({
                                fecha: rev.fecha,
                                motivo: rev.motivo,
                                diagnostico: rev.diagnostico,
                                recomendaciones: rev.recomendaciones,
                                veterinario: rev.veterinario,
                              })
                              setEditRevisionMsg(null)
                              setShowEditRevision(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeleteRevisionId(rev.id)
                              setShowDeleteRevision(true)
                              setDeleteRevisionMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Modal para agregar revisión */}
            {showAddRevision && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar revisión médica</h2>
                  {revisionMsg && revisionMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {revisionMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setRevisionMsg(null)
                      if (
                        !revisionForm.fecha ||
                        !revisionForm.motivo ||
                        !revisionForm.diagnostico ||
                        !revisionForm.recomendaciones ||
                        !revisionForm.veterinario ||
                        !animalId
                      ) {
                        setRevisionMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setRevisionMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch("http://localhost:8080/api/admin/revisiones", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...revisionForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setRevisionMsg({ type: "success", text: "Revisión agregada correctamente." })
                        setRevisionForm({
                          fecha: "",
                          motivo: "",
                          diagnostico: "",
                          recomendaciones: "",
                          veterinario: "",
                        })
                        setTimeout(() => {
                          setShowAddRevision(false)
                          setRevisionMsg(null)
                          // Aquí puedes recargar la lista de revisiones si lo necesitas
                        }, 1200)
                      } catch {
                        setRevisionMsg({ type: "error", text: "Error al agregar la revisión." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="date"
                      value={revisionForm.fecha}
                      onChange={e => setRevisionForm(f => ({ ...f, fecha: e.target.value }))}
                      placeholder="Fecha"
                    />
                    <Input
                      placeholder="Motivo"
                      value={revisionForm.motivo}
                      onChange={e => setRevisionForm(f => ({ ...f, motivo: e.target.value }))}
                    />
                    <Input
                      placeholder="Diagnóstico"
                      value={revisionForm.diagnostico}
                      onChange={e => setRevisionForm(f => ({ ...f, diagnostico: e.target.value }))}
                    />
                    <Input
                      placeholder="Recomendaciones"
                      value={revisionForm.recomendaciones}
                      onChange={e => setRevisionForm(f => ({ ...f, recomendaciones: e.target.value }))}
                    />
                    <Input
                      placeholder="Veterinario"
                      value={revisionForm.veterinario}
                      onChange={e => setRevisionForm(f => ({ ...f, veterinario: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddRevision(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para editar revisión */}
            {showEditRevision && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar revisión médica</h2>
                  {editRevisionMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editRevisionMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editRevisionMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditRevisionMsg(null)
                      if (
                        !editRevisionForm.fecha ||
                        !editRevisionForm.motivo ||
                        !editRevisionForm.diagnostico ||
                        !editRevisionForm.recomendaciones ||
                        !editRevisionForm.veterinario ||
                        !animalId
                      ) {
                        setEditRevisionMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editRevisionId) {
                        setEditRevisionMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch(`http://localhost:8080/api/admin/revisiones/${editRevisionId}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...editRevisionForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEditRevisionMsg({ type: "success", text: "Revisión editada correctamente." })
                        setTimeout(() => {
                          setShowEditRevision(false)
                          setEditRevisionMsg(null)
                          setEditRevisionId(null)
                        }, 1200)
                      } catch {
                        setEditRevisionMsg({ type: "error", text: "Error al editar la revisión." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="date"
                      value={editRevisionForm.fecha}
                      onChange={e => setEditRevisionForm(f => ({ ...f, fecha: e.target.value }))}
                      placeholder="Fecha"
                    />
                    <Input
                      placeholder="Motivo"
                      value={editRevisionForm.motivo}
                      onChange={e => setEditRevisionForm(f => ({ ...f, motivo: e.target.value }))}
                    />
                    <Input
                      placeholder="Diagnóstico"
                      value={editRevisionForm.diagnostico}
                      onChange={e => setEditRevisionForm(f => ({ ...f, diagnostico: e.target.value }))}
                    />
                    <Input
                      placeholder="Recomendaciones"
                      value={editRevisionForm.recomendaciones}
                      onChange={e => setEditRevisionForm(f => ({ ...f, recomendaciones: e.target.value }))}
                    />
                    <Input
                      placeholder="Veterinario"
                      value={editRevisionForm.veterinario}
                      onChange={e => setEditRevisionForm(f => ({ ...f, veterinario: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditRevision(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para eliminar revisión */}
            {showDeleteRevision && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar revisión</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar esta revisión médica?</p>
                  {deleteRevisionMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deleteRevisionMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteRevision(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deleteRevisionId) return
                        try {
                          const res = await fetch(`http://localhost:8080/api/admin/revisiones/${deleteRevisionId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeleteRevision(false)
                          setDeleteRevisionId(null)
                          setDeleteRevisionMsg(null)
                          // Recarga la tabla automáticamente
                          setRevisiones(revisiones.filter(r => r.id !== deleteRevisionId))
                        } catch {
                          setDeleteRevisionMsg("Error al eliminar la revisión.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Historial clínico */}
          <TabsContent value="historiales">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setHistorialMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddHistorial(true)
                setHistorialMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar historial
            </Button>
            {historialMsg && historialMsg.type === "error" && !showAddHistorial && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {historialMsg.text}
              </div>
            )}
            {loadingHistoriales ? (
              <div className="text-center text-muted-foreground my-8">Cargando historiales...</div>
            ) : historiales.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay historiales registrados para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Diagnóstico</TableHead>
                      <TableHead>Tratamiento</TableHead>
                      <TableHead>Veterinario</TableHead>
                      <TableHead>Observaciones</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {historiales.map((hist) => (
                      <TableRow key={hist.id}>
                        <TableCell>{hist.fecha ? new Date(hist.fecha).toLocaleDateString() : "-"}</TableCell>
                        <TableCell>{hist.diagnostico}</TableCell>
                        <TableCell>{hist.tratamiento}</TableCell>
                        <TableCell>{hist.veterinario}</TableCell>
                        <TableCell>{hist.observaciones}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditHistorialId(hist.id)
                              setEditHistorialForm({
                                fecha: hist.fecha,
                                diagnostico: hist.diagnostico,
                                tratamiento: hist.tratamiento,
                                veterinario: hist.veterinario,
                                observaciones: hist.observaciones,
                              })
                              setEditHistorialMsg(null)
                              setShowEditHistorial(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeleteHistorialId(hist.id)
                              setShowDeleteHistorial(true)
                              setDeleteHistorialMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Modal para agregar historial */}
            {showAddHistorial && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar historial clínico</h2>
                  {historialMsg && historialMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {historialMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setHistorialMsg(null)
                      if (
                        !historialForm.fecha ||
                        !historialForm.diagnostico ||
                        !historialForm.tratamiento ||
                        !historialForm.veterinario ||
                        !historialForm.observaciones ||
                        !animalId
                      ) {
                        setHistorialMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setHistorialMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch("http://localhost:8080/api/historiales", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...historialForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setHistorialMsg({ type: "success", text: "Historial agregado correctamente." })
                        setHistorialForm({
                          fecha: today,
                          diagnostico: "",
                          tratamiento: "",
                          veterinario: "",
                          observaciones: "",
                        })
                        setTimeout(() => {
                          setShowAddHistorial(false)
                          setHistorialMsg(null)
                        }, 1200)
                      } catch {
                        setHistorialMsg({ type: "error", text: "Error al agregar el historial." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="date"
                      value={historialForm.fecha}
                      onChange={e => setHistorialForm(f => ({ ...f, fecha: e.target.value }))}
                      placeholder="Fecha"
                    />
                    <Input
                      placeholder="Diagnóstico"
                      value={historialForm.diagnostico}
                      onChange={e => setHistorialForm(f => ({ ...f, diagnostico: e.target.value }))}
                    />
                    <Input
                      placeholder="Tratamiento"
                      value={historialForm.tratamiento}
                      onChange={e => setHistorialForm(f => ({ ...f, tratamiento: e.target.value }))}
                    />
                    <Input
                      placeholder="Veterinario"
                      value={historialForm.veterinario}
                      onChange={e => setHistorialForm(f => ({ ...f, veterinario: e.target.value }))}
                    />
                    <Input
                      placeholder="Observaciones"
                      value={historialForm.observaciones}
                      onChange={e => setHistorialForm(f => ({ ...f, observaciones: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddHistorial(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para editar historial */}
            {showEditHistorial && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar historial clínico</h2>
                  {editHistorialMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editHistorialMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editHistorialMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditHistorialMsg(null)
                      if (
                        !editHistorialForm.fecha ||
                        !editHistorialForm.diagnostico ||
                        !editHistorialForm.tratamiento ||
                        !editHistorialForm.veterinario ||
                        !animalId
                      ) {
                        setEditHistorialMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editHistorialId) {
                        setEditHistorialMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch(`http://localhost:8080/api/admin/historiales/${editHistorialId}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...editHistorialForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEditHistorialMsg({ type: "success", text: "Historial editado correctamente." })
                        setTimeout(() => {
                          setShowEditHistorial(false)
                          setEditHistorialMsg(null)
                          setEditHistorialId(null)
                        }, 1200)
                      } catch {
                        setEditHistorialMsg({ type: "error", text: "Error al editar el historial." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="date"
                      value={editHistorialForm.fecha}
                      onChange={e => setEditHistorialForm(f => ({ ...f, fecha: e.target.value }))}
                      placeholder="Fecha"
                    />
                    <Input
                      placeholder="Diagnóstico"
                      value={editHistorialForm.diagnostico}
                      onChange={e => setEditHistorialForm(f => ({ ...f, diagnostico: e.target.value }))}
                    />
                    <Input
                      placeholder="Tratamiento"
                      value={editHistorialForm.tratamiento}
                      onChange={e => setEditHistorialForm(f => ({ ...f, tratamiento: e.target.value }))}
                    />
                    <Input
                      placeholder="Veterinario"
                      value={editHistorialForm.veterinario}
                      onChange={e => setEditHistorialForm(f => ({ ...f, veterinario: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditHistorial(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para eliminar historial */}
            {showDeleteHistorial && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar historial</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar este historial clínico?</p>
                  {deleteHistorialMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deleteHistorialMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteHistorial(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deleteHistorialId) return
                        try {
                          const res = await fetch(`http://localhost:8080/api/admin/historiales/${deleteHistorialId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeleteHistorial(false)
                          setDeleteHistorialId(null)
                          setDeleteHistorialMsg(null)
                          // Recarga la tabla automáticamente
                          setHistoriales(historiales.filter(h => h.id !== deleteHistorialId))
                        } catch {
                          setDeleteHistorialMsg("Error al eliminar el historial.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Dietas */}
          <TabsContent value="dietas">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setDietaMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddDieta(true)
                setDietaMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar dieta
            </Button>
            {dietaMsg && dietaMsg.type === "error" && !showAddDieta && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {dietaMsg.text}
              </div>
            )}
            {loadingDietas ? (
              <div className="text-center text-muted-foreground my-8">Cargando dietas...</div>
            ) : dietas.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay dietas registradas para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Descripción</TableHead>
                      <TableHead>Fecha inicio</TableHead>
                      <TableHead>Fecha fin</TableHead>
                      <TableHead>Tipo alimento</TableHead>
                      <TableHead>Cantidad (kg)</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dietas.map((dieta) => (
                      <TableRow key={dieta.id}>
                        <TableCell>{dieta.nombre}</TableCell>
                        <TableCell>{dieta.descripcion}</TableCell>
                        <TableCell>{dieta.fechaInicio ? new Date(dieta.fechaInicio).toLocaleDateString() : "-"}</TableCell>
                        <TableCell>{dieta.fechaFin ? new Date(dieta.fechaFin).toLocaleDateString() : "-"}</TableCell>
                        <TableCell>{dieta.tipoAlimento}</TableCell>
                        <TableCell>{dieta.cantidad}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditDietaId(dieta.id)
                              setEditDietaForm({
                                nombre: dieta.nombre,
                                descripcion: dieta.descripcion,
                                fechaInicio: dieta.fechaInicio,
                                fechaFin: dieta.fechaFin,
                                tipoAlimento: dieta.tipoAlimento,
                                cantidad: dieta.cantidad,
                              })
                              setEditDietaMsg(null)
                              setShowEditDieta(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeleteDietaId(dieta.id)
                              setShowDeleteDieta(true)
                              setDeleteDietaMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Modal para agregar dieta */}
            {showAddDieta && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar dieta</h2>
                  {dietaMsg && dietaMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {dietaMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setDietaMsg(null)
                      if (
                        !dietaForm.nombre ||
                        !dietaForm.descripcion ||
                        !dietaForm.fechaInicio ||
                        !dietaForm.fechaFin ||
                        !dietaForm.tipoAlimento ||
                        !dietaForm.cantidad ||
                        !animalId
                      ) {
                        setDietaMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setDietaMsg({ type: "error", text: "No hay token de autenticación." })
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
                            ...dietaForm,
                            cantidad: Number(dietaForm.cantidad),
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setDietaMsg({ type: "success", text: "Dieta agregada correctamente." })
                        setDietaForm({
                          nombre: "",
                          descripcion: "",
                          fechaInicio: "",
                          fechaFin: "",
                          tipoAlimento: "",
                          cantidad: "",
                        })
                        setTimeout(() => {
                          setShowAddDieta(false)
                          setDietaMsg(null)
                        }, 1200)
                      } catch {
                        setDietaMsg({ type: "error", text: "Error al agregar la dieta." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Nombre"
                      value={dietaForm.nombre}
                      onChange={e => setDietaForm(f => ({ ...f, nombre: e.target.value }))}
                    />
                    <Input
                      placeholder="Descripción"
                      value={dietaForm.descripcion}
                      onChange={e => setDietaForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha inicio"
                      value={dietaForm.fechaInicio}
                      onChange={e => setDietaForm(f => ({ ...f, fechaInicio: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha fin"
                      value={dietaForm.fechaFin}
                      onChange={e => setDietaForm(f => ({ ...f, fechaFin: e.target.value }))}
                    />
                    <Input
                      placeholder="Tipo de alimento"
                      value={dietaForm.tipoAlimento}
                      onChange={e => setDietaForm(f => ({ ...f, tipoAlimento: e.target.value }))}
                    />
                    <Input
                      type="number"
                      placeholder="Cantidad (kg)"
                      value={dietaForm.cantidad}
                      onChange={e => setDietaForm(f => ({ ...f, cantidad: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddDieta(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para editar dieta */}
            {showEditDieta && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar dieta</h2>
                  {editDietaMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editDietaMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editDietaMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditDietaMsg(null)
                      if (
                        !editDietaForm.nombre ||
                        !editDietaForm.descripcion ||
                        !editDietaForm.fechaInicio ||
                        !editDietaForm.fechaFin ||
                        !editDietaForm.tipoAlimento ||
                        !editDietaForm.cantidad ||
                        !animalId
                      ) {
                        setEditDietaMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editDietaId) {
                        setEditDietaMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch(`http://localhost:8080/api/dietas/${editDietaId}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...editDietaForm,
                            cantidad: Number(editDietaForm.cantidad),
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEditDietaMsg({ type: "success", text: "Dieta editada correctamente." })
                        setTimeout(() => {
                          setShowEditDieta(false)
                          setEditDietaMsg(null)
                          setEditDietaId(null)
                        }, 1200)
                      } catch {
                        setEditDietaMsg({ type: "error", text: "Error al editar la dieta." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Nombre"
                      value={editDietaForm.nombre}
                      onChange={e => setEditDietaForm(f => ({ ...f, nombre: e.target.value }))}
                    />
                    <Input
                      placeholder="Descripción"
                      value={editDietaForm.descripcion}
                      onChange={e => setEditDietaForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha inicio"
                      value={editDietaForm.fechaInicio}
                      onChange={e => setEditDietaForm(f => ({ ...f, fechaInicio: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha fin"
                      value={editDietaForm.fechaFin}
                      onChange={e => setEditDietaForm(f => ({ ...f, fechaFin: e.target.value }))}
                    />
                    <Input
                      placeholder="Tipo de alimento"
                      value={editDietaForm.tipoAlimento}
                      onChange={e => setEditDietaForm(f => ({ ...f, tipoAlimento: e.target.value }))}
                    />
                    <Input
                      type="number"
                      placeholder="Cantidad (kg)"
                      value={editDietaForm.cantidad}
                      onChange={e => setEditDietaForm(f => ({ ...f, cantidad: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditDieta(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para eliminar dieta */}
            {showDeleteDieta && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar dieta</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar esta dieta?</p>
                  {deleteDietaMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deleteDietaMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteDieta(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deleteDietaId) return
                        try {
                          const res = await fetch(`http://localhost:8080/api/dietas/${deleteDietaId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeleteDieta(false)
                          setDeleteDietaId(null)
                          setDeleteDietaMsg(null)
                          setDietas(dietas.filter(d => d.id !== deleteDietaId))
                        } catch {
                          setDeleteDietaMsg("Error al eliminar la dieta.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Pesos */}
          <TabsContent value="pesos">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setPesoMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddPeso(true)
                setPesoMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar peso
            </Button>
            {pesoMsg && pesoMsg.type === "error" && !showAddPeso && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {pesoMsg.text}
              </div>
            )}
            {loadingPesos ? (
              <div className="text-center text-muted-foreground my-8">Cargando pesos...</div>
            ) : pesos.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay registros de peso para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Peso (kg)</TableHead>
                      <TableHead>Fecha y hora</TableHead>
                      <TableHead>Observaciones</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pesos.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{p.peso}</TableCell>
                        <TableCell>{p.fechaHora ? new Date(p.fechaHora).toLocaleString() : "-"}</TableCell>
                        <TableCell>{p.observaciones}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditPesoId(p.id)
                              setEditPesoForm({
                                peso: p.peso,
                                fechaHora: p.fechaHora,
                                observaciones: p.observaciones,
                              })
                              setEditPesoMsg(null)
                              setShowEditPeso(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeletePesoId(p.id)
                              setShowDeletePeso(true)
                              setDeletePesoMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Modal para agregar peso */}
            {showAddPeso && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar peso</h2>
                  {pesoMsg && pesoMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {pesoMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setPesoMsg(null)
                      if (
                        !pesoForm.peso ||
                        !pesoForm.fechaHora ||
                        !animalId
                      ) {
                        setPesoMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setPesoMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch("http://localhost:8080/api/user/peso", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...pesoForm,
                            peso: Number(pesoForm.peso),
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setPesoMsg({ type: "success", text: "Peso agregado correctamente." })
                        setPesoForm({
                          peso: "",
                          fechaHora: "",
                          observaciones: "",
                        })
                        setTimeout(() => {
                          setShowAddPeso(false)
                          setPesoMsg(null)
                        }, 1200)
                      } catch {
                        setPesoMsg({ type: "error", text: "Error al agregar el peso." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="number"
                      placeholder="Peso (kg)"
                      value={pesoForm.peso}
                      onChange={e => setPesoForm(f => ({ ...f, peso: e.target.value }))}
                    />
                    <Input
                      type="datetime-local"
                      placeholder="Fecha y hora"
                      value={pesoForm.fechaHora}
                      onChange={e => setPesoForm(f => ({ ...f, fechaHora: e.target.value }))}
                    />
                    <Input
                      placeholder="Observaciones"
                      value={pesoForm.observaciones}
                      onChange={e => setPesoForm(f => ({ ...f, observaciones: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddPeso(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para editar peso */}
            {showEditPeso && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar peso</h2>
                  {editPesoMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editPesoMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editPesoMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditPesoMsg(null)
                      if (
                        !editPesoForm.peso ||
                        !editPesoForm.fechaHora ||
                        !animalId
                      ) {
                        setEditPesoMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editPesoId) {
                        setEditPesoMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch(`http://localhost:8080/api/user/peso/${editPesoId}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...editPesoForm,
                            peso: Number(editPesoForm.peso),
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEditPesoMsg({ type: "success", text: "Peso editado correctamente." })
                        setTimeout(() => {
                          setShowEditPeso(false)
                          setEditPesoMsg(null)
                          setEditPesoId(null)
                        }, 1200)
                      } catch {
                        setEditPesoMsg({ type: "error", text: "Error al editar el peso." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="number"
                      placeholder="Peso (kg)"
                      value={editPesoForm.peso}
                      onChange={e => setEditPesoForm(f => ({ ...f, peso: e.target.value }))}
                    />
                    <Input
                      type="datetime-local"
                      placeholder="Fecha y hora"
                      value={editPesoForm.fechaHora}
                      onChange={e => setEditPesoForm(f => ({ ...f, fechaHora: e.target.value }))}
                    />
                    <Input
                      placeholder="Observaciones"
                      value={editPesoForm.observaciones}
                      onChange={e => setEditPesoForm(f => ({ ...f, observaciones: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditPeso(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para eliminar peso */}
            {showDeletePeso && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar peso</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar este registro de peso?</p>
                  {deletePesoMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deletePesoMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeletePeso(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deletePesoId) return
                        try {
                          const res = await fetch(`http://localhost:8080/api/user/peso/${deletePesoId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeletePeso(false)
                          setDeletePesoId(null)
                          setDeletePesoMsg(null)
                          setPesos(pesos.filter(p => p.id !== deletePesoId))
                        } catch {
                          setDeletePesoMsg("Error al eliminar el peso.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Vacunas */}
          <TabsContent value="vacunas">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setVacunaMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddVacuna(true)
                setVacunaMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar vacuna
            </Button>
            {vacunaMsg && vacunaMsg.type === "error" && !showAddVacuna && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {vacunaMsg.text}
              </div>
            )}
            {loadingVacunas ? (
              <div className="text-center text-muted-foreground my-8">Cargando vacunas...</div>
            ) : vacunas.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay vacunas registradas para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Descripción</TableHead>
                      <TableHead>Fecha de aplicación</TableHead>
                      <TableHead>Proveedor</TableHead>
                      <TableHead>Dosis</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vacunas.map((vacuna) => (
                      <TableRow key={vacuna.id}>
                        <TableCell>{vacuna.nombre}</TableCell>
                        <TableCell>{vacuna.descripcion}</TableCell>
                        <TableCell>{vacuna.fechaAplicacion ? new Date(vacuna.fechaAplicacion).toLocaleDateString() : "-"}</TableCell>
                        <TableCell>{vacuna.proveedor}</TableCell>
                        <TableCell>{vacuna.dosis}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditVacunaId(vacuna.id)
                              setEditVacunaForm({
                                nombre: vacuna.nombre,
                                descripcion: vacuna.descripcion,
                                fechaAplicacion: vacuna.fechaAplicacion,
                                proveedor: vacuna.proveedor,
                                dosis: vacuna.dosis,
                              })
                              setEditVacunaMsg(null)
                              setShowEditVacuna(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeleteVacunaId(vacuna.id)
                              setShowDeleteVacuna(true)
                              setDeleteVacunaMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Modal para agregar vacuna */}
            {showAddVacuna && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar vacuna</h2>
                  {vacunaMsg && vacunaMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {vacunaMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setVacunaMsg(null)
                      if (
                        !vacunaForm.nombre ||
                        !vacunaForm.descripcion ||
                        !vacunaForm.fechaAplicacion ||
                        !vacunaForm.proveedor ||
                        !vacunaForm.dosis ||
                        !animalId
                      ) {
                        setVacunaMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setVacunaMsg({ type: "error", text: "No hay token de autenticación." })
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
                            ...vacunaForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setVacunaMsg({ type: "success", text: "Vacuna agregada correctamente." })
                        setVacunaForm({
                          nombre: "",
                          descripcion: "",
                          fechaAplicacion: "",
                          proveedor: "",
                          dosis: "",
                        })
                        setTimeout(() => {
                          setShowAddVacuna(false)
                          setVacunaMsg(null)
                        }, 1200)
                      } catch {
                        setVacunaMsg({ type: "error", text: "Error al agregar la vacuna." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Nombre"
                      value={vacunaForm.nombre}
                      onChange={e => setVacunaForm(f => ({ ...f, nombre: e.target.value }))}
                    />
                    <Input
                      placeholder="Descripción"
                      value={vacunaForm.descripcion}
                      onChange={e => setVacunaForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha de aplicación"
                      value={vacunaForm.fechaAplicacion}
                      onChange={e => setVacunaForm(f => ({ ...f, fechaAplicacion: e.target.value }))}
                    />
                    <Input

                      placeholder="Proveedor"
                      value={vacunaForm.proveedor}
                      onChange={e => setVacunaForm(f => ({ ...f, proveedor: e.target.value }))}
                    />
                    <Input
                      placeholder="Dosis"
                      value={vacunaForm.dosis}
                      onChange={e => setVacunaForm(f => ({ ...f, dosis: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddVacuna(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para editar vacuna */}
            {showEditVacuna && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar vacuna</h2>
                  {editVacunaMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editVacunaMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editVacunaMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditVacunaMsg(null)
                      if (
                        !editVacunaForm.nombre ||
                        !editVacunaForm.descripcion ||
                        !editVacunaForm.fechaAplicacion ||
                        !editVacunaForm.proveedor ||
                        !editVacunaForm.dosis ||
                        !animalId
                      ) {
                        setEditVacunaMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editVacunaId) {
                        setEditVacunaMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch(`http://localhost:8080/api/vacunas/${editVacunaId}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...editVacunaForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEditVacunaMsg({ type: "success", text: "Vacuna editada correctamente." })
                        setTimeout(() => {
                          setShowEditVacuna(false)
                          setEditVacunaMsg(null)
                          setEditVacunaId(null)
                        }, 1200)
                      } catch {
                        setEditVacunaMsg({ type: "error", text: "Error al editar la vacuna." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Nombre"
                      value={editVacunaForm.nombre}
                      onChange={e => setEditVacunaForm(f => ({ ...f, nombre: e.target.value }))}
                    />
                    <Input
                      placeholder="Descripción"
                      value={editVacunaForm.descripcion}
                      onChange={e => setEditVacunaForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha de aplicación"
                      value={editVacunaForm.fechaAplicacion}
                      onChange={e => setEditVacunaForm(f => ({ ...f, fechaAplicacion: e.target.value }))}
                    />
                    <Input
                      placeholder="Proveedor"
                      value={editVacunaForm.proveedor}
                      onChange={e => setEditVacunaForm(f => ({ ...f, proveedor: e.target.value }))}
                    />
                    <Input
                      placeholder="Dosis"
                      value={editVacunaForm.dosis}
                      onChange={e => setEditVacunaForm(f => ({ ...f, dosis: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditVacuna(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para eliminar vacuna */}
            {showDeleteVacuna && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar vacuna</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar esta vacuna?</p>
                  {deleteVacunaMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deleteVacunaMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteVacuna(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deleteVacunaId) return
                        try {
                          const res = await fetch(`http://localhost:8080/api/vacunas/${deleteVacunaId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeleteVacuna(false)
                          setDeleteVacunaId(null)
                          setDeleteVacunaMsg(null)
                          setVacunas(vacunas.filter(v => v.id !== deleteVacunaId))
                        } catch {
                          setDeleteVacunaMsg("Error al eliminar la vacuna.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Archivos médicos */}
          <TabsContent value="archivos">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setArchivoMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddArchivo(true)
                setArchivoMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar archivo
            </Button>
            {archivoMsg && archivoMsg.type === "error" && !showAddArchivo && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {archivoMsg.text}
              </div>
            )}
            {loadingArchivos ? (
              <div className="text-center text-muted-foreground my-8">Cargando archivos...</div>
            ) : archivos.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay archivos médicos para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Descripcion</TableHead>
                      <TableHead>Fecha de subida</TableHead>
                      <TableHead>Archivo</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {archivos.map((a) => (
                      <TableRow key={a.id}>
                        <TableCell>{a.nombreArchivo}</TableCell>
                        <TableCell>{a.descripcion}</TableCell>
                        <TableCell>
                          {a.fechaSubida ? new Date(a.fechaSubida).toLocaleString() : "-"}
                        </TableCell>
                        <TableCell>
                          {a.imagenBase64 ? (
                            <img
                              src={`data:image/jpeg;base64,${a.imagenBase64}`}
                              alt={a.nombreArchivo}
                              className="w-12 h-12 object-cover rounded border"
                              style={{ width: 48, height: 48 }}
                              onClick={() => {
                                const url = `data:image/jpeg;base64,${a.imagenBase64}`
                                setArchivoUrlToView(url)
                                setZoom(1)
                                setShowViewArchivo(true)
                              }}
                              title="Ver archivo"
                            />
                          ) : (
                            <span className="text-muted-foreground">Sin imagen</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditArchivoId(a.id)
                              setEditArchivoForm({
                                nombre: a.nombreArchivo,
                                descripcion: a.descripcion, // Si tienes descripción, ponla aquí
                                fecha: a.fechaSubida ? a.fechaSubida.split("T")[0] : "",
                                imagen: null,
                              })
                              setEditArchivoMsg(null)
                              setShowEditArchivo(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeleteArchivoId(a.id)
                              setShowDeleteArchivo(true)
                              setDeleteArchivoMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
            {showAddArchivo && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar archivo médico</h2>
                  {archivoMsg && archivoMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {archivoMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setArchivoMsg(null)
                      if (
                        !archivoForm.nombre ||
                        !archivoForm.descripcion ||
                        !animalId ||
                        !archivoForm.imagen
                      ) {
                        setArchivoMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setArchivoMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const formData = new FormData()
                        formData.append("nombreArchivo", archivoForm.nombre)
                        formData.append("descripcion", archivoForm.descripcion)
                        formData.append("fecha", archivoForm.fecha)
                        formData.append("animalId", animalId)
                        formData.append("imagen", archivoForm.imagen) // Aquí va el archivo binario

                        const res = await fetch("http://localhost:8080/admin/archivos", {
                          method: "POST",
                          headers: {
                            Authorization: `Bearer ${token}`,
                          },
                          body: formData,
                        })
                        if (!res.ok) throw new Error()
                        setArchivoMsg({ type: "success", text: "Archivo agregado correctamente." })
                        setArchivoForm({
                          nombre: "",
                          descripcion: "",
                          fecha: "",
                          imagen: null,
                        })
                        setTimeout(() => {
                          setShowAddArchivo(false)
                          setArchivoMsg(null)
                        }, 1200)
                      } catch {
                        setArchivoMsg({ type: "error", text: "Error al agregar el archivo." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Nombre"
                      value={archivoForm.nombre}
                      onChange={e => setArchivoForm(f => ({ ...f, nombre: e.target.value }))}
                    />
                    <Input
                      placeholder="Descripción"
                      value={archivoForm.descripcion}
                      onChange={e => setArchivoForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha"
                      value={archivoForm.fecha}
                      onChange={e => setArchivoForm(f => ({ ...f, fecha: e.target.value }))}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={e => setArchivoForm(f => ({ ...f, imagen: e.target.files?.[0] || null }))}
                      className="block w-full text-sm text-gray-500
    file:mr-4 file:py-2 file:px-4
    file:rounded file:border-0
    file:text-sm file:font-semibold
    file:bg-blue-50 file:text-blue-700
    hover:file:bg-blue-100"
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddArchivo(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
            {showEditArchivo && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar archivo médico</h2>
                  {editArchivoMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editArchivoMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editArchivoMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditArchivoMsg(null)
                      if (
                        !editArchivoForm.nombre ||
                        !editArchivoForm.descripcion ||
                        !editArchivoForm.fecha ||
                        !animalId
                      ) {
                        setEditArchivoMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editArchivoId) {
                        setEditArchivoMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        let res
                        if (editArchivoForm.imagen) {
                          const formData = new FormData()
                          formData.append("nombreArchivo", editArchivoForm.nombre)
                          formData.append("descripcion", editArchivoForm.descripcion)
                          formData.append("fecha", editArchivoForm.fecha)
                          formData.append("animalId", animalId)
                          formData.append("imagen", editArchivoForm.imagen)
                          res = await fetch(`http://localhost:8080/admin/archivos/${editArchivoId}`, {
                            method: "PUT",
                            headers: {
                              Authorization: `Bearer ${token}`,
                            },
                            body: formData,
                          })
                        } else {
                          res = await fetch(`http://localhost:8080/admin/archivos/${editArchivoId}`, {
                            method: "PUT",
                            headers: {
                              "Content-Type": "application/json",
                              Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({
                              nombreArchivo: editArchivoForm.nombre,
                              descripcion: editArchivoForm.descripcion,
                              fecha: editArchivoForm.fecha,
                              animalId: Number(animalId),
                            }),
                          })
                        }
                        if (!res.ok) throw new Error("No se pudo editar el archivo.")
                        setEditArchivoMsg({ type: "success", text: "Archivo editado correctamente." })
                        setTimeout(() => {
                          setShowEditArchivo(false)
                          setEditArchivoMsg(null)
                          setEditArchivoId(null)
                        }, 1200)
                      } catch {
                        setEditArchivoMsg({ type: "error", text: "Error al editar el archivo." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Nombre"
                      value={editArchivoForm.nombre}
                      onChange={e => setEditArchivoForm(f => ({ ...f, nombre: e.target.value }))}
                    />
                    <Input
                      placeholder="Descripción"
                      value={editArchivoForm.descripcion}
                      onChange={e => setEditArchivoForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha"
                      value={editArchivoForm.fecha}
                      onChange={e => setEditArchivoForm(f => ({ ...f, fecha: e.target.value }))}
                    />
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={e => setEditArchivoForm(f => ({ ...f, imagen: e.target.files?.[0] || null }))}
                      className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditArchivo(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
            {showDeleteArchivo && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar archivo</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar este archivo médico?</p>
                  {deleteArchivoMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deleteArchivoMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteArchivo(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deleteArchivoId) return
                        try {
                          const res = await fetch(`http://localhost:8080/admin/archivos/${deleteArchivoId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeleteArchivo(false)
                          setDeleteArchivoId(null)
                          setDeleteArchivoMsg(null)
                          setArchivos(archivos.filter(a => a.id !== deleteArchivoId))
                        } catch {
                          setDeleteArchivoMsg("Error al eliminar el archivo.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Estados de salud */}
          <TabsContent value="estados-salud">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setEstadoSaludMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddEstadoSalud(true)
                setEstadoSaludMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar estado de salud
            </Button>
            {estadoSaludMsg && estadoSaludMsg.type === "error" && !showAddEstadoSalud && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {estadoSaludMsg.text}
              </div>
            )}
            {loadingEstadosSalud ? (
              <div className="text-center text-muted-foreground my-8">Cargando estados de salud...</div>
            ) : estadosSalud.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay estados de salud registrados para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Descripción</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {estadosSalud.map((estado) => (
                      <TableRow key={estado.id}>
                        <TableCell>{estado.fecha ? new Date(estado.fecha).toLocaleDateString() : "-"}</TableCell>
                        <TableCell>{estado.descripcion}</TableCell>
                        <TableCell>{estado.estado}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditEstadoSaludId(estado.id)
                              setEditEstadoSaludForm({
                                descripcion: estado.descripcion,
                                estado: estado.estado,
                                fecha: estado.fecha ? estado.fecha.split("T")[0] : "",
                              })
                              setEditEstadoSaludMsg(null)
                              setShowEditEstadoSalud(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeleteEstadoSaludId(estado.id)
                              setShowDeleteEstadoSalud(true)
                              setDeleteEstadoSaludMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Modal para agregar estado de salud */}
            {showAddEstadoSalud && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar estado de salud</h2>
                  {estadoSaludMsg && estadoSaludMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {estadoSaludMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEstadoSaludMsg(null)
                      if (
                        !estadoSaludForm.descripcion ||
                        !estadoSaludForm.estado ||
                        !animalId
                      ) {
                        setEstadoSaludMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setEstadoSaludMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch("http://localhost:8080/admin/estado-salud", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...estadoSaludForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEstadoSaludMsg({ type: "success", text: "Estado de salud agregado correctamente." })
                        setEstadoSaludForm({
                          descripcion: "",
                          estado: "",
                          fecha: "",
                        })
                        setTimeout(() => {
                          setShowAddEstadoSalud(false)
                          setEstadoSaludMsg(null)
                        }, 1200)
                      } catch {
                        setEstadoSaludMsg({ type: "error", text: "Error al agregar el estado de salud." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="date"
                      value={estadoSaludForm.fecha}
                      onChange={e => setEstadoSaludForm(f => ({ ...f, fecha: e.target.value }))}
                      placeholder="Fecha"
                    />
                    <Input
                      placeholder="Descripción"
                      value={estadoSaludForm.descripcion}
                      onChange={e => setEstadoSaludForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <select
                      className="border rounded px-3 py-2 w-full"
                      value={estadoSaludForm.estado}
                      onChange={e => setEstadoSaludForm(f => ({ ...f, estado: e.target.value }))}
                      required
                    >
                      <option value="">Selecciona estado</option>
                      <option value="Saludable">Saludable</option>
                      <option value="Bajo observación">Bajo observación</option>
                      <option value="Enfermo">Enfermo</option>
                    </select>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddEstadoSalud(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para editar estado de salud */}
            {showEditEstadoSalud && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar estado de salud</h2>
                  {editEstadoSaludMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editEstadoSaludMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editEstadoSaludMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditEstadoSaludMsg(null)
                      if (
                        !editEstadoSaludForm.descripcion ||
                        !editEstadoSaludForm.estado ||
                        !animalId
                      ) {
                        setEditEstadoSaludMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editEstadoSaludId) {
                        setEditEstadoSaludMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch(`http://localhost:8080/admin/estado-salud/${editEstadoSaludId}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...editEstadoSaludForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEditEstadoSaludMsg({ type: "success", text: "Estado de salud editado correctamente." })
                        setTimeout(() => {
                          setShowEditEstadoSalud(false)
                          setEditEstadoSaludMsg(null)
                          setEditEstadoSaludId(null)
                        }, 1200)
                      } catch {
                        setEditEstadoSaludMsg({ type: "error", text: "Error al editar el estado de salud." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      type="date"
                      value={editEstadoSaludForm.fecha}
                      onChange={e => setEditEstadoSaludForm(f => ({ ...f, fecha: e.target.value }))}
                      placeholder="Fecha"
                    />
                    <Input
                      placeholder="Descripción"
                      value={editEstadoSaludForm.descripcion}
                      onChange={e => setEditEstadoSaludForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <select
                      className="border rounded px-3 py-2 w-full"
                      value={editEstadoSaludForm.estado}
                      onChange={e => setEditEstadoSaludForm(f => ({ ...f, estado: e.target.value }))}
                      required
                    >
                      <option value="">Selecciona estado</option>
                      <option value="Saludable">Saludable</option>
                      <option value="Bajo observación">Bajo observación</option>
                      <option value="Enfermo">Enfermo</option>
                    </select>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditEstadoSalud(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal para eliminar estado de salud */}
            {showDeleteEstadoSalud && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar estado de salud</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar este estado de salud?</p>
                  {deleteEstadoSaludMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deleteEstadoSaludMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteEstadoSalud(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deleteEstadoSaludId) return
                        try {
                          const res = await fetch(`http://localhost:8080/api/admin/estados-salud/${deleteEstadoSaludId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeleteEstadoSalud(false)
                          setDeleteEstadoSaludId(null)
                          setDeleteEstadoSaludMsg(null)
                          // Recarga la tabla automáticamente
                          setEstadosSalud(estadosSalud.filter(e => e.id !== deleteEstadoSaludId))
                        } catch {
                          setDeleteEstadoSaludMsg("Error al eliminar el estado de salud.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
          <TabsContent value="estadosalud">
            <Button
              className="mb-4"
              onClick={() => {
                if (!animalId) {
                  setEstadoSaludMsg({ type: "error", text: "Seleccione un animal primero, por favor." })
                  return
                }
                setShowAddEstadoSalud(true)
                setEstadoSaludMsg(null)
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Agregar estado de salud
            </Button>
            {estadoSaludMsg && estadoSaludMsg.type === "error" && !showAddEstadoSalud && (
              <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                {estadoSaludMsg.text}
              </div>
            )}
            {loadingEstadosSalud ? (
              <div className="text-center text-muted-foreground my-8">Cargando estados...</div>
            ) : estadosSalud.length === 0 ? (
              <div className="text-center text-muted-foreground my-8">No hay registros de estado de salud para este animal.</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Descripción</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Fecha</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {estadosSalud.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell>{e.descripcion}</TableCell>
                        <TableCell>{e.estado}</TableCell>
                        <TableCell>{e.fecha ? new Date(e.fecha).toLocaleDateString() : "-"}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="mr-2"
                            title="Editar"
                            onClick={() => {
                              setEditEstadoSaludId(e.id)
                              setEditEstadoSaludForm({
                                descripcion: e.descripcion,
                                estado: e.estado,
                                fecha: e.fecha,
                              })
                              setEditEstadoSaludMsg(null)
                              setShowEditEstadoSalud(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            title="Eliminar"
                            onClick={() => {
                              setDeleteEstadoSaludId(e.id)
                              setShowDeleteEstadoSalud(true)
                              setDeleteEstadoSaludMsg(null)
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Modal Agregar */}
            {showAddEstadoSalud && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Agregar estado de salud</h2>
                  {estadoSaludMsg && estadoSaludMsg.type === "error" && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {estadoSaludMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEstadoSaludMsg(null)
                      if (!estadoSaludForm.descripcion || !estadoSaludForm.estado || !estadoSaludForm.fecha || !animalId) {
                        setEstadoSaludMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token) {
                        setEstadoSaludMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch("http://localhost:8080/admin/estado-salud", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...estadoSaludForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEstadoSaludMsg({ type: "success", text: "Estado de salud agregado correctamente." })
                        setEstadoSaludForm({ descripcion: "", estado: "", fecha: "" })
                        setTimeout(() => {
                          setShowAddEstadoSalud(false)
                          setEstadoSaludMsg(null)
                        }, 1200)
                      } catch {
                        setEstadoSaludMsg({ type: "error", text: "Error al agregar el estado de salud." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Descripción"
                      value={estadoSaludForm.descripcion}
                      onChange={e => setEstadoSaludForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      placeholder="Estado"
                      value={estadoSaludForm.estado}
                      onChange={e => setEstadoSaludForm(f => ({ ...f, estado: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha"
                      value={estadoSaludForm.fecha}
                      onChange={e => setEstadoSaludForm(f => ({ ...f, fecha: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddEstadoSalud(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Agregar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal Editar */}
            {showEditEstadoSalud && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Editar estado de salud</h2>
                  {editEstadoSaludMsg && (
                    <div className={`mb-4 px-4 py-2 rounded text-sm ${editEstadoSaludMsg.type === "error"
                      ? "bg-red-100 text-red-700 border border-red-300"
                      : "bg-green-100 text-green-700 border border-green-300"
                      }`}>
                      {editEstadoSaludMsg.text}
                    </div>
                  )}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setEditEstadoSaludMsg(null)
                      if (!editEstadoSaludForm.descripcion || !editEstadoSaludForm.estado || !editEstadoSaludForm.fecha || !animalId) {
                        setEditEstadoSaludMsg({ type: "error", text: "Todos los campos son obligatorios." })
                        return
                      }
                      const token = localStorage.getItem("zoo_token")
                      if (!token || !editEstadoSaludId) {
                        setEditEstadoSaludMsg({ type: "error", text: "No hay token de autenticación." })
                        return
                      }
                      try {
                        const res = await fetch(`http://localhost:8080/admin/estado-salud/${editEstadoSaludId}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            ...editEstadoSaludForm,
                            animalId: Number(animalId),
                          }),
                        })
                        if (!res.ok) throw new Error()
                        setEditEstadoSaludMsg({ type: "success", text: "Estado de salud editado correctamente." })
                        setTimeout(() => {
                          setShowEditEstadoSalud(false)
                          setEditEstadoSaludMsg(null)
                          setEditEstadoSaludId(null)
                        }, 1200)
                      } catch {
                        setEditEstadoSaludMsg({ type: "error", text: "Error al editar el estado de salud." })
                      }
                    }}
                    className="space-y-3"
                  >
                    <Input
                      placeholder="Descripción"
                      value={editEstadoSaludForm.descripcion}
                      onChange={e => setEditEstadoSaludForm(f => ({ ...f, descripcion: e.target.value }))}
                    />
                    <Input
                      placeholder="Estado"
                      value={editEstadoSaludForm.estado}
                      onChange={e => setEditEstadoSaludForm(f => ({ ...f, estado: e.target.value }))}
                    />
                    <Input
                      type="date"
                      placeholder="Fecha"
                      value={editEstadoSaludForm.fecha}
                      onChange={e => setEditEstadoSaludForm(f => ({ ...f, fecha: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setShowEditEstadoSalud(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit">Guardar</Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal Eliminar */}
            {showDeleteEstadoSalud && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Eliminar estado de salud</h2>
                  <p className="mb-4">¿Estás seguro de que deseas eliminar este estado de salud?</p>
                  {deleteEstadoSaludMsg && (
                    <div className="mb-4 px-4 py-2 rounded text-sm bg-red-100 text-red-700 border border-red-300">
                      {deleteEstadoSaludMsg}
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteEstadoSalud(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        const token = localStorage.getItem("zoo_token")
                        if (!token || !deleteEstadoSaludId) return
                        try {
                          const res = await fetch(`http://localhost:8080/admin/estado-salud/${deleteEstadoSaludId}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                          if (!res.ok) throw new Error()
                          setShowDeleteEstadoSalud(false)
                          setDeleteEstadoSaludId(null)
                          setDeleteEstadoSaludMsg(null)
                          setEstadosSalud(estadosSalud.filter(e => e.id !== deleteEstadoSaludId))
                        } catch {
                          setDeleteEstadoSaludMsg("Error al eliminar el estado de salud.")
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Modal para ver archivo (imágenes en grande) */}
        {showViewArchivo && archivoUrlToView && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
            <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center max-w-3xl">
              <div className="flex justify-between w-full mb-2">
                <button
                  className="text-gray-700 font-bold"
                  onClick={() => setShowViewArchivo(false)}
                >
                  Cerrar
                </button>
                <div className="flex gap-2">
                  <button
                    className="px-2 py-1 bg-gray-200 rounded"
                    onClick={() => setZoom(z => Math.max(0.2, z - 0.2))}
                  >
                    -
                  </button>
                  <span className="px-2">{Math.round(zoom * 100)}%</span>
                  <button
                    className="px-2 py-1 bg-gray-200 rounded"
                    onClick={() => setZoom(z => Math.min(5, z + 0.2))}
                  >
                    +
                  </button>
                  <button
                    className="ml-4 px-2 py-1 bg-blue-600 text-white rounded"
                    onClick={() => {
                      const printWindow = window.open("", "_blank")
                      if (printWindow) {
                        printWindow.document.write(`
                  <html>
                    <head>
                      <title>Imprimir imagen</title>
                      <style>
                        body { margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }
                        img { max-width: 100vw; max-height: 100vh; }
                      </style>
                    </head>
                    <body>
                      <img src="${archivoUrlToView}" />
                      <script>
                        window.onload = function() { window.print(); }
                      </script>
                    </body>
                  </html>
                `)
                        printWindow.document.close()
                      }
                    }}
                  >
                    Imprimir
                  </button>
                </div>
              </div>
              <div className="overflow-auto max-h-[70vh] max-w-full flex justify-center items-center">
                <img
                  src={archivoUrlToView}
                  alt="Archivo"
                  style={{ transform: `scale(${zoom})`, transition: "transform 0.2s" }}
                  className="max-h-[70vh] max-w-full"
                />
              </div>
            </div>
          </div>
        )}
      </MainLayout>
    </ProtectedRoute>
  )
}