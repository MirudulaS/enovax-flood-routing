const express = require("express");
const router = express.Router();
const pool = require("../db/db");
const buildGraph = require("../services/graph");
const aStar = require("../services/aStar");

router.post("/nearest", async (req, res) => {
  const { lng, lat } = req.body;

  const result = await pool.query(
    `SELECT id,
     ST_X(geom) as lng,
     ST_Y(geom) as lat
     FROM nodes
     ORDER BY geom <-> ST_SetSRID(ST_MakePoint($1,$2),4326)
     LIMIT 1`,
    [lng, lat]
  );

  res.json(result.rows[0]);
});

router.post("/route", async (req, res) => {
  const { source, destination } = req.body;

//   const graph = await buildGraph();
    const path = aStar(global.graph, source, destination);

//   const path = aStar(graph, source, destination);

  res.json(path);
});

module.exports = router;