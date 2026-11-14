"""Tes assert_true (Assertion Benar)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from assert_true import assert_true


def test_assert_true():
    assert assert_true(1) == True
