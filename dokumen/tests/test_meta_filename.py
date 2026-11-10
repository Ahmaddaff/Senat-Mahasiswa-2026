"""Tes meta_filename (Nama Berkas Metadata)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from meta_filename import meta_filename


def test_meta_filename():
    assert meta_filename({'nomor':'SK 03/2026'}) == 'sk-03-2026.txt'
