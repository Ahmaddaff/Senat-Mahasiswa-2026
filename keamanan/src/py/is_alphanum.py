"""Cek Alfanumerik — implementasi Python."""


def is_alphanum(*args, **kwargs):
    return args[0].replace(' ','').isalnum()
