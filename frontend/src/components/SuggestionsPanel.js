import React from "react";

function SuggestionPanel({ suggestions }) {
  return (
    <div className="suggestion-panel">

      <h3>💡 AI Suggestions</h3>

      {suggestions.length > 0 ? (
        <ul>
          {suggestions.map((item, index) => (
            <li key={index}>
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p>No suggestions available yet.</p>
      )}

    </div>
  );
}

export default SuggestionPanel;