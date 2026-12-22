#!/usr/bin/env python3
"""VO iklan dengan Gemini TTS (API native, 1 panggilan per naskah). Pakai: python3 buat_vo.py M1   (atau M2)
Kunci: network secret sesi untuk generativelanguage.googleapis.com dengan header x-goog-api-key (proxy mengganti nilai 'dummy').
  Catatan 19 Des: secret yang tersimpan disuntik sebagai Authorization: Bearer -> API native menolak (401), dan endpoint
  OpenAI-compatible tidak mengembalikan audio TTS. Jadi header secret harus x-goog-api-key.
Hasil: <V>.mp3 di folder ini. Naskah dibaca apa adanya; gaya hanya di kalimat pengantar sebelum titik dua.
Jawaban mentah disimpan dulu ke /tmp/vo-<V>.json supaya jatah tidak terbuang kalau ada langkah yang gagal."""
import base64, json, os, subprocess, sys, tempfile

DIR = os.path.dirname(os.path.abspath(__file__))
MODEL = "gemini-2.5-flash-preview-tts"
GAYA = ("Bacakan dalam bahasa Indonesia santai, hangat, dan meyakinkan, seperti teman yang merekomendasikan sesuatu, "
        "tempo agak cepat, natural, tidak seperti robot")
NASKAH = {
    "M1": ("Charon", "Coba perhatikan warung, laundry, atau kos dekat rumahmu. Banyak yang masih mencatat di buku tulis. "
           "Utang, stok, kas harian. Padahal semuanya sudah pegang HP. Satu paket ini isinya empat puluh lima aplikasi usaha. "
           "Simpel, jalan di HP, tanpa bayar bulanan. Pakai untuk usahamu sendiri, atau ambil hak jual ulang, lalu jual atas namamu. Cek di link."),
    "M2": ("Aoede", "Masih jualan ebook? Sering dibaca sekali, lalu lupa. Coba jual yang dipakai tiap hari: aplikasi. "
           "Kasir, stok, catatan utang, nota. Ada empat puluh lima, semuanya sudah jadi. Ganti nama dan logonya jadi merekmu. "
           "Posting demonya di sosmed, taruh link di bio. Sembilan puluh sembilan ribu, sekali bayar, sudah termasuk hak jual ulang. Cek di link."),
}

v = sys.argv[1]
suara, teks = NASKAH[v]
isi = {"contents": [{"parts": [{"text": f"{GAYA}: {teks}"}]}],
       "generationConfig": {"responseModalities": ["AUDIO"],
                            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": suara}}}}}
tmp = tempfile.gettempdir()
with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
    json.dump(isi, f)
r = subprocess.run(["curl", "-s", f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
                    "-H", "x-goog-api-key: dummy", "-H", "Content-Type: application/json", "--data-binary", "@" + f.name],
                   capture_output=True, text=True)
open(os.path.join(tmp, f"vo-{v}.json"), "w").write(r.stdout)
d = json.loads(r.stdout)
try:
    part = d["candidates"][0]["content"]["parts"][0]["inlineData"]
except (KeyError, IndexError):
    sys.exit(json.dumps(d)[:1500])
rate = next((int(x.split("=")[1]) for x in part["mimeType"].split(";") if "rate=" in x), 24000)
pcm = os.path.join(tmp, f"vo-{v}.pcm")
open(pcm, "wb").write(base64.b64decode(part["data"]))
out = os.path.join(DIR, f"{v}.mp3")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", pcm,
                "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",
                "-b:a", "192k", out], check=True)
dur = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]).decode().strip()
print(out, dur, "dtk")
