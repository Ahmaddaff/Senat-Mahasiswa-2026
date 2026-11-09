"""Buat Slug URL — implementasi Python."""


def sanitize_slug(*args, **kwargs):
    import re
    return re.sub(r'\s+', '-', re.sub(r'[^a-z0-9\s]', '', args[0].lower())).strip('-')
