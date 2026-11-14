"""Buat Fixture Uji — implementasi Python."""


def fixture(*args, **kwargs):
    return [{'id': i, 'judul': f'Dok {i}'} for i in range(args[0])]
