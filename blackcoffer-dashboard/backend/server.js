require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const recordsRouter = require("./routes/records");
const { USE_LOCAL_JSON } = require("./dataStore");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/records", recordsRouter);

app.get("/", (req, res) => {
  res.send("Blackcoffer Dashboard API is running.");
});

const PORT = process.env.PORT || 5000;

function startServer() {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

if (USE_LOCAL_JSON) {
  console.log("USE_LOCAL_JSON=true -> skipping MongoDB, serving data/jsondata.json directly.");
  startServer();
} else {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("MongoDB connected");
      startServer();
    })
    .catch((err) => {
      console.error("MongoDB connection error:", err.message);
      process.exit(1);
    });
}
