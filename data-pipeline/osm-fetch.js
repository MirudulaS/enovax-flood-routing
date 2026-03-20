const axios = require("axios");
const fs = require("fs");

async function fetchOSM() {
  const query = `
  [out:json];
  way["highway"](13.0,80.1,13.2,80.3);
  (._;>;);
  out body;
  `;

  const res = await axios.post(
    "https://overpass-api.de/api/interpreter",
    query
  );

  fs.writeFileSync("chennai.json", JSON.stringify(res.data));
  console.log("OSM data saved");
}

fetchOSM();