"""Tes aria_label (Bangun aria-label)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from aria_label import aria_label


def test_aria_label():
    assert aria_label('A') == 'Dukung aspirasi A'
