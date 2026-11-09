"""Tes validate_payload (Validasi Payload)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from validate_payload import validate_payload


def test_validate_payload():
    assert validate_payload({'judul':'A','kategori':'B','ringkasan':'C'}) == True
