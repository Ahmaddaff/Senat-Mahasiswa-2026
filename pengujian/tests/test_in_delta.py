"""Tes in_delta (Bandingkan dengan Toleransi)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from in_delta import in_delta


def test_in_delta():
    assert in_delta(1.0, 1.001, 0.01) == True
