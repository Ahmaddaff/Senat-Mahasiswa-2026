"""Tes fallback_asset (Aset Fallback)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from fallback_asset import fallback_asset


def test_fallback_asset():
    assert fallback_asset('/api/x') == '/offline.html'
