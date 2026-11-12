from src.py.cache_name import cache_name
from src.py.is_cacheable import is_cacheable
from src.py.network_status import network_status
from src.py.fallback_asset import fallback_asset
from src.py.max_age import max_age
from src.py.parse_manifest import parse_manifest
from src.py.icon_sizes import icon_sizes
from src.py.offline_queue import offline_queue

if __name__ == "__main__":
    print("Demo PWA & Offline")
    print('cache_name:', callable(cache_name))
    print('is_cacheable:', callable(is_cacheable))
    print('network_status:', callable(network_status))
