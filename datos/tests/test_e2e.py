import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).parent.parent / "liga.py"


@pytest.mark.e2e
def test_el_script_corre_de_punta_a_punta():
    salida = subprocess.run([sys.executable, str(SCRIPT)], capture_output=True, text=True, check=True)

    assert "Fecha 1: 10 goles" in salida.stdout


@pytest.mark.e2e
def test_hu1_muestra_la_tabla_de_posiciones():
    comando = "from liga import cargar, posiciones; print(posiciones(cargar()))"
    salida = subprocess.run([sys.executable, "-c", comando], cwd=SCRIPT.parent, capture_output=True, text=True, check=True)

    assert "('boca-unidos', 2, 1, 1, 0, 4, 1, 3, 4)" in salida.stdout
    assert "('curupay', 2, 0, 0, 2, 0, 3, -3, 0)" in salida.stdout
