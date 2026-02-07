import React from "react";

//import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const GaugeCard = ({ title }) => {
  

  const percentage = 70;
  const totalLength = 251;
  const offset = totalLength * (1 - percentage / 100);

  return (
    <div className="card shadow-sm text-center p-3">
      <h6 className="fw-semibold mb-2 title">{title}</h6>

      <div className="days-gauge">
        <svg viewBox="0 0 200 110" className="gauge-svg">
          {/* Background Arc */}
          <path
            d="M20 100 A80 80 0 0 1 180 100"
            fill="none"
            stroke="#E6E6E6"
            strokeWidth="25"
          />

          {/* Value Arc */}
          <path
            d="M20 100 A80 80 0 0 1 180 100"
            fill="none"
            stroke="#B6CF8E"
            strokeWidth="25"
            //strokeDasharray="251"
            //strokeDashoffset="0"
            strokeDasharray={totalLength}
            strokeDashoffset={offset}
            //strokeLinecap="round"
          />
        </svg>
        <div className="days-value">{percentage}</div>
      </div>
    </div>
  );
};

export default GaugeCard;
