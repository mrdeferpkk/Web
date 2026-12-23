import "dotenv/config";
import mongoose from "mongoose";
import fs from "node:fs";
import { connectDatabase } from "../src/config/database.js";
import Sensor from "../src/models/sensor.model.js";

const data = JSON.parse(fs.readFileSync(new URL("../data/sensors.json", import.meta.url), "utf8"));

async function seed() {
  await connectDatabase();
  await Sensor.deleteMany({ name: { $in: data.map((item) => item.name) } });
  await Sensor.insertMany(data);
  console.log(`Inserted ${data.length} demo sensors`);
}

seed()
  .catch((error) => {
    console.error("Seed failed:", error.name, error.codeName || error.code || "");
    if (error.message) console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
