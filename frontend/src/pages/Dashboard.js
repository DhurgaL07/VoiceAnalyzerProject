
import { useState } from "react";

import VoiceRecorder from "../components/VoiceRecorder";
import ScoreCard from "../components/ScoreCard";
import HistoryPanel from "../components/HistoryPanel";

import "../styles/Dashboard.css";

function Dashboard() {

  const [analysisData, setAnalysisData] = useState({
    transcript: "",
    correctedText: "",
    grammarScore: 0,
    communicationScore: 0,
    confidenceScore: 0,
    suggestions: [],
  });

  const [history, setHistory] = useState([]);

  const handleAnalysisUpdate = (data) => {
    setAnalysisData(data);
    setHistory((prev) => [data, ...prev]);
  };

  const overallScore = Math.round(
    (
      analysisData.grammarScore +
      analysisData.communicationScore +
      analysisData.confidenceScore
    ) / 3
  );

  const downloadReport = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/report/download",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(analysisData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");

      a.href = url;
      a.download = "AI_Report.pdf";

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error(error);
      alert("Failed to download report");
    }
  };

  const shareReport = async () => {

    const reportText = `
AI Voice Analyzer Report

Grammar Score:
${analysisData.grammarScore}%

Communication Score:
${analysisData.communicationScore}%

Confidence Score:
${analysisData.confidenceScore}%

Transcript:
${analysisData.transcript}

Corrected Text:
${analysisData.correctedText}

Suggestions:
${analysisData.suggestions.join(", ")}
`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "AI Voice Analyzer Report",
          text: reportText,
        });
      } else {
        await navigator.clipboard.writeText(reportText);
        alert("Report copied to clipboard");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard-container">

      <div className="hero-banner">
        <div className="hero-content">

          <span style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.16)",
            padding: "7px 15px",
            borderRadius: "20px",
            fontSize: "13px",
            marginBottom: "15px"
          }}>
            ✨ AI POWERED VOICE INTELLIGENCE
          </span>

          <h1>
            🎤 AI Voice Analyzer
          </h1>

          <p>
            Your personal communication coach.
            Analyze your voice, improve your speaking
            skills, and communicate with confidence.
          </p>

          <div className="hero-buttons">
            <button className="hero-btn">
              🚀 Start Your Voice Analysis
            </button>
          </div>

        </div>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
        margin: "25px 0"
      }}>
        <div>
          <h2 style={{ margin: "0 0 5px" }}>
            Your Performance Overview
          </h2>
          <p style={{ margin: 0, color: "#64748b" }}>
            Track your communication progress at a glance.
          </p>
        </div>

        <span style={{
          background: "#dcfce7",
          color: "#15803d",
          padding: "8px 14px",
          borderRadius: "20px",
          fontSize: "13px",
          fontWeight: "600"
        }}>
          ● Analyzer Ready
        </span>
      </div>

      <div className="score-grid">

        <ScoreCard
          title="Grammar Score"
          score={analysisData.grammarScore}
          icon="📖"
          color="#22c55e"
          subtitle="Grammar"
        />

        <ScoreCard
          title="Communication"
          score={analysisData.communicationScore}
          icon="💬"
          color="#06b6d4"
          subtitle="Communication"
        />

        <ScoreCard
          title="Confidence"
          score={analysisData.confidenceScore}
          icon="⚡"
          color="#a855f7"
          subtitle="Confidence"
        />

        <ScoreCard
          title="Overall"
          score={overallScore}
          icon="🏆"
          color="#f59e0b"
          subtitle="Overall"
        />

      </div>

      <div className="dashboard-grid">

        <div className="card">
          <h2>🎙 Voice Recording</h2>

          <VoiceRecorder
            onAnalysisUpdate={handleAnalysisUpdate}
          />
        </div>

        <div className="card">
          <h2>📝 Original Transcript</h2>

          <textarea
            className="transcript-box"
            value={analysisData.transcript}
            readOnly
          />
        </div>

        <div className="card">
          <h2>🤖 Corrected Text</h2>

          <textarea
            className="transcript-box"
            value={analysisData.correctedText}
            readOnly
          />
        </div>

        <div className="card">
          <h2>💡 AI Suggestions</h2>

          <ul>
            {analysisData.suggestions?.length > 0 ? (
              analysisData.suggestions.map((item, index) => (
                <li key={index}>{item}</li>
              ))
            ) : (
              <li>No suggestions yet</li>
            )}
          </ul>
        </div>

        <div className="card full-width">
          <h2>📄 Reports & Sharing</h2>

          <button
            className="action-btn"
            onClick={downloadReport}
          >
            📥 Download Report
          </button>

          <button
            className="action-btn"
            onClick={shareReport}
          >
            📤 Share Report
          </button>
        </div>

        <div className="card full-width">
          <HistoryPanel history={history} />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
