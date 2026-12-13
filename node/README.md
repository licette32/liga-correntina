# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

## Cargar y consultar (implementado)

- `POST /partidos` con `{ "id": 9, "golesLocal": 2, "golesVisitante": 0 }` completa un partido del fixture (200) y sobrescribe si ya tenía resultado.
- `GET /equipos/camba-cua/partidos` lista los partidos del equipo (como local o visitante), ordenados por fecha e id.
- Errores: 400 con `{ "error" }` si el body es inválido; 404 si el partido o el equipo no existe.

Probar a mano: `npm run dev` (puerto 3000). Tests: `npm test` y `npm run e2e`.
