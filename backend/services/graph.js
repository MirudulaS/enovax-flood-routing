const pool = require("../db/db");

async function buildGraph() {
  const res = await pool.query(`
    SELECT 
        edges.source,
        edges.target,
        edges.distance,
        ST_X(n1.geom) as lng1,
        ST_Y(n1.geom) as lat1,
        ST_X(n2.geom) as lng2,
        ST_Y(n2.geom) as lat2
    FROM edges
    JOIN nodes n1 ON edges.source = n1.id
    JOIN nodes n2 ON edges.target = n2.id
    LIMIT 3000
    `);

  const graph = {};
  const coords = {};

  for (let edge of res.rows) {
    // Build adjacency list
    if (!graph[edge.source]) graph[edge.source] = [];

    graph[edge.source].push({
      target: edge.target,
      distance: edge.distance,
      lat: edge.lat2,
      lng: edge.lng2
    });

    // Store coordinates for BOTH nodes
    coords[edge.source] = {
      lat: edge.lat1,
      lng: edge.lng1
    };

    coords[edge.target] = {
      lat: edge.lat2,
      lng: edge.lng2
    };
  }

  console.log("Graph size:", Object.keys(graph).length);

  return { graph, coords };
}

module.exports = buildGraph;