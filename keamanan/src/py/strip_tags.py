"""Hapus Tag HTML — implementasi Python."""


def strip_tags(*args, **kwargs):
    import re
    return re.sub(r'<[^>]*>', '', args[0])
