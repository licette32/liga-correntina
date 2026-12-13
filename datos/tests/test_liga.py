import liga
from liga import cargar, goles_por_fecha

CABECERA = "fecha,local,visitante,goles_local,goles_visitante\n"


def _base(tmp_path, filas):
    ruta = tmp_path / "partidos.csv"
    ruta.write_text(CABECERA + filas, encoding="utf-8")
    return cargar(ruta)


def test_suma_los_goles_de_los_partidos_jugados():
    assert goles_por_fecha(cargar()) == [(1, 10), (2, 8)]


def test_ca1_suma_puntos_y_partidos(tmp_path):
    ganado = _base(tmp_path, "1,uno,dos,2,1\n")
    empatado = _base(tmp_path, "1,uno,dos,1,1\n")
    assert liga.posiciones(ganado) == [("uno", 1, 1, 0, 0, 2, 1, 1, 3), ("dos", 1, 0, 0, 1, 1, 2, -1, 0)]
    assert liga.posiciones(empatado) == [("dos", 1, 0, 1, 0, 1, 1, 0, 1), ("uno", 1, 0, 1, 0, 1, 1, 0, 1)]


def test_ca2_calcula_goles_y_diferencia(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,dos,3,1\n"))
    assert tabla[0][5:8] == (3, 1, 2)
    assert tabla[1][5:8] == (1, 3, -2)


def test_ca3_devuelve_columnas_en_orden(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,dos,3,1\n"))
    assert tabla[0] == ("uno", 1, 1, 0, 0, 3, 1, 2, 3)


def test_ca4_desempata_por_puntos(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,dos,2,0\n"))
    assert tabla == [("uno", 1, 1, 0, 0, 2, 0, 2, 3), ("dos", 1, 0, 0, 1, 0, 2, -2, 0)]


def test_ca5_desempata_por_diferencia(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,tres,3,0\n1,dos,tres,1,0\n"))
    assert tabla == [
        ("uno", 1, 1, 0, 0, 3, 0, 3, 3),
        ("dos", 1, 1, 0, 0, 1, 0, 1, 3),
        ("tres", 2, 0, 0, 2, 0, 4, -4, 0),
    ]


def test_ca6_desempata_por_goles_a_favor(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,tres,2,1\n1,dos,tres,1,0\n"))
    assert tabla == [
        ("uno", 1, 1, 0, 0, 2, 1, 1, 3),
        ("dos", 1, 1, 0, 0, 1, 0, 1, 3),
        ("tres", 2, 0, 0, 2, 1, 3, -2, 0),
    ]


def test_ca7_desempata_por_nombre(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,zeta,gamma,1,0\n1,alfa,gamma,1,0\n"))
    assert tabla == [
        ("alfa", 1, 1, 0, 0, 1, 0, 1, 3),
        ("zeta", 1, 1, 0, 0, 1, 0, 1, 3),
        ("gamma", 2, 0, 0, 2, 0, 2, -2, 0),
    ]


def test_ca8_ignora_partido_sin_goles(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,dos,2,0\n2,dos,uno,,\n"))
    assert tabla == [
        ("uno", 1, 1, 0, 0, 2, 0, 2, 3),
        ("dos", 1, 0, 0, 1, 0, 2, -2, 0),
    ]


def test_ca9_ignora_partido_con_un_solo_gol(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,dos,2,\n1,uno,dos,,1\n2,dos,uno,0,1\n"))
    assert tabla == [
        ("uno", 1, 1, 0, 0, 1, 0, 1, 3),
        ("dos", 1, 0, 0, 1, 0, 1, -1, 0),
    ]


def test_ca10_incluye_equipo_sin_jugar(tmp_path):
    tabla = liga.posiciones(_base(tmp_path, "1,uno,dos,1,0\n1,tres,uno,,\n"))
    assert ("tres", 0, 0, 0, 0, 0, 0, 0, 0) in tabla


def test_ca11_coincide_con_partidos_csv():
    assert liga.posiciones(cargar()) == [
        ("boca-unidos", 2, 1, 1, 0, 4, 1, 3, 4),
        ("sportivo", 2, 1, 1, 0, 3, 1, 2, 4),
        ("camba-cua", 2, 1, 1, 0, 4, 3, 1, 4),
        ("mandiyu", 2, 1, 1, 0, 2, 1, 1, 4),
        ("alvear", 2, 1, 0, 1, 1, 3, -2, 3),
        ("boca", 2, 0, 2, 0, 3, 3, 0, 2),
        ("river", 2, 0, 0, 2, 1, 3, -2, 0),
        ("curupay", 2, 0, 0, 2, 0, 3, -3, 0),
    ]
