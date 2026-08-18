require("dotenv").config();
const express = require("express");
const cors = require("cors");

const audioRoutes = require("./routes/audioRoutes");
const reportRoutes = require("./routes/reportRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/report", reportRoutes);
app.use("/api/audio", audioRoutes);
const analysisRoutes = require(
  "./routes/analysisRoutes"
);

app.use(
  "/api/analyze",
  analysisRoutes
);

app.get("/", (req, res) => {
  res.json({
    message: "AI Voice Analyzer Backend Running",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});