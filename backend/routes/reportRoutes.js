const express = require("express");
const PDFDocument = require("pdfkit");

const router = express.Router();

router.post("/download", (req, res) => {
  const {
    transcript,
    correctedText,
    grammarScore,
    communicationScore,
    confidenceScore,
    suggestions,
  } = req.body;

  const doc = new PDFDocument();

  res.setHeader(
    "Content-Type",
    "application/pdf"
  );

  res.setHeader(
    "Content-Disposition",
    "attachment; filename=AI_Report.pdf"
  );

  doc.pipe(res);

  doc.fontSize(22)
     .text("AI Voice Analyzer Report");

  doc.moveDown();

  doc.fontSize(14)
     .text(`Grammar Score: ${grammarScore}%`);

  doc.text(
    `Communication Score: ${communicationScore}%`
  );

  doc.text(
    `Confidence Score: ${confidenceScore}%`
  );

  doc.moveDown();

  doc.fontSize(16)
     .text("Original Transcript");

  doc.fontSize(12)
     .text(transcript);

  doc.moveDown();

  doc.fontSize(16)
     .text("Corrected Text");

  doc.fontSize(12)
     .text(correctedText);

  doc.moveDown();

  doc.fontSize(16)
     .text("Suggestions");

  suggestions?.forEach((item) => {
    doc.text(`• ${item}`);
  });

  doc.end();
});

module.exports = router;