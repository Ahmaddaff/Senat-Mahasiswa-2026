"""Frekuensi Tag — implementasi Python."""


def tag_counts(*args, **kwargs):
    out = {}
    for d in args[0]:
        for t in d.get('tags',[]): out[t]=out.get(t,0)+1
    return out
