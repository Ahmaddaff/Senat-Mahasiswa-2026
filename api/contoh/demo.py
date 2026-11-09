from src.py.validate_payload import validate_payload
from src.py.build_response import build_response
from src.py.error_response import error_response
from src.py.paginate import paginate
from src.py.total_pages import total_pages
from src.py.sort_field import sort_field
from src.py.sanitize_slug import sanitize_slug
from src.py.filter_by import filter_by

if __name__ == "__main__":
    print("Demo API & Endpoint Portal")
    print('validate_payload:', callable(validate_payload))
    print('build_response:', callable(build_response))
    print('error_response:', callable(error_response))
