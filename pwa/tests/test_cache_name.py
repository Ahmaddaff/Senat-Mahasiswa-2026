"""Tes cache_name (Nama Cache Versi)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from cache_name import cache_name


def test_cache_name():
    assert cache_name(2) == 'senat-v2'
