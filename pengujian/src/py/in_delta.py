"""Bandingkan dengan Toleransi — implementasi Python."""


def in_delta(*args, **kwargs):
    a, b, eps = args
    return abs(a-b) <= eps
