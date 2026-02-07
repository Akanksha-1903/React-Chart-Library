import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartColumn, faChartPie } from "@fortawesome/free-solid-svg-icons";

import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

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

const doughnutOptions = {
  cutout: "65%",
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      labels: {
        usePointStyle: true, // circle dot like your UI
        pointStyle: "circle",
        boxWidth: 6,
        boxHeight: 6,
        padding: 12,
        color: "#6c757d", // Bootstrap text-muted color
        font: {
          size: 12,
        },
        // ✅ dataset-based text
        generateLabels: (chart) => {
          const data = chart.data;
          const dataset = data.datasets[0];

          return data.labels.map((label, index) => ({
            text: `${label} (${dataset.data[index]})`,
            fillStyle: dataset.backgroundColor[index],
            strokeStyle: dataset.backgroundColor[index],
            hidden: false,
            index,
          }));
        },
      },
    },
  },
};

const centerTextPlugin = {
  id: "centerText",
  afterDraw(chart) {
    if (chart.config.type !== "doughnut") return;
    const { ctx } = chart;
    const dataset = chart.data.datasets[0];

    const total = dataset.data.reduce((a, b) => a + b, 0);

    const centerX = chart.getDatasetMeta(0).data[0].x;
    const centerY = chart.getDatasetMeta(0).data[0].y;

    ctx.save();
    ctx.font = "bold 18px Arial";
    ctx.fillStyle = "#000";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(total, centerX, centerY);
    ctx.restore();
  },
};

ChartJS.register(centerTextPlugin);

const UAUCOverallStatus = () => {
  const [open, setOpen] = useState(false);

  /* ---------- Chart 1: UA / UC Status ---------- */
  const uaUcStatusData = {
    labels: ["Open", "Resolve"],
    datasets: [
      {
        label: "Count",
        data: [55, 65],
        backgroundColor: ["#7A8CFF", "#FFBE3D"],
      },
    ],
  };

  /* ---------- Chart 2: UAUC Risk Level ---------- */
  const riskLevelData = {
    labels: ["Extreme", "High", "Medium", "Low"],
    datasets: [
      {
        data: [28, 50, 62, 10],
        backgroundColor: ["#00CFE8", "#FF9F43", "#28C76F", "#7367F0"],
        borderWidth: 0,
      },
    ],
  };

  /* ---------- Chart 3: UA vs UC Reported ---------- */
  const uaVsUcData = {
    labels: ["Unsafe Act", "Unsafe Condition"],
    datasets: [
      {
        label: "Count",
        data: [55, 65],
        backgroundColor: ["#7A8CFF", "#FFBE3D"],
      },
    ],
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
      },
    },
  };

  return (
    <div className="container-fluid mt-4">
      <h5 className="fw-bold mb-3 " style={{ color: "#f3702a" }}>
        UAUC - Overall Status
      </h5>

      <div className="row g-3">
        {/* UA / UC Status */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center "
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                UA / UC Status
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
            <Bar data={uaUcStatusData} options={barOptions} />
            <AutoLegend chartData={uaVsUcData} />
          </div>
        </div>

        {/* UAUC Risk Level */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 ">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                UAUC Risk Level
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

            <div
              className="d-flex justify-content-center align-items-center"
              style={{ height: "220px" }}
            >
              <Doughnut data={riskLevelData} options={doughnutOptions} />
            </div>
          </div>
        </div>

        {/* UA vs UC Reported */}
        <div className="col-md-3">
          <div className="card shadow-lg p-3 h-100">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ borderBottom: "1px solid #000000" }}
            >
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                UA vs UC Reported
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
            <Bar data={uaVsUcData} options={barOptions} />
            <AutoLegend chartData={uaVsUcData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UAUCOverallStatus;
