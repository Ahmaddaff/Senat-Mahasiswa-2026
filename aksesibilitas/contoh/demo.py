from src.py.luminance import luminance
from src.py.contrast_ratio import contrast_ratio
from src.py.wcag_aa import wcag_aa
from src.py.aria_label import aria_label
from src.py.truncate_aria import truncate_aria
from src.py.t import t
from src.py.plural_id import plural_id
from src.py.shortcut_hint import shortcut_hint

if __name__ == "__main__":
    print("Demo Aksesibilitas & I18N")
    print('luminance:', callable(luminance))
    print('contrast_ratio:', callable(contrast_ratio))
    print('wcag_aa:', callable(wcag_aa))
