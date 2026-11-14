"""Tes fixture (Buat Fixture Uji)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from fixture import fixture


def test_fixture():
    assert len(fixture(3)) == 3
