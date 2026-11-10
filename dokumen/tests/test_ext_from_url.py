"""Tes ext_from_url (Ekstensi dari URL)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from ext_from_url import ext_from_url


def test_ext_from_url():
    assert ext_from_url('a.pdf?x=1') == 'pdf'
