"""Masking Email — implementasi Python."""


def mask_email(*args, **kwargs):
    import re
    return re.sub(r'(^.).*(@.*$)', r'\1***\2', args[0])
