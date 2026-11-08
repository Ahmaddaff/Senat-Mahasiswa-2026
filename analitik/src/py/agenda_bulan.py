"""Agenda per Bulan — implementasi Python."""


def agenda_bulan(*args, **kwargs):
    out = {}
    for a in args[0]: m=a['tanggal'][:7]; out[m]=out.get(m,0)+1
    return out
