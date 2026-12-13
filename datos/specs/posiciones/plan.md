# Plan: Tabla de posiciones

**Módulo:** datos
**Spec:** `spec.md`

## Archivo de código
- `datos/liga.py`: funcion `posiciones(base)` que solo llama a `consultar(base, "posiciones")`
- `datos/sql/posiciones.sql`: consulta nueva (patron de `goles_por_fecha.sql`)

## Enfoque
CTE `equipos` con UNION de local/visitante de todos los partidos, CTE `jugados` con UNION ALL de local y visitante solo si ambos goles son no nulos, y CTE `stats` que agrega por equipo. SELECT final con LEFT JOIN y COALESCE a 0, ORDER BY pts, dg, gf, equipo. CA-1 a CA-10 arman bases chicas dentro del test; CA-11 usa `data/partidos.csv`.

## Largo de `posiciones.sql`
Entra en 25 lineas: el borrador contado da 23 lineas fisicas. Simplificaciones respecto de una version con CASE: `SUM(favor > contra)` en vez de CASE por resultado, y la lista de columnas de cada SELECT en una sola linea (una clausula por linea se mantiene).

## Estándares que aplican
- general.md: dominio en español sin tildes en identificadores, funcion <=20 lineas, un test por CA con ID en el nombre.
- datos.md: SQL en `sql/<nombre>.sql` con MAYUSCULAS, una clausula por linea, columnas explicitas con AS, max 25 lineas; Python con type hints y docstring de una linea en funcion nueva; tests `test_ca<N>_<frase>` snake_case.

## Riesgos y casos borde
- Partido con un solo gol NULL: excluido de `jugados` pero sus equipos entran en `equipos`.
- SUM sobre LEFT JOIN sin filas: COALESCE a 0.
- dg calculado en el SELECT final para poder ordenar por el alias.
