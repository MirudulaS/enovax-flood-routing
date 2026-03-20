const express = require("express");
const cors = require("cors");

const buildGraph = require("./services/graph");
const route = require("./routes/route");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", route);

// Root check
app.get("/", (req, res) => {
  res.send("Backend running");
});

// 🔥 BUILD GRAPH ONCE (CORRECT VERSION)
async function startServer() {
  try {
    console.log("⏳ Building graph... (only once)");

    const { graph, coords } = await buildGraph(); // ✅ FIXED

    global.graph = graph;   // adjacency list
    global.coords = coords; // coordinates for heuristic

    console.log("✅ Graph ready");
    console.log("📊 Nodes:", Object.keys(graph).length);

    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });

  } catch (err) {
    console.error("❌ Error starting server:", err);
  }
}

// start server
startServer(); 