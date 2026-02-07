import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartColumn, faChartPie } from "@fortawesome/free-solid-svg-icons";

import React from "react";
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
import "../css/LaggingIncident.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

// const GaugeCard = ({ title, value }) => {
//   const data = {
//     labels: ["Progress", "Remaining"],
//     datasets: [
//       {
//         data: [value, 100 - value],
//         backgroundColor: ["#AFCB8A", "#E6E6E6"],
//         borderWidth: 0,
//       },
//     ],
//   };
// };

const barOptions = {
  rotation: -90,
  circumference: 180,
  cutout: "70%",
  maintainAspectRatio: false,
  scales: {
    y: {
      min: 0,
      max: 100,
      ticks: {
        stepSize: 20, // 0,20,40,60,80,100
      },
    },
  },
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false },
  },
};

// const donutOptions = {
//   responsive: true,
//   maintainAspectRatio: false,
//   cutout: "65%",
//   plugins: { legend: { position: "right" } },
// };

/* ---------- DATA ---------- */
// const iraStatusData = {
//   labels: ["Pending", "Inprogress", "Completed"],
//   datasets: [
//     {
//       data: [58, 58, 65],
//       backgroundColor: ["#7B8CFB", "#6AD095", "#FFC233"],
//     },
//   ],
// };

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

const iraStatusData = createBarData(
  ["Pending", "Inprogress", "Completed"],
  [58, 58, 65],
  ["#7B8CFB", "#6AD095", "#FFC233"]
);

// const injuryData = {
//   labels: [
//     "Barrier 1",
//     "Barrier 2",
//     "Barrier 3",
//     "Barrier 4",
//     "Barrier 5",
//     "Barrier 6",
//     "Barrier 7",
//   ],
//   datasets: [
//     {
//       data: [3, 4, 4, 5, 4, 4, 5],
//       backgroundColor: [
//         "#FF8A80",
//         "#4D96FF",
//         "#9C89FF",
//         "#00D2FF",
//         "#6C83FF",
//         "#6AD095",
//         "#FFB347",
//       ],
//     },
//   ],
// };

//funnel
const iraIncidentData = [
  {
    label: "FA (Fatal)",
    value: 8,
    description:
      "The top of the triangle, representing the most severe and rare events.",
    color: "#5B5BD6",
  },
  {
    label: "TRA (Transport Road Accident)",
    value: 14,
    description:
      "Often results in severe consequences, hence placed high in severity.",
    color: "#7E3FB2",
  },
  {
    label: "MTC (Medical Treatment Case)",
    value: 12,
    description:
      "Injuries that require medical treatment but do not result in lost work time.",
    color: "#C03583",
  },
  {
    label: "LTI (Lost Time Injury)",
    value: 11,
    description:
      "Injuries resulting in an employee being unable to work for a period of time.",
    color: "#E62F6A",
  },
  {
    label: "First Aid",
    value: 21,
    description: "Minor injuries that require only basic first aid.",
    color: "#FB7C37",
  },
  {
    label: "OI (Occupational Illness)",
    value: 11,
    description:
      "Illnesses resulting from workplace conditions with possible long-term impact.",
    color: "#FFB84D",
  },
  {
    label: "Notable",
    value: 10,
    description:
      "Significant but not severe incidents for learning and prevention.",
    color: "#FFD97A",
  },
];

const doughnutOptions = {
  cutout: "65%",
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      labels: {
        usePointStyle: true, // circle dot like your UI
        pointStyle: "circle",
        boxWidth: 4,
        boxHeight: 4,
        padding: 8,
        color: "#c5ced5ff", // Bootstrap text-muted color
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

const riskLevelData = {
  labels: [
    "Barrier 1",
    "Barrier 2",
    "Barrier 3",
    "Barrier 4",
    "Barrier 5",
    "Barrier 6",
    "Barrier 7",
  ],
  datasets: [
    {
      data: [3, 4, 4, 5, 4, 4, 5],
      backgroundColor: [
        "#FF8A80",
        "#4D96FF",
        "#9C89FF",
        "#00D2FF",
        "#6C83FF",
        "#6AD095",
        "#FFB347",
      ],
      borderWidth: 0,
    },
  ],
};

export default function LaggingIncidentSection() {
  return (
    <div className="container-fluid mt-3 lagging-container">
      {/* let pannel */}
      <div className="row g-3 left-panel">
        <div className="top-row">
          <div className="days-card-wrapper h-80">
            {/* Days Since Last Incident */}
            <div className="col-lg-2 col-md-4 col-sm-6 ">
              <div className="analysis-card days-card">
                <div style={{ borderBottom: "1px solid #000000" }}>
                  <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                    Days Since Last Incidence
                  </h6>
                </div>
                <p className="small text-muted mt-3">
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
                      strokeWidth="18"
                    />

                    {/* Value Arc */}
                    <path
                      d="M20 100 A80 80 0 0 1 180 100"
                      fill="none"
                      stroke="#B6CF8E"
                      strokeWidth="18"
                      strokeDasharray="251"
                      strokeDashoffset="0"
                    />
                  </svg>

                  <div className="days-value">70</div>
                </div>
              </div>
            </div>
          </div>
          <div className="status-card-wrapper">
            {/* IRA Status */}
            <div className="col-md-8">
              <div className="analysis-card card2">
                <div
                  className="d-flex justify-content-between align-items-center "
                  style={{ borderBottom: "1px solid #000000" }}
                >
                  <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                    IRA Status
                  </h6>
                  <span
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "center",
                    }}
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
                  Unsafe Conditions.
                </p>
                <div className="chart-wrapper">
                  <div className="chart-area">
                    <Bar
                      data={iraStatusData}
                      options={barOptions}
                      style={{ height: "230px" }}
                    />
                  </div>

                  <AutoLegend chartData={iraStatusData} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div classname="full-width">
          {/* Injury Body Parts */}
          <div className="injury-body">
            <div className="analysis-card">
              <div
                className="d-flex justify-content-between align-items-center"
                style={{ borderBottom: "1px solid #000000" }}
              >
                <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                  Injury Body Parts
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
                This chart shows how incidents are distributed by type and
                frequency.
              </p>
              <div
                className="d-flex justify-content-center align-items-center mb-2"
                style={{ height: "300px" }}
              >
                <Doughnut data={riskLevelData} options={doughnutOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE – FUNNEL */}
      <div className="row g-3">
        <div className="right-panel">
          <div className="analysis-card ira-card">
            <div style={{ borderBottom: "1px solid #000000" }}>
              <h6 className=" fw-semibold" style={{ color: "#f3702a" }}>
                IRA Incident Type
              </h6>
            </div>
            <p className="small text-muted mt-3">
              This chart tracks the number and proportion of Unsafe Acts and
              Unsafe Conditions linked to the selected activity.
            </p>

            <div className="ira-layout">
              {/* Funnel */}
              <div className="ira-funnel">
                {iraIncidentData.map((item, index) => (
                  <div
                    key={index}
                    className="funnel-step"
                    style={{
                      backgroundColor: item.color,
                      width: `${100 - index * 8}%`,
                    }}
                  >
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="ira-details">
                {iraIncidentData.map((item, index) => (
                  <div key={index} className="ira-item">
                    <span className="dot"></span>
                    <div>
                      <strong>
                        {item.label} - {item.value}
                      </strong>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
