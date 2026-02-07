import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartColumn, faChartPie } from "@fortawesome/free-solid-svg-icons";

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
import "../css/AnalysisSection.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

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
  labels: ["UA Actual", "UA Target"],
  datasets: [
    {
      label: "Count",
      data: [58, 65],
      backgroundColor: ["#7B8CFB", "#FFC233"],
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false, // 👈 THIS removes "Count"
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      max: 100,
      ticks: {
        stepSize: 20, // ✅ 0,20,40,60,80,100
        font: { size: 11 },
      },
    },
    x: {
      ticks: { font: { size: 11 } },
    },
  },
};

const createBarData = (labels, values, colors) => ({
  labels,
  datasets: [
    {
      label: "Count",
      data: values,
      backgroundColor: colors,
    },
  ],
});

const nmStatusData = createBarData(
  ["Pending", "Inprogress", "Completed"],
  [58, 58, 65],
  ["#7B8CFB", "#108340ff", "#FFC233"]
);

const riskLevelBarData = createBarData(
  ["Extreme", "High", "Medium", "Low"],
  [56, 65, 78, 82],
  ["#FF4D4F", "#FFB347", "#4DA3FF", "#7ED321"]
);

export default function NearMissAnalysis() {
  return (
    <div className="container-fluid mt-3">
      <div className="row g-3">
        {/* NM Status */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                NM Status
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
            <div className="chart-wrapper">
              <div className="chart-area">
                <Bar data={nmStatusData} options={options} />
              </div>

              <AutoLegend chartData={nmStatusData} />
            </div>
          </div>
        </div>

        {/* Risk Level */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                Risk Level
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
            <div className="chart-wrapper">
              <div className="chart-area">
                <Bar data={riskLevelBarData} options={options} />
              </div>

              <AutoLegend chartData={riskLevelBarData} />
            </div>
          </div>
        </div>

        {/* Unsafe Act / Condition */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                Unsafe Act / Condition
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

        {/* UA/UC Severity Graph */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                UA/UC Severity Graph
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
