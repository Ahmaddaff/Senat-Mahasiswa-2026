"""Suara per Kategori — implementasi Python."""


def suara_per_kategori(*args, **kwargs):
    out = {}
    for a in args[0]: out[a['kategori']] = out.get(a['kategori'],0)+a['suara']
    return out
