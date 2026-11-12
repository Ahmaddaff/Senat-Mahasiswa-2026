"""Status Jaringan — implementasi Python."""


def network_status(*args, **kwargs):
    return 'online' if args[0] else 'offline'
