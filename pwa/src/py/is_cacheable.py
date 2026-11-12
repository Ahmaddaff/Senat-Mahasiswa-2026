"""Cek Bisa Di-cache — implementasi Python."""


def is_cacheable(*args, **kwargs):
    url = args[0]
    return url.endswith(('.js','.css','.png','.html','.woff2'))
