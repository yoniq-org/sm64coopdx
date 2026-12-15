"""Extract Mario's voice and terrain sounds using the port's own sample decoder."""
import math
import struct
import array
import json
import os
import subprocess
import sys
import wave
from pathlib import Path


def prepare(rom, extractor, cache, output):
    root = Path(__file__).resolve().parents[2]
    manifest = json.loads((root / 'assets.json').read_text())
    cache.mkdir(parents=True, exist_ok=True)
    output.mkdir(parents=True, exist_ok=True)
    args = [sys.executable, '-B', str(extractor), str(rom)]
    for name in ['ctl', 'tbl']:
        size, offsets = manifest['@sound ' + name + ' us']
        args.extend([str(offsets['us'][0]), str(size)])
    args.append('--only-samples')
    # Bank and instrument numbers from sound/sequences/00_sound_player.s.
    object_samples = {}
    for name, bank, index in [('break_box', '05', 7), ('cannon_up', '06', 10), ('cannon_turn', '06', 11),
                              ('cannon_tilt', '06', 12), ('cannon_shot', '07', 3),
                              ('bowser_walk', '06', 1), ('chain_chomp_bark', '07', 14), ('mips_hop', '06', 0)]:
        bank_data = json.loads((root / 'sound/sound_banks' / (bank + '.json')).read_text())
        instrument = bank_data['instruments'][bank_data['instrument_list'][index]]
        object_samples[f"sound/samples/{bank_data['sample_bank']}/{instrument['sound']}.aiff"] = name
    samples = {}
    for path, spec in manifest.items():
        key = Path(path).stem[3:]
        if 'us' not in spec[-1] or not path.endswith('.aiff'):
            continue
        if path in object_samples:
            key = object_samples[path]
        elif not (key.startswith('mario_') or key in ['step_grass', 'step_metal', 'step_stone', 'step_default', 'heavy_landing']):
            continue
        idx = spec[-1]['us'][1]
        samples[key] = cache / (key + '.aiff')
        args.append(str(samples[key]) + ':' + str(idx))
    subprocess.run(args, cwd=root, env={**os.environ, 'TMPDIR': str(cache)}, check=True)
    for key, path in samples.items():
        # aifc_decode produces uncompressed, big-endian PCM in an AIFF container.
        aiff = path.read_bytes()
        offset = 12
        while offset + 8 <= len(aiff):
            tag, size = struct.unpack_from('>4sI', aiff, offset)
            offset += 8
            if tag == b'COMM':
                channels, frames, bits, exponent, mantissa = struct.unpack_from('>HIHHQ', aiff, offset)
                rate = round(math.ldexp(mantissa, exponent - 16383 - 63))
            elif tag == b'SSND':
                pad, = struct.unpack_from('>I', aiff, offset)
                pcm = array.array('h', aiff[offset + 8 + pad:offset + size])
                pcm.byteswap()
            offset += size + (size & 1)
        with wave.open(str(output / (key + '.wav')), 'wb') as dst:
            dst.setparams((channels, bits // 8, rate, frames, 'NONE', 'not compressed'))
            dst.writeframes(pcm.tobytes())
