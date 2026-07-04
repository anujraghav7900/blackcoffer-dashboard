// Small abstraction so the API routes don't care whether data is coming
// from MongoDB (the real requirement for submission) or straight from the
// local JSON file (USE_LOCAL_JSON=true, handy for quick local testing
// without installing/hosting Mongo).

const fs = require("fs");
const path = require("path");
const Record = require("./models/Record");

const USE_LOCAL_JSON = process.env.USE_LOCAL_JSON === "true";

let localData = null;
function loadLocalData() {
  if (!localData) {
    const raw = fs.readFileSync(path.join(__dirname, "data", "jsondata.json"), "utf-8");
    localData = JSON.parse(raw);
  }
  return localData;
}

function matchesFilter(record, filter) {
  return Object.entries(filter).every(([key, value]) => {
    if (key === "end_year") {
      return Number(record[key]) === Number(value);
    }

    return (
      String(record[key]).trim().toLowerCase() ===
      String(value).trim().toLowerCase()
    );
  });
}
async function findRecords(filter) {
  if (USE_LOCAL_JSON) {
    return loadLocalData().filter((r) => matchesFilter(r, filter));
  }
  return Record.find(filter).lean();
}

async function distinctValues(field) {
  if (USE_LOCAL_JSON) {
    const values = new Set(loadLocalData().map((r) => r[field]).filter(Boolean));
    return Array.from(values);
  }
  return Record.distinct(field);
}

module.exports = { findRecords, distinctValues, USE_LOCAL_JSON };
