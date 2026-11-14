"""Kelompokkan Kasus Uji — implementasi Python."""


def group_by(*args, **kwargs):
    out = {}
    for c in args[0]: out.setdefault(c['suite'],[]).append(c)
    return out
