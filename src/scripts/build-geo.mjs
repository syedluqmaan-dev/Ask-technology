/**
 * Builds the Country and City lists used by the website forms (public/geo).
 *
 * Data: GeoNames (https://www.geonames.org), licensed CC BY 4.0. Cities with 5,000+ people.
 * To refresh, download https://download.geonames.org/export/dump/cities5000.zip (unzip it) and
 * https://download.geonames.org/export/dump/countryInfo.txt, then run:
 *   node src/scripts/build-geo.mjs /path/to/cities5000.txt /path/to/countryInfo.txt
 *
 * Output: public/geo/countries.json ([[code, name], …] sorted by name) and public/geo/<CODE>.json
 * (city names sorted A–Z). Forms load a country's cities only when that country is chosen.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const [citiesFile, countriesFile] = process.argv.slice(2);
if (!citiesFile || !countriesFile) {
  console.error("Usage: node src/scripts/build-geo.mjs cities5000.txt countryInfo.txt");
  process.exit(1);
}

const out = path.resolve("public/geo");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// Names people in our markets expect to see, instead of the formal GeoNames names.
const rename = { AE: "United Arab Emirates", GB: "United Kingdom", US: "United States", KR: "South Korea", KP: "North Korea", RU: "Russia", VN: "Vietnam", LA: "Laos", IR: "Iran", SY: "Syria", TZ: "Tanzania", BO: "Bolivia", VE: "Venezuela", MD: "Moldova", TW: "Taiwan" };

const countries = new Map();
for (const line of readFileSync(countriesFile, "utf8").split("\n")) {
  if (!line || line.startsWith("#")) continue;
  const c = line.split("\t");
  if (c[0]?.length === 2 && c[4]) countries.set(c[0], rename[c[0]] || c[4]);
}

const cities = new Map();
for (const line of readFileSync(citiesFile, "utf8").split("\n")) {
  const c = line.split("\t");
  if (c.length < 9) continue;
  const name = (c[2] || c[1]).trim(); // ASCII name: "Bajitpur", not "Bājitpur"
  const code = c[8];
  if (!name || !countries.has(code)) continue;
  if (!cities.has(code)) cities.set(code, new Set());
  cities.get(code).add(name);
}

const byName = (a, b) => a.localeCompare(b, "en", { sensitivity: "base" });
const list = [...countries].sort((a, b) => byName(a[1], b[1]));
writeFileSync(path.join(out, "countries.json"), JSON.stringify(list));

let files = 0;
for (const [code, set] of cities) {
  writeFileSync(path.join(out, `${code}.json`), JSON.stringify([...set].sort(byName)));
  files++;
}
console.log(`${list.length} countries, ${files} city lists written to ${out}`);
