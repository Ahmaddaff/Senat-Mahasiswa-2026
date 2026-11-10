"""Tes parse_nomor (Parsing Nomor Dokumen)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from parse_nomor import parse_nomor


def test_parse_nomor():
    assert parse_nomor('SK 03/2026')['urut'] == 3
