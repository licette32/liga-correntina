import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import equipos from '../data/equipos.json'
import { TarjetaPartido } from './TarjetaPartido'

describe('TarjetaPartido', () => {
  it('CA-1 muestra el ganador local y el marcador', () => {
    render(
      <TarjetaPartido
        equipos={equipos}
        partido={{ id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }}
      />,
    )

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })
    expect(within(tarjeta).getByText('Ganó Camba Cuá FC')).toBeInTheDocument()
    expect(within(tarjeta).getByText('2 - 1')).toBeInTheDocument()
  })

  it('CA-2 muestra el ganador visitante', () => {
    render(
      <TarjetaPartido
        equipos={equipos}
        partido={{ id: 4, fecha: 1, local: 'curupay', visitante: 'sportivo', golesLocal: 0, golesVisitante: 2 }}
      />,
    )

    const tarjeta = screen.getByRole('article', { name: 'Curupay vs Sportivo' })
    expect(within(tarjeta).getByText('Ganó Sportivo')).toBeInTheDocument()
  })

  it('CA-3 muestra empate en 1-1 y en 0-0 sin ganador', () => {
    render(
      <>
        <TarjetaPartido
          equipos={equipos}
          partido={{ id: 2, fecha: 1, local: 'mandiyu', visitante: 'boca', golesLocal: 1, golesVisitante: 1 }}
        />
        <TarjetaPartido
          equipos={equipos}
          partido={{ id: 99, fecha: 1, local: 'river', visitante: 'alvear', golesLocal: 0, golesVisitante: 0 }}
        />
      </>,
    )

    const empate = screen.getByRole('article', { name: 'Deportivo Mandiyú vs Boca Juniors' })
    const ceroACero = screen.getByRole('article', { name: 'River Plate vs Alvear' })
    expect(within(empate).getByText('Empate')).toBeInTheDocument()
    expect(within(ceroACero).getByText('Empate')).toBeInTheDocument()
    expect(within(empate).queryByText(/Ganó/)).not.toBeInTheDocument()
    expect(within(ceroACero).queryByText(/Ganó/)).not.toBeInTheDocument()
  })

  it('CA-4 muestra pendiente sin goles ni ganador', () => {
    render(
      <TarjetaPartido
        equipos={equipos}
        partido={{ id: 9, fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: null, golesVisitante: null }}
      />,
    )

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC vs Deportivo Mandiyú' })
    expect(within(tarjeta).getByText('Pendiente')).toBeInTheDocument()
    expect(within(tarjeta).queryByText(/Ganó/)).not.toBeInTheDocument()
    expect(within(tarjeta).queryByText(/null/)).not.toBeInTheDocument()
    expect(within(tarjeta).queryByText(/undefined/)).not.toBeInTheDocument()
  })
})
