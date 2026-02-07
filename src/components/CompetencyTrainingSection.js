import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartColumn, faChartPie } from "@fortawesome/free-solid-svg-icons";

import React from "react";
import { Bar } from "react-chartjs-2";
import "../css/CompetencyTrainingSection.css";

const AutoLegend = ({ chartData }) => {
  const { labels, datasets } = chartData;
  const values = datasets[0].data;
  const colors = datasets[0].backgroundColor;

  return (
    <div className="d-flex flex-wrap justify-content-center gap-3 mt-2">
      {labels.map((label, index) => (
        <div key={index} className="d-flex align-items-center gap-1">
          <span
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: colors[index],
              borderRadius: "50%",
              display: "inline-block",
            }}
          />
          <small className="text-muted">
            {label} ({values[index]})
          </small>
        </div>
      ))}
    </div>
  );
};

const barOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
  },
  scales: {
    y: {
      beginAtZero: true,
      max: 100,
      ticks: {
        stepSize: 20, // 👈 this creates 0,20,40,60,80,100
      },
    },
  },
};

const barData = {
  labels: ["Employee", "Contractor"],
  datasets: [
    {
      label: "Count",
      data: [58, 65],
      backgroundColor: ["#7B8CFB", "#FFC233"],
    },
  ],
};

const percentage = 70;
const totalLength = 251;
const offset = totalLength * (1 - percentage / 100);

export default function CompetencyTrainingSection() {
  return (
    <div className="container-fluid">
      <div className="row g-3 align-items-stretch">
        {/* Card 1 – Total Training Hours */}
        <div className="col-xl-2 col-lg-3 col-md-6">
          <div className="card shadow-lg p-3 h-100">
            <h6 className="card-title" style={{ color: "#f3702a" }}>
              Days Since Last Incidence
            </h6>

            <p className="card-desc">
              This chart tracks the number and proportion of Unsafe Acts and
              Unsafe Conditions linked to the selected activity.
            </p>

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
        </div>

        {/* Card 2 – Training Conducted For */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                Training Conducted For
              </h6>
              <span
                style={{ display: "flex", gap: "8px", alignItems: "center" }}
              >
                <FontAwesomeIcon
                  icon={faChartColumn}
                  style={{ backgroundColor: "#f3702a", color: "white" }}
                />
                <FontAwesomeIcon
                  icon={faChartPie}
                  style={{
                    backgroundColor: "#867d7dff",
                    color: "white",
                    fontSize: "12px",
                    padding: "3px",
                  }}
                />
              </span>
            </div>
            <p className="small text-muted mt-3">
              This chart tracks the number and proportion of Unsafe Acts and
              Unsafe Conditions linked to the selected activity.
            </p>
            <Bar data={barData} options={barOptions} />
            <AutoLegend chartData={barData} />
          </div>
        </div>

        {/* Card 3 – TBT Conducted For */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                TBT Conducted For
              </h6>
              <span
                style={{ display: "flex", gap: "8px", alignItems: "center" }}
              >
                <FontAwesomeIcon
                  icon={faChartColumn}
                  style={{ backgroundColor: "#f3702a", color: "white" }}
                />
                <FontAwesomeIcon
                  icon={faChartPie}
                  style={{
                    backgroundColor: "#867d7dff",
                    color: "white",
                    fontSize: "12px",
                    padding: "3px",
                  }}
                />
              </span>
            </div>
            <p className="small text-muted mt-3">
              This chart tracks the number and proportion of Unsafe Acts and
              Unsafe Conditions linked to the selected activity.
            </p>
            <Bar data={barData} options={barOptions} />
            <AutoLegend chartData={barData} />
          </div>
        </div>
      </div>
    </div>
  );
}
