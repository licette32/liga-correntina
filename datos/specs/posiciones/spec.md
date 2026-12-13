# Tabla de posiciones

**Módulo:** datos
**Estado:** implementada

## Problema
No hay forma de ver la tabla de posiciones del torneo desde los datos cargados.

## Decisiones
- Solo cuentan partidos con ambos goles no nulos; un gol vacío = sin jugar.
- Puntos: 3 por victoria, 1 por empate, 0 por derrota.
- Columnas: `(equipo, pj, pg, pe, pp, gf, gc, dg, pts)`.
- Orden: pts desc, dg desc, gf desc, equipo asc.
- Incluye todos los equipos del CSV; sin partidos jugados, todo 0.
- Sin columna de posición numérica: el orden de las filas es la posición.
- CA-1 a CA-10 usan una base armada dentro del test, con pocos partidos inventados (no `data/partidos.csv`).
- CA-11 corre contra `data/partidos.csv` real.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | persona que sigue el torneo | ver la tabla de posiciones ordenada | saber el estado de cada equipo |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | 2 equipos, 1 partido: `uno 2-1 dos`; y empate `uno 1-1 dos` | `posiciones(base)` | ganado: `uno pj1 pg1 pe0 pp0 pts3`, `dos pj1 pg0 pe0 pp1 pts0`; empatado: ambos `pj1 pe1 pts1` |
| CA-2 | HU-1 | 2 equipos, 1 partido: `uno 3-1 dos` | `posiciones(base)` | `uno gf3 gc1 dg2`; `dos gf1 gc3 dg-2` |
| CA-3 | HU-1 | 2 equipos, 1 partido: `uno 3-1 dos` | `posiciones(base)` | primera fila exactamente `("uno",1,1,0,0,3,1,2,3)`: columnas `(equipo,pj,pg,pe,pp,gf,gc,dg,pts)` en ese orden |
| CA-4 | HU-1 | `uno 2-0 dos` | `posiciones(base)` | orden `[uno, dos]`: `uno pts3` antes que `dos pts0` (desempate por pts) |
| CA-5 | HU-1 | `uno 3-0 tres` y `dos 1-0 tres` | `posiciones(base)` | orden `[uno, dos, tres]`: empate en pts (3), `uno dg3` antes que `dos dg1` (desempate por dg) |
| CA-6 | HU-1 | `uno 2-1 tres` y `dos 1-0 tres` | `posiciones(base)` | orden `[uno, dos, tres]`: empate en pts (3) y dg (+1), `uno gf2` antes que `dos gf1` (desempate por gf) |
| CA-7 | HU-1 | `zeta 1-0 gamma` y `alfa 1-0 gamma` | `posiciones(base)` | orden `[alfa, zeta, gamma]`: empate total en pts/dg/gf (3/+1/1), gana nombre A-Z (desempate por nombre) |
| CA-8 | HU-1 | jugado `uno 2-0 dos` y sin jugar `dos vs uno` con ambos goles vacios | `posiciones(base)` | ambos `pj1`: el partido vacio no cuenta (`uno pts3`, `dos pts0`) |
| CA-9 | HU-1 | con un solo gol: visitante vacio `uno 2-(vacío)` (`1,uno,dos,2,`) y local vacio `uno (vacío)-1 dos` (`1,uno,dos,,1`), mas jugado `dos 0-1 uno` | `posiciones(base)` | ambos `pj1`: ninguno de los de un solo gol cuenta (`uno pg1 pts3`, `dos pp1 pts0`) |
| CA-10 | HU-1 | jugado `uno 1-0 dos` y `tres vs uno` sin jugar | `posiciones(base)` | fila `("tres",0,0,0,0,0,0,0,0)` presente: equipo sin jugados, todo 0 |
| CA-11 | HU-1 | `data/partidos.csv` cargado (fecha 3 con goles vacios) | `posiciones(base)` | tabla completa de 8 equipos comparada entera con `==`, verificable a mano contra el CSV (fechas 1-2) |

## Fuera de alcance
- Columna de posición numerica.
- Mostrar la tabla en `__main__` ni cambiar `cargar`, `consultar` o `goles_por_fecha`.
