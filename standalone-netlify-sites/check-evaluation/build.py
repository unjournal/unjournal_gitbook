"""Build only the public guide, the two published skill files and a fictional example."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from html import escape
from shutil import copyfile
import re
import sys

here = Path(__file__).resolve().parent
root = here.parents[1]
skill = root / 'skills' / 'check-evaluation'
source = (skill/'SKILL.md').read_text()
version = re.search(r'  version: "([0-9.]+)"', source)[1]
dest = Path(sys.argv[1])
dest.mkdir(exist_ok=False)
copyfile(root/'landing-pages/unjournal-logo.jpg',dest/'logo.jpg')
copyfile(skill/'SKILL.md',dest/'SKILL.md')
with ZipFile(dest/'check-evaluation.zip','w') as z:
    for path in ('SKILL.md','agents/openai.yaml'):
        info = ZipInfo('check-evaluation/'+path)
        info.compress_type = ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        z.writestr(info,(skill/path).read_bytes())

# Fictional counts. Keep every display and the downloadable test case in sync.
invited, replies, completed = 100,60,48
assert 0 < completed <= replies <= invited
missing = invited - replies
rate = lambda n,d: f'{n/d:.0%}'
values = dict(version=version, invited=invited, replies=replies, missing=missing,
              completed=completed, other=replies-completed, reported=rate(completed,replies),
              lower=rate(completed,invited),upper=rate(completed+missing,invited),
              source=escape(source))
squares = ['yes']*completed + ['no']*(replies-completed) + ['unknown']*missing
values['grid']=''.join(f'<i class="{x}"></i>' for x in squares)
def fill(text):
    return re.sub(r'@@(\w+)@@',lambda m: str(values[m[1]]),text)
example=fill((here/'example.txt').read_text())
(dest/'example.txt').write_text(example)
values['example']=escape(example)
page=fill((here/'page.html').read_text())
assert '@@' not in page
(dest/'index.html').write_text(page)
(dest/'_headers').write_text('/SKILL.md\n  Content-Type: text/plain; charset=utf-8\n/check-evaluation.zip\n  Content-Disposition: attachment; filename="check-evaluation.zip"\n/*\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Content-Type-Options: nosniff\n')
