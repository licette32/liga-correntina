# Cargar resultados y consultar partidos de un equipo

**Módulo:** node
**Estado:** implementada

## Problema
Nadie puede cargar el resultado de un partido ni ver los partidos de un equipo; solo existe `GET /equipos`.

## Decisiones
- `POST /partidos` recibe `{ id, golesLocal, golesVisitante }` y completa un partido ya agendado por `id`.
- Responde `200` con el partido guardado (es una actualización del fixture).
- Valida el body antes de buscar: faltantes o tipos equivocados dan `400` con `{ "error" }` que nombra el campo (`id`, `golesLocal`, `golesVisitante`).
- Goles enteros `>= 0`; si no, `400`. El valor `0` es válido (no significa "falta el dato").
- La validación del body gana: `id` inexistente con goles inválidos da `400`, no `404`.
- `id` inexistente con goles válidos: `404`.
- Si el partido ya tenía resultado, se sobrescribe.
- `GET /equipos/{id}/partidos` devuelve todos los partidos (jugados y pendientes) donde el equipo es local o visitante, ordenados por `fecha` y `id`; equipo inexistente: `404`.
- Cada test reinicia el estado en memoria del fixture.
- Los dos endpoints van en `src/app.ts`; lógica en funciones aparte.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador | cargar el resultado de un partido | actualizar el registro de la liga |
| HU-2 | hincha | consultar los partidos de un equipo | ver sus resultados |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | el partido 9 (fecha 3, camba-cua vs mandiyu) sin goles | POST `{ id: 9, golesLocal: 2, golesVisitante: 0 }` | `200`; cuerpo = partido `{ id: 9, fecha: 3, local: "camba-cua", visitante: "mandiyu", golesLocal: 2, golesVisitante: 0 }` |
| CA-2 | HU-1 | un id que no existe (999) | POST `{ id: 999, golesLocal: 1, golesVisitante: 0 }` | `404`; cuerpo `{ error }` |
| CA-3 | HU-1 | entradas inválidas (ver casos) | POST con cada caso: `golesLocal:-1`, `golesVisitante:"dos"`, `golesLocal:1.5`, sin `golesVisitante`, sin `id`, e `id:999` con goles inválidos | `400` en todos; cuerpo `{ error }` que nombra el campo inválido (`golesLocal`, `golesVisitante` o `id`); el caso `id:999` da `400`, no `404` |
| CA-4 | HU-1 | el partido 1 ya cargado (camba-cua 2-1 river) | POST `{ id: 1, golesLocal: 0, golesVisitante: 0 }` | `200`; cuerpo = partido 1 con `golesLocal: 0` y `golesVisitante: 0` (el 2-1 pasa a 0-0; el `0` es válido) |
| CA-5 | HU-2 | camba-cua con partidos en fechas 1, 2 y 3 | GET `/equipos/camba-cua/partidos` | `200`; cuerpo = array con los partidos de ids `[1, 6, 9]` en ese orden; el partido 9 con `golesLocal: null` y `golesVisitante: null` |
| CA-6 | HU-2 | un equipo que no existe | GET `/equipos/no-existe/partidos` | `404`; cuerpo `{ error }` |

## Fuera de alcance
- Persistencia en base de datos o archivo.
- Crear partidos nuevos.
