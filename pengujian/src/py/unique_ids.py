"""Cek ID Unik — implementasi Python."""


def unique_ids(*args, **kwargs):
    ids = [x['id'] for x in args[0]]
    return len(ids) == len(set(ids))
