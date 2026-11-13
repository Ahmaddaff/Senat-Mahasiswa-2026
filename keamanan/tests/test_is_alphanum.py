"""Tes is_alphanum (Cek Alfanumerik)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from is_alphanum import is_alphanum


def test_is_alphanum():
    assert is_alphanum('Abc 123') == True
