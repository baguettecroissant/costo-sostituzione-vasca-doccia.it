#!/usr/bin/env node
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function slugify(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/'/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function fetchCities() {
  console.log('📡 Fetching Italian cities from comuni-ita API...');
  const url = 'https://comuni-ita.nicolorebaioli.dev/comuni';
  const res = await fetch(url);
  const data = await res.json();
  console.log(`📊 Total records received: ${data.length}`);

  // Filter: population >= 5000, has coordinates, has province and region
  const filtered = data.filter(c => {
    if (!c.popolazione || c.popolazione < 5000) return false;
    if (!c.coordinate || !c.coordinate.lat || !c.coordinate.lng) return false;
    if (!c.provincia || !c.provincia.sigla || !c.provincia.nome || !c.provincia.regione) return false;
    return true;
  });
  console.log(`✅ Cities >= 5000 hab: ${filtered.length}`);

  const cities = filtered.map(c => {
    const lat = c.coordinate.lat;
    const lng = c.coordinate.lng;
    return {
      slug: slugify(c.nome),
      name: c.nome,
      zip: c.cap,
      deptCode: c.provincia.sigla.toUpperCase(),
      deptName: c.provincia.nome,
      region: c.provincia.regione,
      pop: c.popolazione,
      lat: Math.round(lat * 10000) / 10000,
      lng: Math.round(lng * 10000) / 10000,
    };
  })
  // Deduplicate by slug
  .filter((city, idx, arr) => arr.findIndex(c => c.slug === city.slug) === idx)
  // Sort by population descending
  .sort((a, b) => b.pop - a.pop);

  console.log(`🏙️ Unique cities after deduplication: ${cities.length}`);

  const tsContent = `export interface City {
  slug: string;
  name: string;
  zip: string;
  deptCode: string;
  deptName: string;
  region: string;
  pop: number;
  lat: number;
  lng: number;
}

/**
 * ${cities.length} comuni italiani > 5.000 abitanti
 * Generato automaticamente il ${new Date().toISOString().split('T')[0]}
 */
export const cities: City[] = ${JSON.stringify(cities, null, 0).replace(/\},\{/g, '},\n  {').replace('[{', '[\n  {').replace('}]', '}\n]')};
`;

  const outPath = join(__dirname, '..', 'src', 'data', 'cities-it.ts');
  writeFileSync(outPath, tsContent, 'utf-8');
  console.log(`💾 Written to ${outPath}`);
  console.log(`📈 Top 10 Italian cities: ${cities.slice(0, 10).map(c => `${c.name} (${c.pop.toLocaleString('it-IT')} hab)`).join(', ')}`);
}

fetchCities().catch(console.error);
