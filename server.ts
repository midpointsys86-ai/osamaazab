import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser for API requests
  app.use(express.json({ limit: "25mb" }));

  // Persistent storage directory for site data
  const dataDir = path.join(process.cwd(), "data");
  const dataFilePath = path.join(dataDir, "site-data.json");

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API Route: Get Global Site Data (accessible by all devices instantly)
  app.get("/api/site-data", (req, res) => {
    try {
      if (fs.existsSync(dataFilePath)) {
        const raw = fs.readFileSync(dataFilePath, "utf-8");
        const parsed = JSON.parse(raw);
        return res.json({ success: true, data: parsed });
      }
      return res.json({ success: true, data: null });
    } catch (error) {
      console.error("Error reading server site-data:", error);
      return res.status(500).json({ success: false, error: "Failed to read site data" });
    }
  });

  // API Route: Save Global Site Data (called by Admin CMS on save)
  app.post("/api/site-data", (req, res) => {
    try {
      const payload = req.body;
      if (!payload) {
        return res.status(400).json({ success: false, error: "Missing payload" });
      }
      fs.writeFileSync(dataFilePath, JSON.stringify(payload, null, 2), "utf-8");
      return res.json({ success: true, message: "Saved successfully to server storage" });
    } catch (error) {
      console.error("Error writing server site-data:", error);
      return res.status(500).json({ success: false, error: "Failed to save site data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Osama Azab Official Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
