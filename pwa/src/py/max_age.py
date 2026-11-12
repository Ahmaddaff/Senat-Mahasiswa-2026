"""Header Cache-Control — implementasi Python."""


def max_age(*args, **kwargs):
    return f'public, max-age={args[0]}'
