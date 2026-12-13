"""Prepare a static coastline from the public domain Natural Earth distributions.

The site builds from the checked-in SVG and requires no geospatial dependencies.
Regenerate only when changing this plate:
  python3 scripts/opening_map.py ne_50m_land.zip
See README.md for the public data versions and projection.
"""
from math import cos, radians
from pathlib import Path
from struct import unpack_from
import sys
from zipfile import ZipFile

WIDTH = 720
WEST, EAST, NORTH, SOUTH = 64, 216, 80, -25
SCALE = WIDTH / (EAST - WEST)
LAT_SCALE = SCALE / cos(radians(30))
HEIGHT = round((NORTH - SOUTH) * LAT_SCALE, 1)


def project(lon, lat):
    return (lon - WEST) * SCALE, (NORTH - lat) * LAT_SCALE


def records(z):
    raw = z.read(next(name for name in z.namelist() if name.endswith('.shp')))
    offset = 100
    while offset < len(raw):
        size = unpack_from('>I', raw, offset + 4)[0] * 2
        offset += 8
        yield raw[offset:offset + size]
        offset += size


def clip(points, axis, edge, inside):
    result = []
    for i, current in enumerate(points):
        prev = points[i - 1]
        if inside(prev[axis], edge) != inside(current[axis], edge):
            t = (edge - prev[axis]) / (current[axis] - prev[axis])
            result.append(tuple(a + t * (b-a) for a, b in zip(prev, current)))
        if inside(current[axis], edge):
            result.append(current)
    return result


def simplify(pts, tol=.52):
    """Douglas–Peucker simplification in projected SVG units."""
    if len(pts) < 3:
        return pts
    x, y = pts[0]
    dx, dy = pts[-1][0] - x, pts[-1][1] - y
    length = dx*dx + dy*dy
    def distance(p):
        t = min(1, max(0, ((p[0]-x)*dx+(p[1]-y)*dy)/length)) if length else 0
        return (p[0]-x-dx*t)**2 + (p[1]-y-dy*t)**2
    dist, ix = max((distance(pts[i]), i) for i in range(1, len(pts)-1))
    if dist < tol*tol:
        return [pts[0], pts[-1]]
    return simplify(pts[:ix+1], tol)[:-1] + simplify(pts[ix:], tol)


def shoreline(z):
    for row in records(z):
        kind, left, bottom, right, top, parts, count = unpack_from('<i4dii', row)
        if bottom>NORTH or top<SOUTH or (left>EAST-360 and right<WEST):
            continue
        assert kind == 5
        offsets = list(unpack_from(f'<{parts}i', row, 44)) + [count]
        for start, end in zip(offsets, offsets[1:]):
            coords = [unpack_from('<dd', row, 44+parts*4+16*j) for j in range(start, end)]
            for shift in (0, 360):
                pts = [project(x+shift, y) for x, y in coords]
                pts = clip(pts, 0, -2, lambda x, edge: x>=edge)
                pts = clip(pts, 0, WIDTH+2, lambda x, edge: x<=edge)
                pts = clip(pts, 1, -2, lambda y, edge: y>=edge)
                pts = clip(pts, 1, HEIGHT+2, lambda y, edge: y<=edge)
                if not pts:
                    continue
                pts = simplify(pts+[pts[0]])
                if len(pts)>=4:
                    yield 'M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in pts[:-1])+'Z'


def build(land_path):
    with ZipFile(land_path) as land:
        outlines = ''.join(shoreline(land))
    grid = ' '.join(f'M{project(lon,0)[0]:.1f},0v{HEIGHT}' for lon in range(75,216,15))
    grid += ' '+' '.join(f'M0,{project(0,lat)[1]:.1f}h{WIDTH}' for lat in range(-20,80,10))
    return '\n'.join([
        '<!-- Natural Earth land 1:50m v4.1.0. The HTML overlay uses the atlas place references. -->',
        f'<svg id="openingMap" aria-hidden="true" data-west="{WEST}" data-east="{EAST}" data-north="{NORTH}" data-parallel="30" viewBox="0 0 {WIDTH} {HEIGHT}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">',
        f'  <path class="coast" fill-rule="evenodd" d="{outlines}"/>',
        f'  <image href="assets/opening-relief.webp" width="{WIDTH}" height="{HEIGHT}" preserveAspectRatio="none"/>',
        f'  <path class="graticule" d="{grid}"/>',
        '</svg>\n'
    ])


if __name__ == '__main__':
    destination = Path(__file__).resolve().parents[1] / 'src/opening-map.svg'
    destination.write_text(build(*sys.argv[1:]), encoding='utf-8')
