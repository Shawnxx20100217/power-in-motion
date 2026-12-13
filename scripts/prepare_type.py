"""Optional maintenance step. Rebuild the bundled OFL display fonts.

Run with a directory containing the three upstream TTF files listed in
assets/fonts/README.md. This script does no networking. The normal atlas
build uses the existing WOFF2 files and needs only the standard library.
"""
import hashlib
import json
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'assets' / 'fonts'
UPSTREAM = {
    'Newsreader': '8a08d13f8a6c0d51be379a60af84f945f65369a67e509ee3c3bdcc421254d7c1',
    'Newsreader-Italic': '796668611f80b64d5adf182fde3b6f29ed83b4e7cbec7b96937e84ac01364792',
    'NotoSerifSC': '050080d9255a86808f2945bffac582b31ef32bc36411ce29563b4961670c66f9',
}


def read_json(name):
    return json.loads((ROOT / 'data' / name).read_text(encoding='utf-8'))


def heading_characters():
    text = [(ROOT / 'src' / f).read_text(encoding='utf-8')
            for f in ('atlas.js', 'research.js', 'index.template.html', 'place-display.json')]
    for person in read_json('atlas-data.json')['people']:
        text.append(person['nameZh'])
        for event in person['placeLeads']:
            text.extend([event.get('titleZh') or '', event.get('placeText') or ''])
    for f in ('research-synthesis.json', 'method-content.json'):
        text.append(json.dumps(read_json(f), ensure_ascii=False))
    text.extend(row['titleZh'] for row in read_json('findings.json')['findings'])
    return {ord(c) for c in ''.join(text) if ord(c) >= 0x2e80}


def prepare(folder, name):
    path = folder / (name + '.ttf')
    if hashlib.sha256(path.read_bytes()).hexdigest() != UPSTREAM[name]:
        raise ValueError(f'Check upstream version and licensing before updating {path}')
    font = TTFont(path, recalcTimestamp=False)
    glyphs = set(font.getBestCmap())
    if name == 'NotoSerifSC':
        codepoints = glyphs & heading_characters()
    else:
        codepoints = {c for c in glyphs if c < 0x300 or 0x1e00 <= c <= 0x206f
                      or 0x20ac <= c <= 0x22ff or c == 0x2009}
    options = subset.Options()
    options.layout_features = ['*']
    options.name_IDs = ['*']
    options.name_languages = ['*']
    options.recalc_timestamp = False
    sub = subset.Subsetter(options=options)
    sub.populate(unicodes=codepoints)
    sub.subset(font)
    if name == 'NotoSerifSC':
        instantiateVariableFont(font, {'wght': 530}, inplace=True)
    elif name == 'Newsreader-Italic':
        instantiateVariableFont(font, {'wght': 420}, inplace=True)
    font.flavor = 'woff2'
    font.save(DEST / (name + '.woff2'))
    print(f'{name} · {len(codepoints)} code points')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: python3 scripts/prepare_type.py DIRECTORY_WITH_TTF_FILES')
    for family in UPSTREAM:
        prepare(Path(sys.argv[1]), family)
