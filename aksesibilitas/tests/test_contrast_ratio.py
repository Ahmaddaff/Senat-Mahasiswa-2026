"""Tes contrast_ratio (Rasio Kontras WCAG)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from contrast_ratio import contrast_ratio


def test_contrast_ratio():
    assert contrast_ratio((0,0,0),(255,255,255)) == 21.0
