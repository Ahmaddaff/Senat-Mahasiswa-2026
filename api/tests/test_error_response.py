"""Tes error_response (Respons Error)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from error_response import error_response


def test_error_response():
    assert error_response('bad', 400)['status'] == 400
