"""Waktu still untuk cek adegan: python3 ../titik.py M1  -> daftar detik dipisah koma."""
import json, os, sys
U = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(U))
from hf_umum import Kata
V = sys.argv[1]; t = Kata(json.load(open(os.path.join(U, V, "assets/words.json")))).t
X = {"M1": lambda: [t('dekat')+0.6, t('tulis')+0.2, t('harian')+0.8, t('HP')+0.6, t('usaha')+0.2, t('jalan')-0.15, t('HP', t('jalan'))+0.3, t('bulanan')+0.2,
                    t('usahamu'), t('ulang')+0.4, t('namamu')+0.3, t('link')+1.6],
     "M2": lambda: [t('ebook')+0.4, t('sekali')+0.3, t('lupa')+0.6, t('hari')+0.4, t('aplikasi')+0.4, t('kasir')+0.3, t('stok')+0.3, t('utang')+0.3, t('nota')+0.4,
                    t('jadi')+0.4, t('nama')+0.5, t('merekmu')+0.3, t('demonya')+0.2, t('bio')+0.4, t('ribu')+0.4, t('link')+1.8]}[V]()
print(",".join(f"{x:.2f}" for x in X))
