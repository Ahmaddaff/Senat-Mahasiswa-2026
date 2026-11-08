"""Tes suara_per_kategori (Suara per Kategori)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from suara_per_kategori import suara_per_kategori


def test_suara_per_kategori():
    assert suara_per_kategori([{'kategori':'A','suara':2}])['A'] == 2
