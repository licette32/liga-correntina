import type { Equipo, Partido } from '../types'

type Props = { partido: Partido; equipos: Equipo[] }

function buscarNombre(equipos: Equipo[], id: string) {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

export function calcularResultado(partido: Partido, equipos: Equipo[]) {
  const { golesLocal, golesVisitante } = partido
  if (golesLocal === null || golesVisitante === null) return 'Pendiente'
  if (golesLocal === golesVisitante) return 'Empate'
  const idGanador = golesLocal > golesVisitante ? partido.local : partido.visitante
  return `Ganó ${buscarNombre(equipos, idGanador)}`
}

function formatearMarcador(partido: Partido) {
  if (partido.golesLocal === null || partido.golesVisitante === null) return null
  return `${partido.golesLocal} - ${partido.golesVisitante}`
}

export function TarjetaPartido({ partido, equipos }: Props) {
  const nombreLocal = buscarNombre(equipos, partido.local)
  const nombreVisitante = buscarNombre(equipos, partido.visitante)
  const marcador = formatearMarcador(partido)

  return (
    <article aria-label={`${nombreLocal} vs ${nombreVisitante}`}>
      <h3>Fecha {partido.fecha}</h3>
      <p>{nombreLocal}</p>
      {marcador !== null && <p>{marcador}</p>}
      <p>{nombreVisitante}</p>
      <p>{calcularResultado(partido, equipos)}</p>
    </article>
  )
}
