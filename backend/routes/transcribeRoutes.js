const express = require("express");
const multer = require("multer");
const { transcribeAudio } = require("../services/whisperService");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/upload",
  upload.single("audio"),
  async (req, res) => {
    try {
      const result = await transcribeAudio(
        req.file.path
      );

      res.json({
        success: true,
        transcript: result.transcript,
        file: req.file.filename,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Transcription failed",
      });
    }
  }
);

module.exports = router;