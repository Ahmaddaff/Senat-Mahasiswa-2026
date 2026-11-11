"""Kata Jamak Indonesia — implementasi Python."""


def plural_id(*args, **kwargs):
    n, word = args
    return word if n == 1 else word + 's'
