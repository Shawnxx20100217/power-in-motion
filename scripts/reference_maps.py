"""Regenerate both background maps from the Natural Earth physical layers.

python3 scripts/reference_maps.py ne_50m_land.zip ne_50m_lakes.zip ne_50m_rivers_lake_centerlines.zip ne_10m_land.zip
The map frames are also read by the JS point projection. No political borders.
"""
from math import cos, radians, ceil
from pathlib import Path
from struct import unpack_from
import sys
from zipfile import ZipFile
from opening_map import records, simplify, clip

ROOT = Path(__file__).resolve().parents[1]
WIDTH = 900
FRAMES = {
    # western longitude, eastern longitude, north latitude, standard parallel, height
    'east': (77, 145, 51, 34, 560),
    'world': (-45, 315, 86, 30, 456),
}


def shapes(archive, column):
    """Read the rank and coordinate arrays of each polyline/polygon part."""
    attrs = archive.read(next(n for n in archive.namelist() if n.endswith('.dbf')))
    first, stride = unpack_from('<HH', attrs, 8)
    if column != 'inset':
        assert attrs[32:43].rstrip(b'\0') == b'scalerank'
    for i, row in enumerate(records(archive)):
        if unpack_from('<i', row)[0] == 0:  # null shape
            continue
        kind, *_, n, count = unpack_from('<i4dii', row)
        assert kind in (3, 5)
        start = first + stride*i + 1
        rank = int(attrs[start:start+attrs[48]]) if column != 'inset' else 0
        offsets = list(unpack_from(f'<{n}i', row, 44)) + [count]
        for a,b in zip(offsets, offsets[1:]):
            if column == 'rivers' and rank > 5:
                continue
            yield rank, [unpack_from('<dd', row, 44+n*4+16*j) for j in range(a,b)]


def shape_path(source, name, west, east, north, parallel, height):
    x_scale = WIDTH / (east - west)
    y_scale = x_scale / cos(radians(parallel))
    def project(lon, lat):
        return (lon-west)*x_scale,(north-lat)*y_scale
    south = north - height / y_scale
    # Space outside the frame keeps the physical background continuous in
    # short viewports without changing point projection or map inclusion.
    pad = 0 if east-west > 100 else 395
    if name == 'grid':
        step = 10 if east-west<100 else 30
        lon_lines = (f'M{project(lon,0)[0]:.1f},0v{height}' for lon in range(ceil((west-pad/x_scale)/step)*step,ceil(east+pad/x_scale),step))
        lat_lines = (f'M{-pad},{project(0,lat)[1]:.1f}h{WIDTH+2*pad}' for lat in range(ceil(south/step)*step,north,step))
        return ''.join(lon_lines)+''.join(lat_lines)
    world = east-west>100
    paths=[]
    for rank,ring in source:
        if name == 'rivers' and (world or rank>4):
            continue
        if name == 'lakes' and world and rank>1:
            continue
        xs,ys=zip(*ring)
        if min(ys)>north or max(ys)<south:
            continue
        for shift in (0,360):
            if max(xs)+shift<west-pad/x_scale or min(xs)+shift>east+pad/x_scale:
                continue
            pts=[project(lon+shift,lat) for lon,lat in ring]
            if name != 'rivers':
                bounds = [(0,-pad-2,True),(0,WIDTH+pad+2,False),(1,-2,True),(1,height+2,False)]
                if name == 'inset':
                    if min(xs)>118 or max(xs)<108 or min(ys)>27 or max(ys)<19:
                        continue
                    bounds = [(0,425,True),(0,535,False),(1,416,True),(1,485,False)]
                for axis,limit,above in bounds:
                    pts=clip(pts,axis,limit,lambda v,l:(v>=l)==above)
            if len(pts)<2:
                continue
            pts=simplify(pts,.06 if name == 'inset' else .49 if world else .36)
            if name != 'rivers':
                if len(pts)<4:
                    continue
                if pts[0]==pts[-1]:
                    pts.pop()
            path='M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in pts)
            paths.append(path+('' if name=='rivers' else 'Z'))
    return ''.join(paths)


def build(land, lakes, rivers, inset_land):
    layers = {}
    for key,path in [('land',land),('lakes',lakes),('rivers',rivers)]:
        with ZipFile(path) as z:
            layers[key] = list(shapes(z,key))
    layers['grid']=[]
    result = ['<!-- Physical geography, Natural Earth 1:50m and 1:10m. See Method for reference points. -->']
    for name,frame in FRAMES.items():
        west,east,north,parallel,height=frame
        result.append(f'<g data-frame="{name}" data-west="{west}" data-east="{east}" data-north="{north}" data-parallel="{parallel}" data-height="{height}" aria-hidden="true">')
        for layer,source in layers.items():
            d=shape_path(source, layer, *frame)
            if d:
                result.append(f'  <path class="ref-{layer}" fill-rule="evenodd" d="{d}"/>')
            if layer == 'land':
                pad = 395 if name == 'east' else 0
                result.append(f'  <image href="assets/{name}-relief.webp" x="{-pad}" width="{WIDTH + 2*pad}" height="{height}" preserveAspectRatio="none"/>')
        result.append('</g>')
    with ZipFile(inset_land) as archive:
        d = shape_path(shapes(archive,'inset'), 'inset', *FRAMES['east'])
    result.append(f'<defs><path id="estuaryShore" fill-rule="evenodd" d="{d}"/></defs>')
    return '\n'.join(result)+'\n'


if __name__=='__main__':
    (ROOT/'src/reference-maps.svg').write_text(build(*sys.argv[1:]), encoding='utf-8')
