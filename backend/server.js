const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });
const app = express();
app.use(express.json());
app.use(cors());

app.get("/health", (_req, res) => {
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({ status: ready ? "ok" : "unavailable" });
});

app.use("/api/restaurants", require("./routes/restaurantRoutes"));
app.use("/api/nightlife", require("./routes/nightLifeRoutes"));
app.use("/api/diningout", require("./routes/diningOutRoutes"));

async function start() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is required.");
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  const port = Number(process.env.PORT || 5000);
  const host = process.env.HOST || "127.0.0.1";
  app.listen(port, host, () => console.log(`Server running at http://${host}:${port}`));
}

if (require.main === module) {
  start().catch(() => {
    console.error("API startup failed. Check the database connection and configuration.");
    process.exit(1);
  });
}

module.exports = app;
