"""Paginasi List — implementasi Python."""


def paginate(*args, **kwargs):
    items, page, size = args
    return items[page*size:(page+1)*size]
