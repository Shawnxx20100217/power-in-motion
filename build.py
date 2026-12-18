"""Build the static site and its reproducible findings in one step."""
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit
import hashlib
import importlib.util
import json

root = Path(__file__).resolve().parent
raw = (root / 'data/atlas-data.json').read_bytes()
data = json.loads(raw)
spec = importlib.util.spec_from_file_location('compute_findings', root / 'scripts/compute_findings.py')
compute = importlib.util.module_from_spec(spec)
spec.loader.exec_module(compute)
findings = compute.build(data, raw)
expected_hash = hashlib.sha256(raw).hexdigest()
if findings['meta']['inputSha256'] != expected_hash:
    raise ValueError('Refusing a build: findings do not match the source data.')
if (root / 'data/atlas-data.json').read_bytes() != raw:
    raise ValueError('Source data changed during the build; rerun after the edit finishes.')

def read_index(name, directory='data'):
    """Reject duplicate IDs instead of silently taking the last value."""
    def unique_pairs(items):
        result = {}
        for key, value in items:
            if key in result:
                raise ValueError(f'Duplicate key in {name}: {key}')
            result[key] = value
        return result

    return json.loads((root / directory / name).read_text(encoding='utf-8'),
                      object_pairs_hook=unique_pairs)


def load_portraits():
    """The image catalogue belongs to the edition, outside the event evidence."""
    portraits = read_index('portraits.json', directory='src')
    names = {p['id']: p['nameZh'] for p in data['people']}
    if portraits.keys() != names.keys():
        raise ValueError(f'Check portrait IDs: {portraits.keys() ^ names.keys()}')

    def check_link(url):
        parsed = urlsplit(url)
        if parsed.scheme != 'https' or not parsed.hostname:
            raise ValueError(f'Invalid portrait link: {url}')

    seen = set()
    for key, entry in portraits.items():
        if entry['nameZh'] != names[key]:
            raise ValueError(f'Portrait/name mismatch: {key}')
        path = root / entry['file']
        if ((root / 'assets').resolve() not in path.resolve().parents
                or path.suffix not in ('.jpg', '.png') or not path.is_file()
                or min(entry['width'], entry['height']) < 1):
            raise ValueError(f'Check portrait file: {key}')
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest != entry['sha256'] or digest in seen:
            raise ValueError(f'Changed or repeated portrait: {key}')
        seen.add(digest)
        if (not entry['license'].strip() or not entry['title'].strip()
                or not all(entry[field][lang].strip() for field in ('credit', 'caption')
                           for lang in ('en', 'zh'))):
            raise ValueError(f'Incomplete portrait credit: {key}')
        check_link(entry['source'])
        if entry['license'] != 'Public domain':
            check_link(entry['licenseUrl'])
        if 'licenseUrlZh' in entry:
            check_link(entry['licenseUrlZh'])
        if 'furtherReading' in entry:
            check_link(entry['furtherReading']['url'])
            if not all(entry['furtherReading']['label'][lang].strip() for lang in ('en', 'zh')):
                raise ValueError(f'Missing portrait reading label: {key}')
    return portraits


def check_passage(entry, eid, sid):
    if not all(entry.get(lang, '').strip() for lang in ('en', 'zh')):
        raise ValueError(f'Missing translation: {eid} / {sid}')
    if 'text' in entry and not entry['text'].strip():
        raise ValueError(f'Empty text fragment: {eid} / {sid}')
    if 'pdfPage' in entry and ('text' in entry or type(entry['pdfPage']) is not int
                               or entry['pdfPage'] < 1):
        raise ValueError(f'Invalid page locator: {eid} / {sid}')


def load_locators():
    """Reading aids must refer to a real, supported event/citation pair.

    An additional reading is kept distinct from the original citation. Neither
    the URL nor the reading aid ever enters the calculation of a finding.
    """
    locators = read_index('source-locators.json')
    date.fromisoformat(locators['checkedOn'])
    urls = {s['id']: s['url'] for s in data['sources']}
    evidence = {(e['id'], ref['sourceId'], ref['url'])
                for p in data['people'] for e in p['placeLeads']
                if e['status'] == 'verified' and not e['pending']
                for ref in e.get('sourceRefs', [])
                if ref.get('evidenceStatus') == 'event_supported'
                and ref.get('relationship') == 'event_evidence'}
    for sid, reference in locators['references'].items():
        url = reference['url']
        if (not url or url != urls.get(sid) or not reference['events']
                or urlsplit(url).fragment):
            raise ValueError(f'Stale or empty locator source: {sid}')
        if 'accessLimited' in reference and type(reference['accessLimited']) is not bool:
            raise ValueError(f'Invalid access flag: {sid}')
        if 'furtherReading' in reference:
            other = reference['furtherReading']
            parsed = urlsplit(other['url'])
            if (parsed.scheme != 'https' or not parsed.hostname or parsed.fragment
                    or not other['title'].strip() or other['url'] == url):
                raise ValueError(f'Invalid related reading: {sid}')
            if not any('related' in item for item in reference['events'].values()):
                raise ValueError(f'Unused related reading: {sid}')
        for eid, entry in reference['events'].items():
            if (eid, sid, url) not in evidence:
                raise ValueError(f'No supporting source for locator: {eid} / {sid}')
            # A guide to a supplementary article can never count as a
            # location within the cited source. Each has its own text.
            if 'related' in entry:
                if 'furtherReading' not in reference:
                    raise ValueError(f'Missing related reading: {eid} / {sid}')
                check_passage(entry['related'], eid, sid)
            if set(entry) != {'related'}:
                check_passage(entry, eid, sid)
    return locators


