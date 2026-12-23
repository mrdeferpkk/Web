import "dotenv/config";
import fs from "node:fs";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import Sensor from "./models/sensor.model.js";

const data = JSON.parse(fs.readFileSync(new URL("../data/sensors.json", import.meta.url), "utf8"));

async function start() {
  await connectDatabase();

  if (process.env.SEED_ON_START === "true") {
    await Sensor.deleteMany({ name: { $in: data.map((item) => item.name) } });
    await Sensor.insertMany(data);
    console.log(`Inserted ${data.length} demo sensors`);
  }

  const port = process.env.PORT || 3000;
  app.listen(port, "0.0.0.0", () => {
    console.log(`HTTP port ${port}`);
  });
}

start().catch((error) => {
  console.error("Startup failed:", error.name);
  process.exit(1);
});
