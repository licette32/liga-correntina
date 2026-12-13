# Tareas: Tarjeta de partido

**Módulo:** react
**Plan:** `plan.md`

Marcá `[x]` al terminar cada una. Orden fijo: rojo, verde, prueba humana, E2E, cierre.
Los unitarios se escriben **antes** del código (T1). Los E2E se escriben **después** del OK de la persona (T4), nunca antes.

- [x] T1 **Rojo** (testeador): un test por criterio (CA-1…CA-4). Correr: tienen que fallar por falta de funcionalidad.
- [x] T2 **Verde** (codeador): código mínimo en `TarjetaPartido.tsx` y montaje en `App.tsx`. Correr: pasan los unitarios. Decir cómo probarlo a mano (menos de 5 líneas).
- [x] T3 **Prueba humana** (persona): prueba a mano y da el OK. **PARAR hasta el OK.** Solo la persona marca esta tarea.
- [ ] T4 **E2E** (testeador): una sola prueba de la portada para HU-1. Dado que se abre `/`, entonces hay 12 `<article>` de partido, 4 dicen "Pendiente" y el partido 1 ("Camba Cuá FC vs River Plate") dice "Ganó Camba Cuá FC". Correr: pasa.
- [ ] T5 **Cierre y documentación** (codeador): agregar al `README.md` qué hace lo nuevo y cómo probarlo. Pasar `spec.md` a `implementada`. Resumen final (menos de 8 líneas).
