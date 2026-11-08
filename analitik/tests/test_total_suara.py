"""Tes total_suara (Total Suara Aspirasi)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from total_suara import total_suara


def test_total_suara():
    assert total_suara([{'suara':3},{'suara':4}]) == 7
