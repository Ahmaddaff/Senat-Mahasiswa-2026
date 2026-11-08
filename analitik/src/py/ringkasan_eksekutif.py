"""Ringkasan Eksekutif — implementasi Python."""


def ringkasan_eksekutif(*args, **kwargs):
    d, a = args
    return {'dokumen':len(d),'berlaku':sum(x['status']=='BERLAKU' for x in d),'aspirasi':len(a),'suara':sum(x['suara'] for x in a)}
