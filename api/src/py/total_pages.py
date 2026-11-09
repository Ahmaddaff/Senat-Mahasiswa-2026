"""Total Halaman — implementasi Python."""


def total_pages(*args, **kwargs):
    n, size = args
    return (n + size - 1)//size if n else 1
