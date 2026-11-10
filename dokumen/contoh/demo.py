from src.py.parse_nomor import parse_nomor
from src.py.nomor_sort_key import nomor_sort_key
from src.py.size_label import size_label
from src.py.ext_from_url import ext_from_url
from src.py.meta_filename import meta_filename
from src.py.doc_index import doc_index
from src.py.tag_counts import tag_counts
from src.py.is_berlaku import is_berlaku

if __name__ == "__main__":
    print("Demo Manajemen Dokumen")
    print('parse_nomor:', callable(parse_nomor))
    print('nomor_sort_key:', callable(nomor_sort_key))
    print('size_label:', callable(size_label))
