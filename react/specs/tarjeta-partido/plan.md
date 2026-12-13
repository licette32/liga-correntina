# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `react/src/components/TarjetaPartido.tsx` (nuevo). `App.tsx` solo se toca para importarlo y mostrarlo.

## Enfoque
- Función pura `calcularGanador(partido, equipos)`: "Pendiente" si algún gol es `null`; "Empate" si son iguales; "Ganó <nombre>" según el mayor.
- `TarjetaPartido` recibe `{ partido, equipos }`, resuelve nombres y arma un `<article>` con fecha, marcador y texto del ganador.
- `App.tsx` pasa `partidos` y `equipos` y renderiza una tarjeta por partido bajo "Partidos".
- Tests con Vitest + Testing Library por rol, usando `within` del `<article>`.

## Estándares que aplican
- Dominio en español, `import type`, sin `any`, `key` por `id`.
- Función ≤20 líneas, componente ≤60, props ≤5; lógica fuera del JSX.
- Un test por CA con el ID en el nombre; un E2E por HU.
- Lo que se comunica con color también con texto.

## Riesgos y casos borde
- `0` es válido: comparar contra `null`, no por falsy.
- `equipos` sin el id: mostrar el id crudo.
- Nombres repetidos entre lista y tarjetas: buscar con `within` del `<article>`.
