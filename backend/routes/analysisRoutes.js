const express = require("express");
const fs = require("fs");
const path = require("path");

const { analyzeTranscript } =
  require("../services/ollamaService");

const router = express.Router();

router.post("/", async (req, res) => {
  try {

    const { transcript } = req.body;

    const result =
      await analyzeTranscript(transcript);

    // Create report object
    const reportData = {
      date: new Date(),
      transcript,
      analysis: result,
    };

    // Ensure reports folder exists
    const reportsDir = path.join(
      __dirname,
      "../reports"
    );

    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, {
        recursive: true,
      });
    }

    const fileName =
      `report-${Date.now()}.json`;

    console.log("Saving report...");

    fs.writeFileSync(
      path.join(reportsDir, fileName),
      JSON.stringify(
        reportData,
        null,
        2
      )
    );

    console.log(
      "Report saved:",
      fileName
    );

    res.json({
      success: true,
      analysis: result,
    });

  } catch (error) {

    console.error(
      "Analysis Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Analysis failed",
    });

  }
});

module.exports = router;