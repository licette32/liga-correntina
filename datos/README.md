# Datos: tabla de posiciones

**Pedido:** "Quiero la tabla de posiciones del torneo."

- Datos: `data/partidos.csv` (los goles vacíos son partidos sin jugar).
- Dónde: una consulta nueva `sql/posiciones.sql` y su función en `liga.py`.
- Ejemplo a seguir: `sql/goles_por_fecha.sql` y `tests/test_liga.py`.
- E2E: en `tests/`, marcado con `@pytest.mark.e2e`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `python liga.py`

Tabla de posiciones: `posiciones(cargar())` usa `sql/posiciones.sql` y devuelve `(equipo, pj, pg, pe, pp, gf, gc, dg, pts)` ordenada por pts, dg, gf, equipo.
Probar: `python -c "from liga import cargar, posiciones; print(posiciones(cargar()))"` — primera fila `boca-unidos` (4 pts), última `curupay` (0).
