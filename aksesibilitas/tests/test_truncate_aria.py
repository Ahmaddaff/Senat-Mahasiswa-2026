"""Tes truncate_aria (Batasi Panjang Label)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from truncate_aria import truncate_aria


def test_truncate_aria():
    assert truncate_aria('Panjang Sekali', 6) == 'Panan…'
