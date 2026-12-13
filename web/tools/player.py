"""Convert only the player data needed by the web build from a user-supplied US ROM."""
import json
import re
import shutil
from struct import pack, pack_into, unpack_from, iter_unpack
import subprocess
import sys
from PIL import Image

from rom import ROOT, find_rom

TMP = ROOT / "web/build"
OUT = TMP / "public"


def mio0(offset):
    assert rom[offset:offset+4] == b"MIO0"
    length, pairs, raw = unpack_from(">III", rom, offset+4)
    buf = bytearray()
    bit = 0
    while len(buf) < length:
        if rom[offset+16+bit//8] & (128 >> (bit%8)):
            buf.append(rom[offset+raw])
            raw += 1
        else:
            code, = unpack_from(">H", rom, offset+pairs)
            pairs += 2
            for _ in range((code >> 12)+3):
                buf.append(buf[-1-(code & 4095)])
        bit += 1
    return buf


def animations():
    # Repack the ROM's DMA table for the extended 32-bit Animation struct.
    start = 0x4ec000
    count, = unpack_from(">I", rom, start)
    out = bytearray(8+count*8)
    pack_into("<I", out, 0, count)
    for i in range(count):
        ptr, length = unpack_from(">II", rom, start+8+i*8)
        p = start + ptr
        header = unpack_from(">6hIII", rom, p)
        value, index, size = header[-3:]
        assert size == length and header[5] == 20
        indices = list(iter_unpack(">HH", rom[p+index:p+index+252]))
        n = max(off+run for run, off in indices)
        assert value+2*n <= size
        base = len(out)
        out.extend(pack("<6hIIIII", *header[:6], 32+252, 32, size+8, n, 126))
        out.extend(b"".join(pack("<HH", *pair) for pair in indices))
        out.extend(pack(f"<{n}H", *unpack_from(f">{n}H", rom, p+value)))
        out.extend(bytes((-len(out))%4))
        pack_into("<II", out, 8+i*8, base, len(out)-base)
    assert len(out) <= 1024**2
    (OUT/"motion.bin").write_bytes(out)


def model():
    src = (ROOT/"actors/mario/model.inc.c").read_text()
    segment = mio0(0x114750)
    vertices = {}
    for key, pos, size in re.findall(r"ROM_ASSET_LOAD_VTX\((\w+), 0x00114750, \d+, (0x\w+), (\d+)\)", src):
        p = int(pos,16)
        vertices[key] = list(iter_unpack(">hhhHhhbbbB", segment[p:p+int(size)]))
    display = dict(re.findall(r"const Gfx mario_(\w+)\[\] = \{(.*?)\};", src, re.S))
    # Index in the high-poly GEO_ANIMATED_PART hierarchy and material.
    parts = [
        (1,0,"butt"), (2,0,"pants_overalls_shared"), (2,1,"tshirt_shared"),
        (2,6,"yellow_button"), (3,4,"face_part_cap_on"), (3,1,"face_cap"),
        (3,5,"face_back_hair_cap_on"), (3,7,"m_logo"), (3,8,"hair_sideburn_cap_on"),
        (3,9,"mustache_cap_on"), (3,10,"eyes_cap_on"),
        (5,1,"left_arm_shared"), (6,1,"left_forearm_shared"), (7,2,"left_hand_closed_shared"),
        (9,1,"right_arm_shared"), (10,1,"right_forearm_shared"), (11,2,"right_hand_closed"),
        (13,0,"left_thigh"), (14,0,"left_leg_shared"), (15,3,"left_foot_shared"),
        (17,0,"right_thigh_shared"), (18,0,"right_leg_shared"), (19,3,"right_foot"),
        (20,2,"left_hand_open_shared"), (21,2,"right_hand_open")]
    out = bytearray()
    for bone, mat, name in parts:
        batch = bytearray()
        for cmd,args in re.findall(r"gsSP(Vertex|[12]Triangles?)\(([^)]+)\)", display[name+"_dl"]):
            fields = [s.strip() for s in args.split(",")]
            if cmd == "Vertex":
                pool = vertices[fields[0]]
                assert int(fields[2]) == 0
            else:
                for i, index in enumerate(fields):
                    if i%4 == 3:
                        continue
                    x,y,z,_,s,t,nx,ny,nz,_ = pool[int(index)]
                    batch.extend(pack("<5h3bx",x,y,z,s,t,nx,ny,nz))
        assert batch and len(batch)%42 == 0
        out.extend(pack("<BBH",bone,mat,len(batch)//14))
        out.extend(batch)
    (OUT/"player.bin").write_bytes(out)
    assets = json.loads((ROOT/"assets.json").read_text())
    sheet = Image.new("RGBA",(32*7,32))
    for i, name in enumerate(["overalls_button","logo","sideburn","mustache","eyes_center","eyes_half_closed","eyes_closed"]):
        offset = assets["actors/mario/mario_"+name+".rgba16.png"][-1]["us"][1]
        for j,(v,) in enumerate(iter_unpack(">H",segment[offset:offset+2048])):
            # SM64 uses the alpha bit as a decal mask over the lit material.
            base = (23,89,255) if i==0 else (255,23,34) if i==1 else (255,188,120)
            rgb = tuple(((v>>shift)&31)*255//31 for shift in (11,6,1)) if v&1 else base
            sheet.putpixel((i*32+j%32,j//32), rgb + (255,))
    sheet.save(OUT/"face.png")
    wing = Image.new("RGBA",(64,64))
    for i,name in enumerate(["wing","wing_tip"]):
        p = assets["actors/mario/mario_"+name+".rgba16.png"][-1]["us"][1]
        for j,(v,) in enumerate(iter_unpack(">H",segment[p:p+4096])):
            wing.putpixel((i*32+j%32,j//32),tuple(((v>>s)&31)*255//31 for s in (11,6,1))+((v&1)*255,))
    wing.save(OUT/"wing.png")


def sounds():
    # Keep the native helper binary and every intermediate file inside build/.
    shutil.copyfile(ROOT/"tools/disassemble_sound.py",TMP/"sound.py")
    subprocess.run(["cc","-O2",ROOT/"tools/aifc_decode.c","-lm","-o",TMP/"aifc_decode"],check=True)
    ids = [0,1,2,4,5,6,7,8,84,85,86,87,88,89,90,91,92,93,94,95,97,98,99,100,108,109,110,119,120,122]
    subprocess.run([sys.executable,TMP/"sound.py",ROM,"5748512","97856","5846368","2216704","--only-samples",
                    *[f"{TMP}/{i}.aiff:{i}" for i in ids]],check=True)
    out = bytearray()
    for i in ids:
        clip = subprocess.check_output(["ffmpeg","-loglevel","error","-i",TMP/f"{i}.aiff",
                                        "-ac","1","-ar","24000","-f","s16le","-"])
        out.extend(pack("<II",i,len(clip)))
        out.extend(clip)
    (OUT/"effects.bin").write_bytes(out)


if __name__ == "__main__":
    ROM, rom = find_rom()
    OUT.mkdir(parents=True, exist_ok=True)
    animations()
    model()
    sounds()
