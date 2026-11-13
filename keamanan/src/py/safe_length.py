"""Batasi Panjang Input — implementasi Python."""


def safe_length(*args, **kwargs):
    s, n = args
    return str(s)[:n]
