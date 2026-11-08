"""Aspirasi Teratas — implementasi Python."""


def top_aspirasi(*args, **kwargs):
    return sorted(args[0], key=lambda a: -a['suara'])[:args[1] if len(args)>1 else 3]
