import React from "react";

function QuickActions({ analysisData }) {

  const shareReport = () => {

    const report = `
AI Voice Analyzer Report

Grammar Score: ${analysisData.grammarScore}%
Communication Score: ${analysisData.communicationScore}%
Confidence Score: ${analysisData.confidenceScore}%

Transcript:
${analysisData.transcript}

Corrected Text:
${analysisData.correctedText}
`;

    navigator.clipboard.writeText(report);

    alert(
      "Report copied successfully. Paste into Gmail, WhatsApp or LinkedIn."
    );
  };

  return (
    <div className="quick-actions">

      <h3>⚡ Quick Actions</h3>

      <button
        className="action-btn"
        onClick={shareReport}
      >
        📤 Share Report
      </button>

      <button
        className="action-btn"
        onClick={() =>
          window.location.reload()
        }
      >
        🔄 Reset Dashboard
      </button>

    </div>
  );
}

export default QuickActions;