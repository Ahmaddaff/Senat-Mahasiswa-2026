"""Tes escape_html (Escape HTML)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from escape_html import escape_html


def test_escape_html():
    assert escape_html('<b>') == '&lt;b&gt;'
