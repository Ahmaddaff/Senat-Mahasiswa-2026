"""Urutkan Berdasarkan Field — implementasi Python."""


def sort_field(*args, **kwargs):
    items, field = args
    return sorted(items, key=lambda x: x.get(field, ''))