def mappable_presence(event):
    """Match the atlas criteria for a sourced, city-level personal presence."""
    return (event.get('mapKey') and event.get('coordinateStatus') == 'schematic_city'
            and event.get('coordinatePrecision') == 'city' and compute.presence(event)
            and any(r.get('relationship') == 'event_evidence'
                    and r.get('evidenceStatus') == 'event_supported'
                    for r in event.get('sourceRefs', [])))


def load_place_references():
    """Modern display points are independent of event evidence and queries."""
    refs = read_index('place-references.json')
    date.fromisoformat(refs['retrieved'])
    keys = {e['mapKey'] for p in data['people'] for e in p['placeLeads']
            if mappable_presence(e)}
    if keys != set(refs['places']):
        raise ValueError('Review geographic references for: ' + str(keys ^ set(refs['places'])))
    for key, entry in refs['places'].items():
        if (type(entry['id']) is not int or entry['id'] < 1 or not entry['name'].strip()
                or not entry['type'].strip()
                or not -180 <= entry['lon'] <= 180 or not -90 <= entry['lat'] <= 90):
            raise ValueError(f'Invalid place reference: {key}')
    return refs


def check_opening_records():
    # Headline dates, the paired Honolulu marker and the two follow-up links
    # depend on this small selection. Never silently show a stale caption.
    expected = {
        'birth': (1866, 'xiangshan'), 'honolulu-school': (1879, 'honolulu'),
        'xingzhonghui': (1894, 'honolulu'), 'tongmenghui': (1905, 'tokyo'),
        'president': (1912, 'nanjing'), 'reorganization': (1924, 'guangzhou'),
    }
    events = {e['id']: e for p in data['people'] if p['id'] == 'p_sun_yat_sen'
              for e in p['placeLeads']}
    for suffix, (year, key) in expected.items():
        eid = 'p_sun_yat_sen:full:' + suffix
        e = events.get(eid, {})
        if (e.get('yearStart') != year or e.get('mapKey') != key
                or key not in place_references['places'] or not mappable_presence(e)
                or not any(r.get('relationship') == 'event_evidence'
                           and r.get('evidenceStatus') == 'event_supported' and r.get('url')
                           for r in e.get('sourceRefs', []))):
            raise ValueError(f'Review the opening map and its citations for {eid}')


portraits = load_portraits()
locators = load_locators()
place_references = load_place_references()
check_opening_records()

editorial = json.loads((root / 'data/editorial-en.json').read_text())
inclusion_zh = json.loads((root / 'src/inclusion-zh.json').read_text(encoding='utf-8'))
if inclusion_zh.keys() != {person['id'] for person in data['people']}:
    raise ValueError('Selection rationales must match the person IDs in the atlas')
for person in data['people']:
    person['editorial'] = editorial.get(person['nameZh'], {})
    person['inclusionBasisZh'] = inclusion_zh[person['id']]
    for reason in (person['inclusionBasisZh'], person['editorial'].get('inclusion_en')):
        if not isinstance(reason, str) or not reason.strip():
            raise ValueError(f"Missing selection rationale for {person['id']}")
    if person.get('summaryEn'):
        person.setdefault('editorial', {})['summary_en'] = person['summaryEn']
research = {
    'findings': findings,
    'locators': locators,
    'method': json.loads((root / 'data/method-content.json').read_text()),
    'synthesis': json.loads((root / 'data/research-synthesis.json').read_text()),
}
html = (root / 'src/index.template.html').read_text()
for token, name in [('__REFERENCE_MAPS__', 'reference-maps.svg'), ('__OPENING_MAP__', 'opening-map.svg'), ('__SITE_CSS__', 'styles.css'), ('__ATLAS_JS__', 'atlas.js'), ('__RESEARCH_JS__', 'research.js')]:
    html = html.replace(token, (root / 'src' / name).read_text())
place_display = json.loads((root / 'src/place-display.json').read_text())
for key in place_references['places']:
    if not place_display.get(key, {}).get('labelEn', '').strip():
        raise ValueError(f'Missing English map label: {key}')
for token, value in [('__PORTRAITS__', portraits), ('__PLACE_REFERENCES__', place_references), ('__ATLAS_DATA__', data), ('__RESEARCH_DATA__', research), ('__PLACE_DISPLAY__', place_display)]:
    html = html.replace(token, json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
for token in ('__PORTRAITS__', '__REFERENCE_MAPS__', '__PLACE_REFERENCES__', '__OPENING_MAP__', '__SITE_CSS__', '__ATLAS_JS__', '__RESEARCH_JS__', '__ATLAS_DATA__', '__RESEARCH_DATA__', '__PLACE_DISPLAY__'):
    if token in html:
        raise ValueError(f'Unresolved build token: {token}')
(root / 'data/findings.json').write_text(json.dumps(findings, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(root / 'index.html').write_text(html, encoding='utf-8')
print(f"Built {len(data['people'])} profiles and {findings['meta']['eventCount']} sourced events; findings match {expected_hash[:12]}.")
