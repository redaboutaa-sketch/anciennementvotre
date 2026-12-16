import { useState } from 'react';
import { cities } from '@/lib/catalogue';

// Carte fixe : tuiles OpenStreetMap assemblées autour de Loos, sans bibliothèque de cartographie.
const ZOOM = 11;
const TILE = 256;
const WIDTH = 860;
const HEIGHT = 830;
const scale = 2 ** ZOOM * TILE;
const lonX = (lon: number) => ((lon + 180) / 360) * scale;
const latY = (lat: number) => {
  const rad = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * scale;
};
const LOOS = { lat: 50.6098, lon: 3.0144 };
const left = lonX(LOOS.lon) - WIDTH * 0.45;
const top = latY(LOOS.lat) - HEIGHT * 0.62;
const pct = (value: number) => `${value.toFixed(3)}%`;
const px = (lon: number) => pct(((lonX(lon) - left) / WIDTH) * 100);
const py = (lat: number) => pct(((latY(lat) - top) / HEIGHT) * 100);
const metersPerPixel = (156543.03392 * Math.cos((LOOS.lat * Math.PI) / 180)) / 2 ** ZOOM;

const tiles: { key: string; src: string; style: { left: string; top: string; width: string; height: string } }[] = [];
for (let x = Math.floor(left / TILE); x <= Math.floor((left + WIDTH) / TILE); x += 1) {
  for (let y = Math.floor(top / TILE); y <= Math.floor((top + HEIGHT) / TILE); y += 1) {
    tiles.push({ key: `${x}-${y}`, src: `https://tile.openstreetmap.org/${ZOOM}/${x}/${y}.png`, style: { left: pct(((x * TILE - left) / WIDTH) * 100), top: pct(((y * TILE - top) / HEIGHT) * 100), width: pct((TILE / WIDTH) * 100 + 0.05), height: pct((TILE / HEIGHT) * 100 + 0.05) } });
  }
}
const rings = [5, 10, 15].map((km) => {
  const radius = (km * 1000) / metersPerPixel;
  return { km, style: { left: px(LOOS.lon), top: py(LOOS.lat), width: pct(((radius * 2) / WIDTH) * 100), height: pct(((radius * 2) / HEIGHT) * 100) } };
});

export function useCityChoice() {
  return useState<string>('Loos');
}

export function CityChips({ active, onSelect }: { active: string; onSelect: (name: string) => void }) {
  return <div className="av-city-list" role="group" aria-label="Communes les plus fréquentes">{cities.map((city) => <button type="button" key={city.name} aria-pressed={active === city.name} onMouseEnter={() => onSelect(city.name)} onFocus={() => onSelect(city.name)} onClick={() => onSelect(city.name)}>{city.name}</button>)}</div>;
}

export function AreaMap({ active, onSelect }: { active: string; onSelect: (name: string) => void }) {
  return (
    <div className="av-map">
      <div className="av-map-canvas" role="img" aria-label={`Carte de la métropole lilloise autour de Loos. Commune mise en avant : ${active}.`}>
        {tiles.map((tile) => <img key={tile.key} src={tile.src} alt="" loading="lazy" decoding="async" style={tile.style} />)}
        {rings.map((ring) => <span key={ring.km} className="av-map-ring" style={ring.style}><b>{ring.km} km</b></span>)}
        {cities.map((city) => <button type="button" tabIndex={-1} key={city.name} className={`av-map-city is-${city.side}${active === city.name ? ' is-active' : ''}${city.name === 'Loos' ? ' is-home' : ''}`} style={{ left: px(city.lon), top: py(city.lat) }} onMouseEnter={() => onSelect(city.name)} onClick={() => onSelect(city.name)}><i /><span>{city.name}</span></button>)}
      </div>
      <p className="av-map-credit">Cercles : distance à vol d’oiseau depuis Loos. Fond de carte © les contributeurs d’<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>.</p>
    </div>
  );
}
