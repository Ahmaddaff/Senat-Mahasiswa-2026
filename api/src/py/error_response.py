"""Respons Error — implementasi Python."""


def error_response(*args, **kwargs):
    pesan, kode = args
    return {'ok':False,'error':pesan,'status':kode}
