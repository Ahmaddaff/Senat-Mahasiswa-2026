"""Tes max_age (Header Cache-Control)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from max_age import max_age


def test_max_age():
    assert max_age(3600) == 'public, max-age=3600'
