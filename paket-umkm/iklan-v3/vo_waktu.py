#!/usr/bin/env python3
"""Waktu kata VO untuk gen.py:  python3 vo_waktu.py M1
- Ada ../iklan/vo/M1.mp3 -> assets/vo.wav + Whisper (faster-whisper small, cache lokal) -> words.json berisi kata NASKAH
  dengan waktu dari Whisper, lalu cetak kata yang beda (cek salah ucap).
- Belum ada -> DRAF: waktu perkiraan (suku kata, jeda di tanda baca) + vo.wav hening, supaya tata letak bisa dicek dulu."""
import difflib, json, os, re, subprocess, sys
U = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(U, "../iklan/vo"))
V = sys.argv[1]
P = os.path.join(U, V, "assets")
os.makedirs(P, exist_ok=True)
NASKAH = {
    "M1": "Coba perhatikan warung, laundry, atau kos dekat rumahmu. Banyak yang masih mencatat di buku tulis. Utang, stok, kas harian. "
          "Padahal semuanya sudah pegang HP. Satu paket ini isinya empat puluh lima aplikasi usaha. Simpel, jalan di HP, tanpa bayar bulanan. "
          "Pakai untuk usahamu sendiri, atau ambil hak jual ulang, lalu jual atas namamu. Cek di link.",
    "M2": "Masih jualan ebook? Sering dibaca sekali, lalu lupa. Coba jual yang dipakai tiap hari: aplikasi. Kasir, stok, catatan utang, nota. "
          "Ada empat puluh lima, semuanya sudah jadi. Ganti nama dan logonya jadi merekmu. Posting demonya di sosmed, taruh link di bio. "
          "Sembilan puluh sembilan ribu, sekali bayar, sudah termasuk hak jual ulang. Cek di link.",
}
kata = NASKAH[V].split()
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
mp3 = os.path.join(U, "../iklan/vo", V + ".mp3")
wav = os.path.join(P, "vo.wav")

if not os.path.exists(mp3):
    # DRAF: ±2,75 kata/dtk ala VO Gemini "agak cepat"; bobot = jumlah vokal
    t, out = 0.15, []
    for w in kata:
        d = 0.09 + 0.085 * len(re.findall(r"[aiueo]", w.lower()))
        out.append({"text": w, "start": round(t, 2), "end": round(t + d, 2)})
        t += d + (0.38 if w[-1] in ".?" else 0.2 if w[-1] in ",:" else 0.03)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", f"{t + 0.2:.2f}", wav], check=True)
    json.dump(out, open(os.path.join(P, "words.json"), "w"), indent=0)
    print(f"DRAF {V}: belum ada {mp3}; waktu perkiraan {t:.1f} dtk")
    sys.exit()

subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-ar", "48000", "-ac", "1", wav], check=True)
from faster_whisper import WhisperModel
import numpy as np  # audio didekode ffmpeg (PyAV bawaan faster-whisper tidak cocok versinya)
pcm = np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", wav, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"]), np.int16).astype(np.float32) / 32768
seg, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(pcm, language="id", word_timestamps=True, initial_prompt=NASKAH[V])
ww = [w for s in seg for w in s.words]
# angka yang ditulis Whisper sebagai digit -> kata naskah
ganti = {"45": "empat puluh lima", "149000": "seratus empat puluh sembilan ribu", "149": "seratus empat puluh sembilan", "99000": "sembilan puluh sembilan ribu", "99": "sembilan puluh sembilan"}
wt = []
for w in ww:
    n = norm(w.word)
    for p in ganti.get(n, n).split():
        wt.append((p, w.start, w.end))
a, b = [norm(x) for x in kata], [x[0] for x in wt]
out = [None] * len(kata)
beda = []
for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if op == "equal":
        for k in range(i2 - i1):
            out[i1 + k] = (wt[j1 + k][1], wt[j1 + k][2])
    else:
        beda.append(f"naskah: {' '.join(kata[i1:i2]) or '-'}  |  terdengar: {' '.join(b[j1:j2]) or '-'}")
        if i2 > i1 and j2 > j1:  # bagi rata rentang waktu Whisper ke kata naskah
            s0, s1 = wt[j1][1], wt[j2 - 1][2]
            for k in range(i2 - i1):
                out[i1 + k] = (s0 + (s1 - s0) * k / (i2 - i1), s0 + (s1 - s0) * (k + 1) / (i2 - i1))
for k in range(len(out)):  # kata tanpa pasangan: sisipkan di antara tetangga
    if out[k] is None:
        s = out[k - 1][1] if k else 0.0
        e = next((x[0] for x in out[k + 1:] if x), s + 0.3)
        out[k] = (s, max(s + 0.05, e))
json.dump([{"text": w, "start": round(s, 2), "end": round(e, 2)} for w, (s, e) in zip(kata, out)], open(os.path.join(P, "words.json"), "w"), indent=0)
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]))
print(f"{V}: {dur:.1f} dtk, {len(kata)} kata")
print("Beda naskah vs Whisper (cek salah ucap):" if beda else "Semua kata cocok dengan naskah.")
for x in beda: print("  ", x)
