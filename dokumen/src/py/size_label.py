"""Label Ukuran Berkas — implementasi Python."""


def size_label(*args, **kwargs):
    kb = args[0]
    return f'{kb/1024:.1f} MB' if kb >= 1024 else f'{kb} KB'
