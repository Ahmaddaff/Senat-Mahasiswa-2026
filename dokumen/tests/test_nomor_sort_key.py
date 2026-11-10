"""Tes nomor_sort_key (Kunci Urut Nomor)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from nomor_sort_key import nomor_sort_key


def test_nomor_sort_key():
    assert nomor_sort_key({'tahun':2026})[0] == 2026
