"""Cek Status Berlaku — implementasi Python."""


def is_berlaku(*args, **kwargs):
    return args[0].get('status') == 'BERLAKU'
