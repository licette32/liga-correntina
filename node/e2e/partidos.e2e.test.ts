import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: cargar resultado y consultar equipo', () => {
  it('HU-1 y HU-2 cargan el partido 10 y lo ven en boca-unidos', async () => {
    const carga = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 10, golesLocal: 3, golesVisitante: 1 }),
    })

    expect(carga.status).toBe(200)
    expect(await carga.json()).toMatchObject({ id: 10, golesLocal: 3, golesVisitante: 1 })

    const consulta = await fetch(`${url}/equipos/boca-unidos/partidos`)

    expect(consulta.status).toBe(200)
    expect(await consulta.json()).toContainEqual(
      expect.objectContaining({ id: 10, golesLocal: 3, golesVisitante: 1 }),
    )
  })
})
