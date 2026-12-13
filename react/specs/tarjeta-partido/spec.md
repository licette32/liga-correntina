# Tarjeta de partido

**Módulo:** react
**Estado:** aprobada

## Problema
La portada solo lista equipos. Se necesita ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones
- Mostrar los 12 partidos; los de goles `null` van "Pendiente" sin ganador.
- `TarjetaPartido` recibe `partido` y `equipos` por props; resuelve nombres por id y, si no lo encuentra, muestra el id.
- Formato: "Fecha N", "Local 2 - 1 Visitante" y texto visible "Ganó <equipo>", "Empate" o "Pendiente". Cada tarjeta es un `<article>`; el estilo es opcional.
- Cada `<article>` tiene nombre accesible `aria-label` "Local vs Visitante" (por ejemplo "Camba Cuá FC vs River Plate"); los tests lo buscan con `getByRole('article', { name })`.
- Los partidos pendientes no muestran goles (ni "null" ni "undefined").
- La lógica de ganador va en una función pura en el mismo archivo, fuera del JSX.
- "Pendiente" = al menos un gol `null`; `0` es válido (0-0 es "Empate"). Sin chequeos por falsy.
- Se muestra en `App.tsx` debajo de `ListaEquipos`, bajo el título "Partidos".
- Tests y E2E buscan dentro de cada `<article>` (`within`) porque los nombres también están en la lista de equipos.

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | aficionado | ver cada partido en una tarjeta con quién ganó | seguir los resultados de la liga |

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | el partido 1 (Camba Cuá 2-1 River) | se muestra su tarjeta | dice "Ganó Camba Cuá FC" y muestra el marcador "2 - 1" |
| CA-2 | HU-1 | el partido 4 (Curupay 0-2 Sportivo) | se muestra su tarjeta | dice "Ganó Sportivo" |
| CA-3 | HU-1 | el partido 2 (1-1) y un 0-0 construido | se muestran sus tarjetas | ambas dicen "Empate" y ninguna dice "Ganó" |
| CA-4 | HU-1 | el partido 9 (fecha 3, goles `null`) | se muestra su tarjeta | dice "Pendiente", no dice "Ganó" y no muestra goles (ni "null" ni "undefined") |

## Fuera de alcance
- Agrupar por fecha, filtrar, tabla de posiciones, diseño/estilos.
- Datos fuera de los JSON existentes.

## Supuestos
- `App.tsx` se toca solo para montar `TarjetaPartido` (lo exige el README); el código nuevo vive en `TarjetaPartido.tsx`.
