# Tareas: Cargar resultados y consultar partidos de un equipo

**Módulo:** node
**Plan:** `plan.md`

Marcá `[x]` al terminar cada una. Orden fijo: rojo, verde, prueba humana, E2E, cierre.

- [ ] T1 **Rojo** (testeador): un test por criterio (CA-1…CA-6) en `tests/partidos.test.ts`, reiniciando el fixture. Correr: fallan por falta de funcionalidad.
- [ ] T2 **Verde** (codeador): código mínimo en `src/app.ts`. Correr: pasan los unitarios. Decir cómo probarlo a mano.
- [ ] T3 **Prueba humana** (persona): prueba a mano y da el OK. **PARAR hasta el OK.** Solo la persona marca esta tarea.
- [ ] T4 **E2E** (testeador): cargar el resultado del partido 10 y verlo en `GET /equipos/boca-unidos/partidos`. Correr: pasa.
- [ ] T5 **Cierre y documentación** (codeador): README del módulo y estado `implementada` en `spec.md`. Resumen final.
