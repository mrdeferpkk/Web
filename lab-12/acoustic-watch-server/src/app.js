import express from "express";
import routes from "./routes/sensor.routes.js";

const app = express();
app.use(express.json({ limit: "32kb" }));

app.get("/", (req, res) => res.json({ service: "Acoustic Guard" }));
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/sensors", routes);
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ error: err.message });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error(err.name);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
