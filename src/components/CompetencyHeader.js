import React from "react";
import "../css/CompetencyHeader.css";

export default function CompetencyHeader() {
  return (
    <div className="competency-wrapper">
      <div className="competency-header">
        <span className="competency-title">Competency Building</span>

        <button className="dropdown-btn">
          ▼
        </button>
      </div>
    </div>
  );
}