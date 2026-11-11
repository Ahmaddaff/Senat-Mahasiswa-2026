"""Tes luminance (Luminansi Relatif)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from luminance import luminance


def test_luminance():
    assert round(luminance(255,255,255), 2) == 1.0
