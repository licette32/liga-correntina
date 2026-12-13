import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture = structuredClone(partidos)

type Partido = (typeof partidos)[number]
type ResultadoPartido = { id: number; golesLocal: number; golesVisitante: number }
type Validacion = { datos: ResultadoPartido } | { error: string }

function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null
}

function esEntero(valor: unknown): valor is number {
  return typeof valor === 'number' && Number.isInteger(valor)
}

function esGoles(valor: unknown): valor is number {
  return esEntero(valor) && valor >= 0
}

function validarResultado(body: unknown): Validacion {
  if (!esObjeto(body) || !esEntero(body.id)) {
    return { error: 'id debe ser un entero' }
  }
  if (!esGoles(body.golesLocal)) {
    return { error: 'golesLocal debe ser un entero mayor o igual a 0' }
  }
  if (!esGoles(body.golesVisitante)) {
    return { error: 'golesVisitante debe ser un entero mayor o igual a 0' }
  }
  const { id, golesLocal, golesVisitante } = body
  return { datos: { id, golesLocal, golesVisitante } }
}

function buscarPartido(id: number): Partido | undefined {
  return fixture.find((partido) => partido.id === id)
}

function guardarResultado(
  id: number,
  golesLocal: number,
  golesVisitante: number,
): Partido | undefined {
  const partido = buscarPartido(id)
  if (!partido) {
    return undefined
  }
  partido.golesLocal = golesLocal
  partido.golesVisitante = golesVisitante
  return partido
}

function buscarEquipo(id: string) {
  return equipos.find((equipo) => equipo.id === id)
}

function partidosDeEquipo(id: string): Partido[] {
  return fixture
    .filter((partido) => partido.local === id || partido.visitante === id)
    .sort((a, b) => a.fecha - b.fecha || a.id - b.id)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const validacion = validarResultado(req.body)
  if ('error' in validacion) {
    return res.status(400).json({ error: validacion.error })
  }
  const { id, golesLocal, golesVisitante } = validacion.datos
  const partido = guardarResultado(id, golesLocal, golesVisitante)
  if (!partido) {
    return res.status(404).json({ error: `El partido ${id} no existe` })
  }
  res.json(partido)
})

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!buscarEquipo(id)) {
    return res.status(404).json({ error: `El equipo ${id} no existe` })
  }
  res.json(partidosDeEquipo(id))
})
