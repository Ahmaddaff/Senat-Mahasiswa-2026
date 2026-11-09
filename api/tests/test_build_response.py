"""Tes build_response (Bangun Respons JSON)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from build_response import build_response


def test_build_response():
    assert build_response([1])['ok'] == True
