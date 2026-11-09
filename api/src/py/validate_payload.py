"""Validasi Payload — implementasi Python."""


def validate_payload(*args, **kwargs):
    d = args[0]
    return all(k in d and d[k] for k in ('judul','kategori','ringkasan'))
