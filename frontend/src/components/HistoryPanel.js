import React from "react";

function HistoryPanel({ history }) {
  return (
    <div className="history-panel">

      <h3>📜 Analysis History</h3>

      {history.length === 0 ? (
        <p>No analysis history yet.</p>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            className="history-card"
          >
            <h4>
              Analysis #{history.length - index}
            </h4>

            <p>
              <strong>Transcript:</strong>
            </p>

            <p>{item.transcript}</p>

            <p>
              <strong>Grammar:</strong>{" "}
              {item.grammarScore}%
            </p>

            <p>
              <strong>Communication:</strong>{" "}
              {item.communicationScore}%
            </p>

            <p>
              <strong>Confidence:</strong>{" "}
              {item.confidenceScore}%
            </p>

          </div>
        ))
      )}

    </div>
  );
}

export default HistoryPanel;