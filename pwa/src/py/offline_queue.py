"""Antrean Sinkronisasi — implementasi Python."""


def offline_queue(*args, **kwargs):
    q, item = args
    return (q + [item])[-20:]
