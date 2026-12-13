import request from 'supertest'
import { beforeEach, describe, expect, it } from 'vitest'
import partidos from '../src/data/partidos.json' with { type: 'json' }
import { app, fixture } from '../src/app.js'

beforeEach(() => {
  fixture.splice(0, fixture.length, ...structuredClone(partidos))
})

describe('POST /partidos', () => {
  it('CA-1 carga el resultado del partido 9 y lo devuelve', async () => {
    const res = await request(app)
      .post('/partidos')
      .send({ id: 9, golesLocal: 2, golesVisitante: 0 })

    expect(res.status).toBe(200)
    expect(res.body).toEqual({
      id: 9,
      fecha: 3,
      local: 'camba-cua',
      visitante: 'mandiyu',
      golesLocal: 2,
      golesVisitante: 0,
    })
  })

  it('CA-2 responde 404 con error para un id inexistente', async () => {
    const res = await request(app)
      .post('/partidos')
      .send({ id: 999, golesLocal: 1, golesVisitante: 0 })

    expect(res.status).toBe(404)
    expect(res.body.error).toEqual(expect.any(String))
    expect(res.body.error.length).toBeGreaterThan(0)
  })

  const casosInvalidos = [
    { caso: 'golesLocal negativo', body: { id: 9, golesLocal: -1, golesVisitante: 0 }, campo: 'golesLocal' },
    { caso: 'golesVisitante texto', body: { id: 9, golesLocal: 1, golesVisitante: 'dos' }, campo: 'golesVisitante' },
    { caso: 'golesLocal decimal', body: { id: 9, golesLocal: 1.5, golesVisitante: 0 }, campo: 'golesLocal' },
    { caso: 'falta golesVisitante', body: { id: 9, golesLocal: 1 }, campo: 'golesVisitante' },
    { caso: 'falta id', body: { golesLocal: 1, golesVisitante: 0 }, campo: 'id' },
    { caso: 'id inexistente con goles invalidos', body: { id: 999, golesLocal: -1, golesVisitante: 0 }, campo: 'golesLocal' },
  ]

  it.each(casosInvalidos)('CA-3 responde 400 por $caso', async ({ body, campo }) => {
    const res = await request(app).post('/partidos').send(body)

    expect(res.status).toBe(400)
    expect(res.body.error).toEqual(expect.any(String))
    expect(res.body.error.length).toBeGreaterThan(0)
    expect(res.body.error).toMatch(new RegExp(`\\b${campo}\\b`))
  })

  it('CA-4 sobrescribe el partido 1 con 0-0', async () => {
    const res = await request(app)
      .post('/partidos')
      .send({ id: 1, golesLocal: 0, golesVisitante: 0 })

    expect(res.status).toBe(200)
    expect(res.body).toMatchObject({ id: 1, golesLocal: 0, golesVisitante: 0 })
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-5 devuelve los partidos de camba-cua ordenados', async () => {
    const res = await request(app).get('/equipos/camba-cua/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((partido: { id: number }) => partido.id)).toEqual([1, 6, 9])
    expect(res.body.find((partido: { id: number }) => partido.id === 9)).toMatchObject({
      golesLocal: null,
      golesVisitante: null,
    })
  })

  it('CA-6 responde 404 con error para un equipo inexistente', async () => {
    const res = await request(app).get('/equipos/no-existe/partidos')

    expect(res.status).toBe(404)
    expect(res.body.error).toEqual(expect.any(String))
    expect(res.body.error.length).toBeGreaterThan(0)
  })
})
