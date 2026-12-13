# Revisión: Tabla de posiciones (datos)
- HU-1: cumplida vía `datos/tests/test_e2e.py:18` `test_hu1_muestra_la_tabla_de_posiciones`; verifica primera/última fila por substring (el orden completo lo prueba CA-11).
- CA-1 a CA-3: cumplidos con `test_ca1_suma_puntos_y_partidos`, `test_ca2_calcula_goles_y_diferencia`, `test_ca3_devuelve_columnas_en_orden` (`datos/tests/test_liga.py:17,24,30`).
- CA-4 a CA-7: cumplidos con `test_ca4_desempata_por_puntos`, `test_ca5_desempata_por_diferencia`, `test_ca6_desempata_por_goles_a_favor`, `test_ca7_desempata_por_nombre` (`test_liga.py:35,40,49,58`).
- CA-8 a CA-11: cumplidos con `test_ca8_ignora_partido_sin_goles`, `test_ca9_ignora_partido_con_un_solo_gol`, `test_ca10_incluye_equipo_sin_jugar`, `test_ca11_coincide_con_partidos_csv` (`test_liga.py:67,75,83,88`); corrí pytest: 12 unitarios + 2 E2E pasan.
- Estándares (general.md/datos.md): cumple límites, `snake_case`/`test_ca<N>`, SQL de 23 líneas con AS, columnas explícitas e `IS NOT NULL`, type hints y docstring en `posiciones` (`datos/liga.py:40`); observación menor: `*3` de pts sin constante y columnas amontonadas en `datos/sql/posiciones.sql:16,20`.
- T3/E2E: T3 está `[x]` hoy, pero no hay evidencia de que se marcó antes de escribir el E2E: en el commit `dd6fb94` ya estaban juntos T1-T3, el código y `test_hu1_...`, con T4 sin marcar.
- Tareas: ninguna sin marcar (T1-T5 `[x]`); salvedad anterior de orden; T5 coincide en el working copy (README líneas 14-15 y spec `implementada`).
- Bordes: CA-8/9/10 cubren nulos y equipo sin jugados (falta test específico de equipo que solo aparece con un gol nulo); código solo-para-test: ninguno, sin hardcode; fuera de alcance: ninguno (`__main__`/`cargar`/`consultar`/`goles_por_fecha` intactos, sin columna de posición).

## Comentarios para la clase
- En opencode el agente revisor no es invocable como subagente; lo resolví leyendo .claude/agents/revisor.md y pidiéndole que siga sus instrucciones.
- La spec llegó a 11 CA (el máximo de sdd-mini es 4). Lo pedí a propósito: un CA por cada nivel de desempate y por cada caso borde (goles vacíos, un solo gol, equipo sin jugar).
- Antes de aprobar la spec pedí partir CA-1 y agregar CA por desempate. Después de aprobarla, en la fase roja (T1) ajusté CA-9 (gol local vacío) y CA-11 (tabla completa de 8 filas), antes de que existiera código de producción: esos tests fallaban por falta de `posiciones`, no por un resultado distinto. En el verde (T2) no toqué ningún test.
- Verificación: el agente calculó solo los valores esperados de CA-11. Los comprobé a mano contra el CSV (fechas 1 y 2), porque un test que valida un número incorrecto pasaría igual en verde.
- Cuando pedí cambios a CA-9 y CA-11, el agente avanzó sin aplicarlos. Lo vi al leer el `git diff` de los tests y se lo reclamé antes de pasar al verde. Leer el diff me sirvió más que confiar en el resumen.
- Sobre la observación de T3: di el OK después de correr la prueba a mano y antes de que se escribiera el E2E, pero commiteé mientras el agente hacía T4, y por eso el historial junta T1-T3 y el E2E en un solo commit.
- Limitación: falta un test de un equipo que aparece solo en un partido con un gol nulo.
- Nivel de proceso vs riesgo: para una tabla de posiciones chica, 11 CA y el ciclo completo fueron más ceremonia de la necesaria. Lo hice a propósito para practicar, pero en un cambio real de bajo riesgo alcanzaría con menos CA.
- Checklist antes de commitear: entiendo el SQL (el LEFT JOIN incluye equipos sin partidos jugados y el COALESCE les pone 0), lo probé a mano y con los tests, y no expuse nada sensible (sin claves ni .env).
