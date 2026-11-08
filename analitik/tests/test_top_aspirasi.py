"""Tes top_aspirasi (Aspirasi Teratas)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from top_aspirasi import top_aspirasi


def test_top_aspirasi():
    assert top_aspirasi([{'suara':1},{'suara':9}], 1)[0]['suara'] == 9
