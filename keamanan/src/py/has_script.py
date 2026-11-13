"""Deteksi Tag Script — implementasi Python."""


def has_script(*args, **kwargs):
    return '<script' in str(args[0]).lower()
