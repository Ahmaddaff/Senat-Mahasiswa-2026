from src.py.total_suara import total_suara
from src.py.suara_per_kategori import suara_per_kategori
from src.py.top_aspirasi import top_aspirasi
from src.py.persentase import persentase
from src.py.distribusi_status import distribusi_status
from src.py.rata_progres import rata_progres
from src.py.agenda_bulan import agenda_bulan
from src.py.ringkasan_eksekutif import ringkasan_eksekutif

if __name__ == "__main__":
    print("Demo Analitik & Statistik Portal")
    print('total_suara:', callable(total_suara))
    print('suara_per_kategori:', callable(suara_per_kategori))
    print('top_aspirasi:', callable(top_aspirasi))
