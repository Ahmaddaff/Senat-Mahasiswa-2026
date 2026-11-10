"""Ekstensi dari URL — implementasi Python."""


def ext_from_url(*args, **kwargs):
    u = args[0].split('?')[0]
    return u.rsplit('.', 1)[-1].lower() if '.' in u.rsplit('/',1)[-1] else ''
