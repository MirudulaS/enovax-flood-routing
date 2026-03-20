const fs = require("fs");

const data = JSON.parse(fs.readFileSync("chennai.json"));

const nodeMap = new Map();
let id = 1;

const nodes = [];
const edges = [];

for (let el of data.elements) {
  if (el.type === "node") {
    nodeMap.set(el.id, id);

    nodes.push({
      id,
      lat: el.lat,
      lng: el.lon
    });

    id++;
  }
}

// Haversine distance (REAL distance, not fake)
function haversine(a, b) {
  const R = 6371e3;
  const dLat = (b.lat - a.lat) * Math.PI / 180;
  const dLng = (b.lng - a.lng) * Math.PI / 180;

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * Math.PI / 180) *
      Math.cos(b.lat * Math.PI / 180) *
      Math.sin(dLng / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

for (let way of data.elements) {
  if (way.type === "way") {
    for (let i = 0; i < way.nodes.length - 1; i++) {
      const a = nodes[nodeMap.get(way.nodes[i]) - 1];
      const b = nodes[nodeMap.get(way.nodes[i + 1]) - 1];

      edges.push({
        source: nodeMap.get(way.nodes[i]),
        target: nodeMap.get(way.nodes[i + 1]),
        distance: haversine(a, b),
        lat1: a.lat,
        lng1: a.lng,
        lat2: b.lat,
        lng2: b.lng
      });
    }
  }
}

fs.writeFileSync("nodes.json", JSON.stringify(nodes));
fs.writeFileSync("edges.json", JSON.stringify(edges));

console.log("Graph built");