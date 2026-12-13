# Plan: Cargar resultados y consultar partidos de un equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
`node/src/app.ts` (más tests en `tests/partidos.test.ts`)

## Enfoque
- Agregar los handlers `POST /partidos` y `GET /equipos/:id/partidos` en `app.ts`.
- Lógica en funciones aparte: validar body, buscar partido, buscar equipo, filtrar y ordenar partidos.
- Exportar `reiniciarFixture()` para que cada test recree el estado en memoria desde `partidos.json`.

## Estándares que aplican
- Handler máximo 15 líneas; validar entrada antes de usarla.
- `400`/`404` con `{ "error": "..." }` nombrando el campo.
- Dominio en español; sin `any`; un test por CA con su ID.

## Riesgos y casos borde
- Validar el body antes de buscar el `id` (400 gana a 404).
- Ordenar por `fecha` y luego `id`; no duplicar el partido 9 en la lista.
- No depender del orden entre tests: reiniciar el fixture.
