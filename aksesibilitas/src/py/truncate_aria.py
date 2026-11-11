"""Batasi Panjang Label — implementasi Python."""


def truncate_aria(*args, **kwargs):
    s, n = args
    return s if len(s) <= n else s[:n-1] + '…'
