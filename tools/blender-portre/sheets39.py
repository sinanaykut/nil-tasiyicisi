"""Run in Blender to render, or in Python with Pillow to pack CH3D preview sheets."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
CORE = 'neutral happy laugh angry surprised thinking sad blink talk talk_happy talk_angry talk_surprised'.split()
NPC = ['neutral', 'happy', 'angry']
CAST = {'paneb': CORE, 'hapu': CORE, 'guard': NPC, 'scribe': NPC}


def pack(source, output):
    from PIL import Image
    from pack31 import webp

    output.mkdir(parents=True, exist_ok=True)
    for key, moods in CAST.items():
        cols, rows, size, quality = (4, 3, 320, 84) if len(moods) == 12 else (3, 1, 360, 80)
        sheet = Image.new('RGBA', (cols * size, rows * size))
        for index, mood in enumerate(moods):
            with Image.open(source / f'{key}_{mood}.png') as frame:
                tile = frame.convert('RGBA').resize((size, size), Image.Resampling.LANCZOS)
            sheet.paste(tile, ((index % cols) * size, (index // cols) * size))
        (output / f'{key}.webp').write_bytes(webp(sheet, quality))


if __name__ == '__main__':
    if '--' in sys.argv:
        from char31 import render
        for character, expressions in CAST.items():
            render(character, expressions, sys.argv[sys.argv.index('--') + 1], 360)
    else:
        pack(Path(sys.argv[1]), Path(sys.argv[2]))
