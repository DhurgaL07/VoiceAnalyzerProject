const express = require("express");
const multer = require("multer");

const {
  transcribeAudio,
} = require("../services/whisperService");

const {
  analyzeText,
} = require("../services/aiAnalysisService");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
        "-" +
        file.originalname
    );
  },
});

const upload = multer({
  storage,
});

router.post(
  "/upload",
  upload.single("audio"),
  async (req, res) => {
    try {

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message:
            "No audio file uploaded",
        });
      }

      console.log(
        "\n========== NEW AUDIO =========="
      );

      const result =
        await transcribeAudio(
          req.file.path
        );

      console.log(
        "TRANSCRIPT:"
      );
      console.log(
        result.transcript
      );

      const analysis =
        await analyzeText(
          result.transcript
        );

      console.log(
        "ANALYSIS RESULT:"
      );
      console.log(
        analysis
      );

      res.json({
        success: true,

        transcript:
          result.transcript,

        language:
          result.language_detected,

        analysis,

        file:
          req.file.filename,
      });

    } catch (error) {

      console.error(
        "UPLOAD ROUTE ERROR:"
      );
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Transcription failed",
      });
    }
  }
);

module.exports = router;