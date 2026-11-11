"""Rasio Kontras WCAG — implementasi Python."""


def contrast_ratio(*args, **kwargs):
    l1, l2 = sorted([luminance(*args[0]), luminance(*args[1])], reverse=True)
    return round((l1+0.05)/(l2+0.05), 2)
