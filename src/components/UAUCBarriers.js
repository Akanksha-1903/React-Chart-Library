import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartColumn, faChartPie } from "@fortawesome/free-solid-svg-icons";
//import { faChartPie } from "@fortawesome/free-regular-svg-icons";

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

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const UAUCBarriers = () => {
  const labels = [
    "Barrier 1",
    "Barrier 2",
    "Barrier 3",
    "Barrier 4",
    "Barrier 5",
    "Barrier 6",
    "Barrier 7",
    "Barrier 8",
    "Barrier 9",
  ];

  const dataValues = [65, 65, 65, 65, 65, 65, 65, 65, 65];

  const barColors = [
    "#7A8CFF",
    "#FFC107",
    "#FFC107",
    "#FFC107",
    "#FFC107",
    "#FFC107",
    "#FFC107",
    "#FFC107",
    "#FFC107",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "UA / UC Barriers",
        data: dataValues,
        backgroundColor: barColors,
        barThickness: 60,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 8,

          // ✅ DATA-DRIVEN LEGEND
          generateLabels: (chart) => {
            const dataset = chart.data.datasets[0];

            return chart.data.labels.map((label, index) => ({
              text: `${label} (${dataset.data[index]})`,
              fillStyle: dataset.backgroundColor[index],
              strokeStyle: dataset.backgroundColor[index],
              lineWidth: 0,
              hidden: false,
              index,
            }));
            
          },
          
        },
      },

      // ✅ DATA-DRIVEN TOOLTIP
      tooltip: {
        callbacks: {
          label: (context) => `${context.raw}`,
        },
      },
    },

    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
        },
        grid: {
          borderDash: [4, 4],
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="container-fluid px-0 mt-3">
      <div className="card shadow-lg p-2">
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="fw-semibold mb-0" style={{ color: "#f3702a" }}>
            UA / UC Barriers
          </h6>
          <span style={{ display: "flex", gap: "8px", alignItems: "center" }}>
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

        <hr className="my-2" style={{ borderBottom: "1px solid #ac9d9dff" }} />

        <p className="small text-muted mb-1">
          This chart tracks the number and proportion of Unsafe Acts and Unsafe
          Conditions linked to the selected activity.
        </p>

        <div style={{ height: "300px", width: "100%" }}>
          <Bar data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default UAUCBarriers;
