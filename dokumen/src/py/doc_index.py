"""Indeks Judul — implementasi Python."""


def doc_index(*args, **kwargs):
    return {d['id']: d['judul'] for d in args[0]}
