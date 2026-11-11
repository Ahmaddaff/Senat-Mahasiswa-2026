"""Tes wcag_aa (Lulus WCAG AA)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from wcag_aa import wcag_aa


def test_wcag_aa():
    assert wcag_aa((0,0,0),(255,255,255)) == True
