"""Aset Fallback — implementasi Python."""


def fallback_asset(*args, **kwargs):
    u = args[0]
    return '/offline.html' if not is_cacheable(u) else u
