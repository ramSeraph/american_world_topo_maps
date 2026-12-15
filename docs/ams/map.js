import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.19.0/dist/maplibre-gl.mjs';

const layer = new URLSearchParams(location.search).get('layer') === 'alternate' ? 'alternate' : 'main';
const links = document.querySelectorAll('nav a');
const current = document.querySelector(`nav a[href="?layer=${layer}"]`);
current.setAttribute('aria-current', 'page');
document.title = `AMS ${current.textContent} · Army Map Service maps`;

function sharePosition() {
    for (const link of links) link.hash = location.hash;
}
sharePosition();
window.addEventListener('hashchange', sharePosition);

const opacity = document.querySelector('#opacity');
const footprints = document.querySelector('#footprints');
const status = document.querySelector('#status');
IndiaBoundaryCorrector.registerCorrectionProtocol(maplibregl);
const map = new maplibregl.Map({
    container: 'map',
    center: [10, 35],
    zoom: 1.6,
    hash: true,
    style: {
        version: 8,
        projection: {type: 'globe'},
        sources: {
            osm: {
                type: 'raster',
                tiles: ['ibc://https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
                tileSize: 256,
                maxzoom: 19,
                attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            },
            ams: {
                type: 'raster',
                url: `https://indianopenmaps.com/world/topo/american/ams/${layer}/tiles.json`,
                tileSize: 256,
            },
            terrain: {
                type: 'raster-dem', url: 'https://tiles.mapterhorn.com/tilejson.json',
                tileSize: 512, encoding: 'terrarium',
            },
        },
        layers: [
            {id: 'basemap', type: 'raster', source: 'osm'},
            {id: 'sheets', type: 'raster', source: 'ams'},
        ],
    },
});

map.addControl(new maplibregl.NavigationControl());
map.addControl(new maplibregl.GlobeControl());
map.addControl(new maplibregl.TerrainControl({source: 'terrain', exaggeration: 2}));
map.on('moveend', () => requestAnimationFrame(sharePosition));
map.on('error', ({sourceId, error}) => {
    const missingTile = error?.status === 404 && error?.url?.endsWith('.webp');
    if (sourceId === 'ams' && !missingTile) {
        status.textContent = 'Map sheets could not be loaded. Reload to try again.';
        status.hidden = false;
    }
});
map.once('style.load', () => {
    opacity.disabled = false;
    footprints.disabled = false;
    opacity.addEventListener('input', () => {
        map.setPaintProperty('sheets', 'raster-opacity', Number(opacity.value));
    });
    footprints.addEventListener('change', async () => {
        if (!map.getSource('footprints')) {
            footprints.disabled = true;
            try {
                const response = await fetch(`./AMS-${layer}-bounds.geojson`);
                if (!response.ok) throw new Error(response.statusText);
                map.addSource('footprints', {type: 'geojson', data: await response.json()});
                map.addLayer({id: 'frames', type: 'fill', source: 'footprints',
                    paint: {'fill-color': '#ce4025', 'fill-opacity': 0.1}});
                map.addLayer({id: 'edges', type: 'line', source: 'footprints',
                    paint: {'line-color': '#b13720', 'line-width': 1.5}});
                map.on('click', 'frames', ({features, lngLat}) => {
                    const {sheet, title, scale} = features[0].properties;
                    const parts = [sheet, title, `1:${Number(scale).toLocaleString('en-US')}`].filter(Boolean);
                    new maplibregl.Popup().setLngLat(lngLat).setText(parts.join(' · ')).addTo(map);
                });
            } catch {
                footprints.checked = false;
                status.textContent = 'Sheet footprints could not be loaded. Toggle them to retry.';
                status.hidden = false;
                return;
            } finally {
                footprints.disabled = false;
            }
        }
        const visibility = footprints.checked ? 'visible' : 'none';
        for (const id of ['frames', 'edges']) map.setLayoutProperty(id, 'visibility', visibility);
        status.hidden = true;
    });
});
