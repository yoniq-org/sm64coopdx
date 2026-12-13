"""Read a verified US cartridge in the checkout's rom/ directory."""

import argparse
import hashlib
import json
import re
import struct
from array import array
from pathlib import Path

root = Path(__file__).resolve().parents[2]
build = root / "web/build"
out = build / "local"


def verified_rom():
    # Match the enabled US entry in the desktop loader and the SHA-1 used by
    # extract_assets.py. The display-list offsets and C build use VERSION_US.
    source = (root / "src/pc/rom_checker.cpp").read_text()
    md5s = re.findall(r'^\s*\{\s*"us"\s*,\s*"([0-9a-f]{32})"', source, re.MULTILINE)
    sha1 = (root / "sm64.us.sha1").read_text().split()[0]
    if not md5s or not re.fullmatch(r"[0-9a-f]{40}", sha1):
        raise SystemExit("Cannot find the port's verified US cartridge hashes.")
    folder = root / "rom"
    if folder.is_symlink():
        raise SystemExit("Use a local rom/ directory inside sm64coopdx.")
    folder.mkdir(exist_ok=True)
    for path in sorted(folder.iterdir()):
        if path.is_symlink() or not path.is_file() or path.stat().st_size != 8388608:
            continue
        data = path.read_bytes()
        # Normalize byte-swapped and little-endian dumps in memory only.
        swap = {b"\x37\x80\x40\x12": "H", b"\x40\x12\x37\x80": "I"}.get(data[:4])
        if swap:
            words = array(swap, data)
            words.byteswap()
            data = words.tobytes()
        if hashlib.sha1(data).hexdigest() != sha1:
            continue
        if hashlib.md5(data, usedforsecurity=False).hexdigest() in md5s:
            print(
                f"Verified {path.relative_to(root)} against the port's US MD5 and SHA-1."
            )
            return data
    raise SystemExit(
        "No verified Super Mario 64 US Rev 0 ROM found. "
        f"Place your cartridge dump in sm64coopdx/rom/ (expected SHA-1 {sha1})."
    )


