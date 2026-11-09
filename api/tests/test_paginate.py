"""Tes paginate (Paginasi List)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from paginate import paginate


def test_paginate():
    assert paginate([1,2,3,4], 1, 2) == [3,4]
