"""Ambil Terjemahan — implementasi Python."""


def t(*args, **kwargs):
    d, key = args
    return d.get(key, key)
