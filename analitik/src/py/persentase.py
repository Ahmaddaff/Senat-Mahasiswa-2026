"""Persentase dari Total — implementasi Python."""


def persentase(*args, **kwargs):
    v, total = args
    return round(v/total*100, 1) if total else 0
