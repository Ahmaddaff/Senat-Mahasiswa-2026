"""Luminansi Relatif — implementasi Python."""


def luminance(*args, **kwargs):
    def ch(c):
        c = c/255
        return c/12.92 if c <= 0.03928 else ((c+0.055)/1.055)**2.4
    r,g,b = args
    return 0.2126*ch(r) + 0.7152*ch(g) + 0.0722*ch(b)
