"""Parsing Nomor Dokumen — implementasi Python."""


def parse_nomor(*args, **kwargs):
    import re
    m = re.match(r'([A-Z\-]+)\s*(\d+)/(\d{4})', args[0])
    return {'jenis':m.group(1),'urut':int(m.group(2)),'tahun':int(m.group(3))} if m else {}
