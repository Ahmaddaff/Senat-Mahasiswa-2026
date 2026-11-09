"""Bangun Respons JSON — implementasi Python."""


def build_response(*args, **kwargs):
    data, ok = args[0], args[1] if len(args)>1 else True
    return {'ok':ok,'data':data}