def animations():
    with (build / "anim.h").open("w") as f:
        entries = {}
        for file in sorted((root / "assets/anims").glob("anim_*.inc.c")):
            s = file.read_text()
            for name, offset, length in re.findall(
                r"ROM_ASSET_LOAD_ANIM\((\w+), (\w+), (\d+),", s
            ):
                data = struct.unpack_from(
                    ">" + str(int(length) // 2) + "H", rom, int(offset, 0)
                )
                print(f"static u16 {name}[]={{{','.join(map(str, data))}}};", file=f)
            for num, params, idx, values in re.findall(
                r"struct Animation anim_(\w+)\[\] = \{(.*?)ANIMINDEX_NUMPARTS\((\w+)\),\s*(\w+),",
                s,
                re.DOTALL,
            ):
                entries[int(num, 16)] = (
                    f"{{{params}20,{values},{idx},0,sizeof({values})/2,sizeof({idx})/2}}"
                )
        assert len(entries) == 209, len(entries)
        print(
            "static struct Animation animations[] = {",
            ",".join(entries[i] for i in range(209)),
            "};",
            file=f,
        )


def decompress(offset):
    magic, size, links, raw = struct.unpack_from(">4sIII", rom, offset)
    assert magic == b"MIO0"
    dest = bytearray()
    bit = 0
    while len(dest) < size:
        if rom[offset + 16 + bit // 8] & (128 >> (bit % 8)):
            dest.append(rom[offset + raw])
            raw += 1
        else:
            cmd = struct.unpack_from(">H", rom, offset + links)[0]
            links += 2
            for _ in range(3 + (cmd >> 12)):
                dest.append(dest[-1 - (cmd & 4095)])
        bit += 1
    return dest


def model():
    source = (root / "actors/mario/model.inc.c").read_text()
    data = decompress(0x114750)
    pointers = {
        name: int(offset, 0)
        for name, offset in re.findall(
            r"ROM_ASSET_LOAD_VTX\((\w+), \w+, \w+, (\w+),", source
        )
    }
    lists = dict(
        re.findall(r"const Gfx mario_(\w+)\[\] = \{(.*?)\};", source, re.DOTALL)
    )
    # Parts are indexed in the traversal order of mario_geo_body.
    parts = []

    def part(bone, material, name):
        vertices = []
        for op, args in re.findall(
            r"gsSP(Vertex|2Triangles|1Triangle)\(([^)]+)\)", lists[name]
        ):
            if op == "Vertex":
                base = pointers[args.split(",")[0]]
            else:
                for i, n in enumerate(args.split(",")):
                    if i % 4 == 3:
                        continue
                    vertices.extend(
                        struct.unpack_from(">hhh2xhhbbb", data, base + 16 * int(n, 0))
                    )
        assert vertices, name
        parts.append([bone, material, vertices])

    part(1, "blue", "butt_dl")
    part(2, "button", "yellow_button_dl")
    part(2, "blue", "pants_overalls_shared_dl")
    part(2, "red", "tshirt_shared_dl")
    for material, name in [
        ("logo", "m_logo"),
        ("eye", "eyes_cap_on"),
        ("side", "hair_sideburn_cap_on"),
        ("mustache", "mustache_cap_on"),
        ("skin", "face_part_cap_on"),
        ("red", "face_cap"),
        ("hair", "face_back_hair_cap_on"),
    ]:
        part(3, material, name + "_dl")
    for side, n in [("left", 5), ("right", 9)]:

        def limb(i, col, name, side=side):
            k = side + "_" + name
            part(i, col, k + ("_shared_dl" if k + "_shared_dl" in lists else "_dl"))

        limb(n, "red", "arm")
        limb(n + 1, "red", "forearm")
        limb(n + 2, "white", "hand_closed")
        limb(n + 2, "open", "hand_open")
        limb(n + 8, "blue", "thigh")
        limb(n + 9, "blue", "leg")
        limb(n + 10, "brown", "foot")
    skins = {}
    for k, offset in {
        "button": 0x1090,
        "logo": 0x1890,
        "side": 0x2090,
        "mustache": 0x2890,
        "eye": 0x3090,
        "half": 0x3890,
        "shut": 0x4090,
    }.items():
        skin = skins[k] = []
        for v in struct.unpack_from(">1024H", data, offset):
            skin.extend(
                [((v >> s) & 31) * 255 // 31 for s in (11, 6, 1)] + [255 * (v & 1)]
            )
    (out / "player.json").write_text(json.dumps([parts, skins], separators=(",", ":")))


def sound():
    import sys

    sys.path.insert(0, str(root / "tools"))
    sys.dont_write_bytecode = True
    import disassemble_sound as snd

    assets = json.loads((root / "assets.json").read_text())

    def segment(name):
        size, info = assets["@sound " + name + " us"]
        pos = info["us"][0]
        return rom[pos : pos + size]

    ctl, tbl = segment("ctl"), segment("tbl")
    names, banks, byname = snd.parse_tbl(tbl, snd.parse_seqfile(tbl, snd.TYPE_TBL))
    for i, (pos, length) in enumerate(snd.parse_seqfile(ctl, snd.TYPE_CTL)):
        snd.parse_ctl(
            snd.parse_ctl_header(ctl[pos : pos + 16]),
            ctl[pos + 16 : pos + length],
            byname[names[i]],
            i,
            False,
        )
    samples = [b.entries[n] for b in banks for n in sorted(b.entries)]
    sounds = {}
    for idx in [6, 7, 8, 84, 85, 86, 88, 91, 95, 108, 119, 126, 127]:
        sample = samples[idx]
        pcm = [0, 0]
        # Decode the two 8-sample vectors per Nintendo ADPCM frame.
        for start in range(0, len(sample.data), 9):
            flag = sample.data[start]
            book = sample.book[2][16 * (flag & 15) :]
            for half in range(2):
                vector = []
                for v in sample.data[start + 1 + half * 4 : start + 5 + half * 4]:
                    vector.extend(
                        [((n ^ 8) - 8) << (flag >> 4) for n in (v >> 4, v & 15)]
                    )
                a, b = pcm[-2:]
                for i, value in enumerate(vector):
                    predictor = (
                        book[i] * a
                        + book[8 + i] * b
                        + sum(book[7 + i - j] * vector[j] for j in range(i))
                    )
                    pcm.append(max(-32768, min(32767, value + (predictor >> 11))))
        sounds[idx] = [round(32000 * sample.tunings[0]), pcm[2:]]
    (out / "sounds.json").write_text(json.dumps(sounds, separators=(",", ":")))


def hud():
    src = decompress(0x108A40)
    hud = []
    for offset in [i * 512 for i in range(10)] + [0x4200, 0x4400, 0x4600, 0x4800]:
        pixels = []
        for v in struct.unpack_from(">256H", src, offset):
            pixels.extend(
                [((v >> s) & 31) * 255 // 31 for s in (11, 6, 1)] + [255 * (v & 1)]
            )
        hud.append(pixels)
    segment = decompress(2102288)
    for frame in range(4):
        pixels = []
        for i in range(22400 + frame * 2048, 22400 + (frame + 1) * 2048, 2):
            value = segment[i]
            pixels.extend(
                [value, round(value * 0.88), round(value * 0.08), segment[i + 1]]
            )
        hud.append(pixels)
    (out / "hud.json").write_text(json.dumps(hud, separators=(",", ":")))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Only check the ROM")
    args = parser.parse_args()
    rom = verified_rom()
    if args.check:
        raise SystemExit(0)
    out.mkdir(parents=True, exist_ok=True)
    animations()
    model()
    sound()
    hud()
