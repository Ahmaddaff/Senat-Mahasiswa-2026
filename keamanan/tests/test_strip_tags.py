"""Tes strip_tags (Hapus Tag HTML)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from strip_tags import strip_tags


def test_strip_tags():
    assert strip_tags('<p>Hai</p>') == 'Hai'
