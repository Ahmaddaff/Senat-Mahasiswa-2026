"""Tes is_cacheable (Cek Bisa Di-cache)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from is_cacheable import is_cacheable


def test_is_cacheable():
    assert is_cacheable('app.js') == True
