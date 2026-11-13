"""Tes safe_length (Batasi Panjang Input)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from safe_length import safe_length


def test_safe_length():
    assert safe_length('abcdef', 3) == 'abc'
