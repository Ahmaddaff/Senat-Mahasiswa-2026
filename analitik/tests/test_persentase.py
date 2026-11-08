"""Tes persentase (Persentase dari Total)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from persentase import persentase


def test_persentase():
    assert persentase(1,4) == 25.0
