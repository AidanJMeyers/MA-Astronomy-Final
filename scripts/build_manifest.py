"""Write public/images/MANIFEST.md: every extracted slide image -> the chapter block
that uses it, or the reason it is unused (from each folder's UNUSED.json).
Run from the project root: python scripts/build_manifest.py"""
import json, os, re, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'public', 'images')
out = ['# Image manifest', '', 'Every figure extracted from the lecture decks (one folder per chapter, file names = `chNN_s<slide>_<k>.jpg`).',
       'Each is either placed in a study block (or question / review diagram) or listed as unused with a reason.', '']
tot_used = tot_unused = tot_missing = 0
for folder in sorted(d for d in os.listdir(IMG) if os.path.isdir(os.path.join(IMG, d))):
    files = sorted(f for f in os.listdir(os.path.join(IMG, folder)) if f.endswith('.jpg'))
    chfile = glob.glob(os.path.join(ROOT, 'src', 'chapters', folder + '.jsx'))
    src = open(chfile[0], encoding='utf-8').read() if chfile else ''
    blocks = [(m.start(), m.group(1)) for m in re.finditer(r"\n\s{4,6}id:\s*'([^']+)'", src)]
    unused = {}
    up = os.path.join(IMG, folder, 'UNUSED.json')
    if os.path.exists(up): unused = json.load(open(up, encoding='utf-8'))
    out += [f'## {folder}', '', '| Image | Slide | Placed in | Note |', '|---|---|---|---|']
    for f in files:
        slide = int(re.search(r'_s(\d+)_', f).group(1))
        hits = [m.start() for m in re.finditer(re.escape(f), src)]
        if hits:
            where = []
            for h in hits:
                prev = [b for b in blocks if b[0] < h]
                where.append(prev[-1][1] if prev else 'chapter')
            out.append(f'| {f} | {slide} | {", ".join(dict.fromkeys(where))} | |'); tot_used += 1
        elif f in unused:
            out.append(f'| {f} | {slide} | — unused | {unused[f]} |'); tot_unused += 1
        else:
            out.append(f'| {f} | {slide} | — **UNACCOUNTED** | |'); tot_missing += 1
    out.append('')
out.insert(4, f'**Totals:** {tot_used} placed · {tot_unused} unused (with reasons) · {tot_missing} unaccounted.\n')
open(os.path.join(IMG, 'MANIFEST.md'), 'w', encoding='utf-8').write('\n'.join(out))
print(f'placed {tot_used}, unused {tot_unused}, unaccounted {tot_missing}')
