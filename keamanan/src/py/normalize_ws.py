"""Normalisasi Spasi — implementasi Python."""


def normalize_ws(*args, **kwargs):
    return ' '.join(str(args[0]).split())
