# Revisión: cargar resultados

- HU-1 y HU-2: cumplidas. E2E `e2e/partidos.e2e.test.ts` (carga partido 10 y lo ve en boca-unidos). `npm test` 12/12 y `npm run e2e` 2/2 pasan.
- CA-1…CA-6: cumplidos, cada uno con su test `CA-x` en `tests/partidos.test.ts` (CA-1:11, CA-2:27, CA-3:46, CA-4:55, CA-5:66, CA-6:77).
- T3: marcada `[x]` pero en el mismo commit `e521d88` que T4 y T5 (en `3402135` seguía `[ ]`); no hay evidencia de la prueba humana antes del E2E.
- `tasks.md`: todas `[x]`; coinciden con lo hecho.
- Casos borde sin test: body no objeto/`null`, `id` decimal o texto (no exigidos por CA-3; la validación los cubre igual).
- Código solo para test: `export const fixture` (`src/app.ts:9`) expone el estado interno para el `beforeEach`; el plan pedía `reiniciarFixture()`.
- Fuera de alcance: nada. `app.ts` 92 líneas, handlers ≤15, sin `any`, sin comentarios de debug.

**Veredicto: aprobada con observaciones (T3 y export de `fixture`).**

## Comentarios para la clase

- **T3 y el historial:** la prueba a mano sí se hizo antes del OK, con curl contra `npm run dev` (partido 9 con 2-0 y luego 0-0, 400 por `golesLocal: -1`, 404 por id inexistente y 404 por equipo inexistente), pero no quedó registrada en el historial. La próxima vez commiteo el verde antes del E2E.
- **Lo que atrapé con los tests en 12/12:** verifiqué con `git diff`, `grep` y `curl` que el handler de `POST /partidos` pasaba las 15 líneas del estándar y que `fixture = [...partidos]` compartía objetos con el JSON. Pedí el refactor (`guardarResultado` y `structuredClone`) antes de la prueba a mano; los tests siguieron 12/12 y ninguno lo marcaba.
- **Test débil en el rojo:** en CA-3, `toContain(campo)` dejaba pasar un mensaje genérico para el caso "falta id", porque "id" aparece dentro de "inválido". Lo cambié por una coincidencia de palabra completa antes de escribir código.
- **Limitaciones conocidas:** el E2E importa `app` y hace su propio `listen`, así que no ejecuta `server.ts`; un JSON malformado devuelve el error HTML por defecto de Express y no `{ "error": ... }`.
