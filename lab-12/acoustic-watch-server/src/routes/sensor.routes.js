import { Router } from "express";
import * as sensors from "../controllers/sensor.controller.js";
import * as statistics from "../controllers/statistics.controller.js";

const router = Router();

router.get("/statistics", statistics.summary);
router.get("/statistics/summary", statistics.summary);
router.get("/statistics/by-location", statistics.byLocation);
router.get("/statistics/by-status", statistics.byStatus);
router.get("/statistics/low-battery", statistics.lowBattery);
router.get("/statistics/top-noise", statistics.topNoise);
router.get("/search", statistics.search);
router.get("/", sensors.list);
router.get("/:id", sensors.get);
router.post("/", sensors.create);
router.put("/:id", sensors.update);
router.patch("/:id", sensors.update);
router.delete("/:id", sensors.remove);

export default router;
