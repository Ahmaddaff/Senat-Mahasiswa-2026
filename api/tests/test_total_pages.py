"""Tes total_pages (Total Halaman)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from total_pages import total_pages


def test_total_pages():
    assert total_pages(5, 2) == 3
