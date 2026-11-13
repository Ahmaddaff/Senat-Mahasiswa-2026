from src.py.escape_html import escape_html
from src.py.strip_tags import strip_tags
from src.py.safe_length import safe_length
from src.py.is_alphanum import is_alphanum
from src.py.normalize_ws import normalize_ws
from src.py.has_script import has_script
from src.py.mask_email import mask_email
from src.py.slug_safe import slug_safe

if __name__ == "__main__":
    print("Demo Keamanan & Validasi Input")
    print('escape_html:', callable(escape_html))
    print('strip_tags:', callable(strip_tags))
    print('safe_length:', callable(safe_length))
