"""Tes size_label (Label Ukuran Berkas)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from size_label import size_label


def test_size_label():
    assert size_label(2048) == '2.0 MB'
