"""Slug Aman — implementasi Python."""


def slug_safe(*args, **kwargs):
    import re
    return re.sub(r'[^a-z0-9-]', '', re.sub(r'\s+', '-', args[0].lower()))
