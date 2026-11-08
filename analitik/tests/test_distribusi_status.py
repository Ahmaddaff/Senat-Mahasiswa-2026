"""Tes distribusi_status (Distribusi Status)."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "src" / "py"))
from distribusi_status import distribusi_status


def test_distribusi_status():
    assert distribusi_status([{'status':'X'}])['X'] == 1
