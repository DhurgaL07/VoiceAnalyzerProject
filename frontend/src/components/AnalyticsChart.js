import React from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function AnalyticsChart({
  grammarScore,
  communicationScore,
  confidenceScore,
}) {

  const data = {
    labels: [
      "Grammar",
      "Communication",
      "Confidence",
    ],

    datasets: [
      {
        label: "AI Scores",
        data: [
          grammarScore,
          communicationScore,
          confidenceScore,
        ],
      },
    ],
  };

  return (
    <div style={{ height: "350px" }}>
      <Bar data={data} />
    </div>
  );
}

export default AnalyticsChart;
