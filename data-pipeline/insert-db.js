const { Client } = require("pg");
const fs = require("fs");

const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "enovax",
  password: "postgres123",
  port: 5432,
});

async function insert() {
  await client.connect();

  const nodes = JSON.parse(fs.readFileSync("nodes.json"));
  const edges = JSON.parse(fs.readFileSync("edges.json"));

  console.log("Inserting nodes...");

  for (let n of nodes) {
    await client.query(
      `INSERT INTO nodes (id, geom)
       VALUES ($1, ST_SetSRID(ST_MakePoint($2,$3),4326))`,
      [n.id, n.lng, n.lat]
    );
  }

  console.log("Inserting edges...");

  for (let e of edges) {
    await client.query(
      `INSERT INTO edges (source, target, distance, geom)
       VALUES ($1,$2,$3,
       ST_SetSRID(ST_MakeLine(
         ST_MakePoint($4,$5),
         ST_MakePoint($6,$7)
       ),4326))`,
      [e.source, e.target, e.distance, e.lng1, e.lat1, e.lng2, e.lat2]
    );
  }

  console.log("Done");
  client.end();
}

insert();