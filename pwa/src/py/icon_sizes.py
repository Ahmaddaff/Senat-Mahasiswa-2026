"""Daftar Ukuran Ikon — implementasi Python."""


def icon_sizes(*args, **kwargs):
    return [f'{s}x{s}' for s in args[0]]
