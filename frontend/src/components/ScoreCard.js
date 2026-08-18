import React from "react";

function ScoreCard({
  title,
  score,
  icon,
  color,
  subtitle,
}) {
  return (
    <div className="score-card">
      <div className="score-top">
        <div
          className="score-icon"
          style={{
            background: color,
          }}
        >
          {icon}
        </div>

        <div>
          <h4>{title}</h4>
          <h2>{score}%</h2>
          <span>{subtitle}</span>
        </div>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${score}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );
}

export default ScoreCard;