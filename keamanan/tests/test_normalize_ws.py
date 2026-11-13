"""Tes normalize_ws (Normalisasi Spasi)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from normalize_ws import normalize_ws


def test_normalize_ws():
    assert normalize_ws('a   b') == 'a b'
