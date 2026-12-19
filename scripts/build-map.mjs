// Generates src/data/map-paths.json from Natural Earth borders. Run: node scripts/build-map.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";

const topo = JSON.parse(readFileSync("node_modules/world-atlas/countries-50m.json", "utf8"));
const projection = geoMercator()
  .scale(600)
  .center([35, 45])
  .translate([500, 300])
  .clipExtent([[-60, -40], [1060, 640]])
  .precision(0.3);
const path = geoPath(projection).digits(1);

const countries = feature(topo, topo.objects.countries)
  .features.map((f) => ({ name: f.properties.name, d: path(f) }))
  .filter((c) => c.d);

const point = (lon, lat) => projection([lon, lat]).map((n) => Math.round(n * 10) / 10);
const points = {
  pakistan: point(73.05, 33.7),
  germany: point(7.1, 50.73),
  netherlands: point(4.7, 52.2),
  belgium: point(4.35, 50.85),
  luxembourg: point(6.13, 49.61),
  france: point(2.35, 48.86),
  poland: point(16.7, 50.6),
  sweden: point(13.5, 56.2),
};
writeFileSync("src/data/map-paths.json", JSON.stringify({ countries, points }));
console.log(countries.length, points);
