WITH equipos AS (
    SELECT local AS equipo
    FROM partidos
    UNION
    SELECT visitante AS equipo
    FROM partidos
), jugados AS (
    SELECT local AS equipo, goles_local AS favor, goles_visitante AS contra
    FROM partidos
    WHERE goles_local IS NOT NULL AND goles_visitante IS NOT NULL
    UNION ALL
    SELECT visitante AS equipo, goles_visitante AS favor, goles_local AS contra
    FROM partidos
    WHERE goles_local IS NOT NULL AND goles_visitante IS NOT NULL
), estadisticas AS (
    SELECT equipo AS equipo, COUNT(equipo) AS pj, SUM(favor > contra) AS pg, SUM(favor = contra) AS pe, SUM(favor < contra) AS pp, SUM(favor) AS gf, SUM(contra) AS gc
    FROM jugados
    GROUP BY equipo
)
SELECT e.equipo AS equipo, COALESCE(s.pj, 0) AS pj, COALESCE(s.pg, 0) AS pg, COALESCE(s.pe, 0) AS pe, COALESCE(s.pp, 0) AS pp, COALESCE(s.gf, 0) AS gf, COALESCE(s.gc, 0) AS gc, COALESCE(s.gf, 0) - COALESCE(s.gc, 0) AS dg, COALESCE(s.pg, 0) * 3 + COALESCE(s.pe, 0) AS pts
FROM equipos AS e
LEFT JOIN estadisticas AS s ON s.equipo = e.equipo
ORDER BY pts DESC, dg DESC, gf DESC, equipo ASC;
