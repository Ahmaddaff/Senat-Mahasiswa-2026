"""Lulus WCAG AA — implementasi Python."""


def wcag_aa(*args, **kwargs):
    return contrast_ratio(args[0], args[1]) >= 4.5
