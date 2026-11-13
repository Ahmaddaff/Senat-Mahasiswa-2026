"""Escape HTML — implementasi Python."""


def escape_html(*args, **kwargs):
    return str(args[0]).replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')
