"""Distribusi Status — implementasi Python."""


def distribusi_status(*args, **kwargs):
    out = {}
    for d in args[0]: out[d['status']] = out.get(d['status'],0)+1
    return out
