#!/usr/bin/env python3
"""Narasi ElevenLabs + waktu per kata untuk iklan "Uang laci kurang lagi?".

Membaca remotion/narasi-iklan-uanglaci.json (satu kalimat per adegan), lalu
menulis ke remotion/public/audio/vo/IklanUangLaci/:
  <n>.mp3      suara adegan ke-n
  meta.json    {"voice": ..., "scenes": [{"dur": detik, "words": [[kata, mulai, selesai], ...]}]}
meta.json dibaca IklanUangLaci.tsx untuk panjang adegan & caption per kata.

Kunci API diambil dari ELEVENLABS_API_KEY (environment), atau dari
loka-landing-web/.env / .env.local bila ada.

  python3 remotion/make-voice-elevenlabs.py --voices          # daftar suara (premade + library berbahasa Indonesia)
  VOICE_ID=<id> python3 remotion/make-voice-elevenlabs.py     # buat narasi
  CONCEPT=satukasir VOICE_ID=<id> python3 remotion/make-voice-elevenlabs.py  # iklan "Satu kasir, semua usaha"
  CONCEPT=storepromo VOICE_ID=<id> python3 remotion/make-voice-elevenlabs.py # video promo Play Store
  CONCEPT=storepromo_en LANGUAGE_CODE=en VOICE_ID=cjVigY5qzO86Huf0OWal python3 remotion/make-voice-elevenlabs.py  # versi English
Opsional: MODEL_ID (bawaan eleven_v4), TEMPO (mis. 1.12: dipercepat lewat ffmpeg
atempo tanpa mengubah nada; waktu kata ikut diskalakan).
"""
import base64
import subprocess
import json
import os
import sys
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
# CONCEPT=uanglaci (bawaan) atau satukasir: memilih berkas narasi & folder keluaran.
CONCEPTS = {
    'uanglaci': ('narasi-iklan-uanglaci.json', 'IklanUangLaci'),
    'satukasir': ('narasi-iklan-satukasir.json', 'IklanSatuKasir'),
    'tanyaloka': ('narasi-tanya-loka-ai.json', 'TanyaLokaAI'),
    'storepromo': ('narasi-store-promo.json', 'StorePromo'),
    'storepromo_en': ('narasi-store-promo-en.json', 'StorePromoEN'),
    # Tujuh Reels pembaruan 1.71 (23-29 Des 2026).
    **{f'171_{k}': (f'narasi-171/{k}.json', f'Update171/{k}') for k in ('booking', 'laci', 'struk', 'stok', 'laporan', 'kasbon', 'rekap', 'tanya')},
}
NARASI, VO_NAME = CONCEPTS[os.environ.get('CONCEPT', 'uanglaci')]
OUT = os.path.join(HERE, 'public/audio/vo', VO_NAME)
API = 'https://api.elevenlabs.io'


def api_key():
    key = os.environ.get('ELEVENLABS_API_KEY')
    if key:
        return key
    for name in ('.env.local', '.env'):
        path = os.path.join(HERE, '..', name)
        if os.path.exists(path):
            for line in open(path):
                if line.strip().startswith('ELEVENLABS_API_KEY='):
                    return line.split('=', 1)[1].strip().strip('"\'')
    sys.exit('ELEVENLABS_API_KEY belum diatur (environment atau loka-landing-web/.env).')


def call(path, body=None):
    req = urllib.request.Request(API + path, method='POST' if body else 'GET',
                                 data=json.dumps(body).encode() if body else None,
                                 headers={'xi-api-key': api_key(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f'{e.code} {path}: {e.read().decode()[:500]}')


def list_voices():
    print('# Premade')
    for v in call('/v1/voices')['voices']:
        if v.get('category') == 'premade':
            print(f"{v['voice_id']}  {v['name']}  {v.get('labels', {})}")
    print('\n# Voice Library, bahasa Indonesia (perlu paket berbayar)')
    for v in call('/v1/shared-voices?language=id&page_size=30').get('voices', []):
        print(f"{v['voice_id']}  {v['name']}  {v.get('gender')}  {v.get('age')}  {v.get('accent')}  {v.get('use_case')}")


def words_from(alignment):
    """Gabung waktu per karakter menjadi [kata, mulai, selesai]."""
    words, cur, start, end = [], '', None, None
    for ch, s, e in zip(alignment['characters'], alignment['character_start_times_seconds'], alignment['character_end_times_seconds']):
        if ch.isspace():
            if cur:
                words.append([cur, round(start, 3), round(end, 3)])
            cur, start = '', None
            continue
        if start is None:
            start = s
        cur += ch
        end = e
    if cur:
        words.append([cur, round(start, 3), round(end, 3)])
    return words


def main():
    if '--voices' in sys.argv:
        return list_voices()
    voice = os.environ.get('VOICE_ID') or sys.exit('Atur VOICE_ID (lihat --voices).')
    model = os.environ.get('MODEL_ID', 'eleven_v4')
    lines = json.load(open(os.path.join(HERE, NARASI)))
    os.makedirs(OUT, exist_ok=True)
    scenes = []
    for i, text in enumerate(lines):
        body = {
            'text': text,
            'model_id': model,
            'voice_settings': {'stability': 0.45, 'similarity_boost': 0.8},
            'previous_text': ' '.join(lines[:i]) or None,
            'next_text': ' '.join(lines[i + 1:]) or None,
        }
        if model != 'eleven_multilingual_v2':
            body['language_code'] = os.environ.get('LANGUAGE_CODE', 'id')
        res = call(f'/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128', body)
        mp3 = os.path.join(OUT, f'{i}.mp3')
        open(mp3, 'wb').write(base64.b64decode(res['audio_base64']))
        words = words_from(res['alignment'])
        tempo = float(os.environ.get('TEMPO', '1'))
        if tempo != 1:
            tmp = mp3 + '.tmp.mp3'
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mp3, '-filter:a', f'atempo={tempo}', '-b:a', '128k', tmp], check=True)
            os.replace(tmp, mp3)
            words = [[w, round(s / tempo, 3), round(e / tempo, 3)] for w, s, e in words]
        dur = words[-1][2] if words else 0
        scenes.append({'dur': dur, 'words': words})
        print(f'{i}: {dur:.2f}s  {text}')
    json.dump({'voice': voice, 'model': model, 'scenes': scenes}, open(os.path.join(OUT, 'meta.json'), 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
