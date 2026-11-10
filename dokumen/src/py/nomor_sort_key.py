"""Kunci Urut Nomor — implementasi Python."""


def nomor_sort_key(*args, **kwargs):
    d = args[0]
    return (d.get('tahun',0), d.get('nomor',''))
