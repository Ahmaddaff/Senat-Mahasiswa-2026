"""Rata-rata Progres — implementasi Python."""


def rata_progres(*args, **kwargs):
    v = args[0]
    return round(sum(d['progres'] for d in v)/len(v), 1) if v else 0
