#!/usr/bin/env python3
"""Efek suara ElevenLabs (Sound Effects API) untuk video promo toko aplikasi.

Menulis remotion/public/audio/sfx/<nama>.mp3 dari daftar SFX di bawah.
Kunci API sama dengan make-voice-elevenlabs.py (ELEVENLABS_API_KEY).

  python3 remotion/make-sfx-elevenlabs.py            # semua yang belum ada
  python3 remotion/make-sfx-elevenlabs.py tap pop    # buat ulang sebagian
  python3 remotion/make-sfx-elevenlabs.py --normalize  # samakan puncak semua berkas
"""
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'public/audio/sfx')
sys.path.insert(0, HERE)
api_key = __import__('make-voice-elevenlabs').api_key

# nama: (prompt, durasi detik)
SFX = {
    'whoosh': ('Fast clean airy whoosh transition for a modern app commercial, no music', 1.0),
    'whoosh-big': ('Deep cinematic swoosh with a soft sub boom, premium tech commercial transition', 1.6),
    'riser': ('Short cinematic riser building into a punchy impact, modern tech commercial intro', 2.5),
    'tap': ('Soft crisp smartphone touchscreen tap, subtle clean UI click', 0.5),
    'pop': ('Bubbly soft UI pop, playful and clean, single sound', 0.5),
    'success': ('Bright pleasant payment success chime, two ascending notes, modern fintech app', 1.2),
    'printer': ('Thermal receipt printer quickly printing a short receipt, mechanical whirr then paper tear', 2.2),
    'kitchen-bell': ('Restaurant kitchen order bell, one clean ding', 1.0),
    'counter': ('Fast digital number counter ticking up, ending with a soft bright ding', 1.8),
    'sync': ('Soft digital shimmer sparkle, data syncing between devices, airy', 1.0),
    'logo': ('Premium logo reveal sting, warm synth shimmer with a soft deep impact', 3.0),
}


def normalize(path, peak=-1.0):
    """Samakan puncak tiap SFX ke `peak` dB supaya volume di video bisa diatur seragam."""
    log = subprocess.run(['ffmpeg', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.search(r'max_volume: (-?[0-9.]+) dB', log)
    gain = peak - float(m.group(1)) if m else 0
    if abs(gain) < 0.5:
        return
    tmp = path + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', path, '-af', f'volume={gain:.1f}dB', '-b:a', '128k', tmp], check=True)
    os.replace(tmp, path)


def make(name, prompt, dur):
    body = {'text': prompt, 'duration_seconds': dur, 'prompt_influence': 0.5}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', method='POST', data=json.dumps(body).encode(),
                                 headers={'xi-api-key': api_key(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            open(os.path.join(OUT, f'{name}.mp3'), 'wb').write(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f'{e.code} {name}: {e.read().decode()[:400]}')
    normalize(os.path.join(OUT, f'{name}.mp3'))
    print(f'{name}: {dur}s  {prompt}')


def main():
    os.makedirs(OUT, exist_ok=True)
    if sys.argv[1:] == ['--normalize']:
        for f in os.listdir(OUT):
            normalize(os.path.join(OUT, f))
        return
    only = sys.argv[1:]
    for name, (prompt, dur) in SFX.items():
        if only and name not in only:
            continue
        if not only and os.path.exists(os.path.join(OUT, f'{name}.mp3')):
            continue
        make(name, prompt, dur)


if __name__ == '__main__':
    main()
