from src.py.assert_eq import assert_eq
from src.py.assert_true import assert_true
from src.py.in_delta import in_delta
from src.py.pass_rate import pass_rate
from src.py.fixture import fixture
from src.py.group_by import group_by
from src.py.summary_line import summary_line
from src.py.unique_ids import unique_ids

if __name__ == "__main__":
    print("Demo Pengujian & Kualitas")
    print('assert_eq:', callable(assert_eq))
    print('assert_true:', callable(assert_true))
    print('in_delta:', callable(in_delta))
