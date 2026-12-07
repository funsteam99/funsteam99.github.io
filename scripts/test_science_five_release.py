"""Check the five queued science releases without changing the site."""
import importlib.util, json, shutil, tempfile
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('science_prepare', ROOT/'scripts/prepare_science_due.py')
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
ids = ['sugar-2026', 'toycar-2026', 'ice-insulation', 'sound-vibration', 'water-drop-lens']
all_manifest = json.loads((ROOT/'_operations/science-release-manifest.json').read_text('utf-8'))
manifest = [x for x in all_manifest if x['id'] in ids]
assert [x['id'] for x in manifest] == ids
comics = json.loads((ROOT/'_data/comic_panels.json').read_text('utf-8'))
with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    for directory in ['_operations/science-pages', '_data', 'science']:
        (root/directory).mkdir(parents=True, exist_ok=True)
    shutil.copy2(ROOT/'_operations/publishing-schedule.md', root/'_operations/publishing-schedule.md')
    (root/'_operations/science-release-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False), 'utf-8')
    (root/'_data/comic_panels.json').write_text(json.dumps(comics, ensure_ascii=False), 'utf-8')
    (root/'science/index.html').write_text('    <article class="science-card">Existing</article>\\n', 'utf-8')
    for work in manifest:
        target = root/work['template']
        shutil.copy2(ROOT/work['template'], target)
        for item in comics[work['id']]['items']:
            for field in ['png', 'webp']:
                rel = item[field].lstrip('/')
                (root/rel).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(ROOT/rel, root/rel)
    at = lambda s: datetime.fromisoformat(s).replace(tzinfo=m.TAIPEI)
    assert m.prepare(root, at('2026-12-14T08:59:59')) == []
    first_webp = root/comics[ids[0]]['items'][1]['webp'].lstrip('/')
    saved = first_webp.read_bytes()
    first_webp.write_bytes(b'corrupt')
    try:
        m.prepare(root, at('2026-12-14T09:00:00'))
        raise AssertionError('changed WebP was not blocked')
    except ValueError as e:
        assert 'panel' in str(e)
    assert not (root/'science'/f"{manifest[0]['slug']}.html").exists()
    first_webp.write_bytes(saved)
    for work in manifest:
        moment = at(work['scheduled_date']+'T09:00:00')
        assert m.prepare(root, moment) == [work['id']]
        assert m.prepare(root, moment) == []
    assert len(json.loads((root/'_operations/science-release-state.json').read_text('utf-8'))) == 5
print('PASS: five due dates, no early release, idempotence and changed image guard')
