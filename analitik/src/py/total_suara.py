"""Total Suara Aspirasi — implementasi Python."""


def total_suara(*args, **kwargs):
    return sum(a['suara'] for a in args[0])
