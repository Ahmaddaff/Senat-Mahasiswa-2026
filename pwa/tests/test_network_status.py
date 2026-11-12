"""Tes network_status (Status Jaringan)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from network_status import network_status


def test_network_status():
    assert network_status(True) == 'online'
