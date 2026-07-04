require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Record = require("./models/Record");

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected. Importing data...");

  const raw = fs.readFileSync(path.join(__dirname, "data", "jsondata.json"), "utf-8");
  const data = JSON.parse(raw);

  await Record.deleteMany({});
  await Record.insertMany(data);

  console.log(`Imported ${data.length} records into the "records" collection.`);
  await mongoose.connection.close();
}

run().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
