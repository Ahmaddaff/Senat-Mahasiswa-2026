"""Tes assert_eq (Assertion Sama)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from assert_eq import assert_eq


def test_assert_eq():
    assert assert_eq(2, 2) == True
