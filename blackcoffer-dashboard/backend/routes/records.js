const express = require("express");
const router = express.Router();
const { findRecords, distinctValues } = require("../dataStore");

const FILTER_FIELDS = ["end_year", "topic", "sector", "region", "pestle", "source", "country"];

// GET /api/records?end_year=&topic=&sector=&region=&pestle=&source=&country=
router.get("/", async (req, res) => {
  try {
    const filter = {};
    FILTER_FIELDS.forEach((field) => {
      if (req.query[field]) filter[field] = req.query[field];
    });

    const records = await findRecords(filter);
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch records" });
  }
});

// GET /api/records/filters -> distinct values for every filter field,
// used to populate the dropdowns in the dashboard sidebar
router.get("/filters", async (req, res) => {
  try {
    const result = {};
    for (const field of FILTER_FIELDS) {
      const values = await distinctValues(field);
      result[field] = values.filter(Boolean).sort();
    }
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch filter options" });
  }
});

// GET /api/records/stats -> quick aggregate numbers for the KPI strip
router.get("/stats", async (req, res) => {
  try {
    const filter = {};
    FILTER_FIELDS.forEach((field) => {
      if (req.query[field]) filter[field] = req.query[field];
    });

    const records = await findRecords(filter);
    const avg = (key) =>
      records.length
        ? Number((records.reduce((sum, r) => sum + (Number(r[key]) || 0), 0) / records.length).toFixed(2))
        : 0;

    res.json({
      total: records.length,
      avgIntensity: avg("intensity"),
      avgLikelihood: avg("likelihood"),
      avgRelevance: avg("relevance"),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to compute stats" });
  }
});

module.exports = router;
