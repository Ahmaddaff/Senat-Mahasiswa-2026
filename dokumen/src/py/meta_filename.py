"""Nama Berkas Metadata — implementasi Python."""


def meta_filename(*args, **kwargs):
    d = args[0]
    import re
    return re.sub(r'[^a-z0-9]+','-', d['nomor'].lower()).strip('-') + '.txt'
