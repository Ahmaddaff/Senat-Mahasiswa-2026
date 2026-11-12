"""Validasi Manifest — implementasi Python."""


def parse_manifest(*args, **kwargs):
    m = args[0]
    return all(k in m for k in ('name','start_url','display'))
