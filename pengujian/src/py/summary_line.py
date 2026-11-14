"""Baris Ringkasan — implementasi Python."""


def summary_line(*args, **kwargs):
    p, t = args
    return f'{p}/{t} lulus ({round(p/t*100) if t else 0}%)'
