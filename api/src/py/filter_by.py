"""Filter Berdasarkan Field — implementasi Python."""


def filter_by(*args, **kwargs):
    items, field, val = args
    return [x for x in items if x.get(field) == val]
