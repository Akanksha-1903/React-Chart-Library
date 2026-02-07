import React from "react";
import { FaChevronDown } from "react-icons/fa";
import "../css/LaggingHeader.css";

const LaggingIndicatorHeader = () => {
  return (
    <div className="container-fluid mt-3">

      {/* Lagging Indicator (Orange Bar) */}
      <div className="lagging-main-header d-flex justify-content-between align-items-center">
        <span>Lagging Indicator</span>
        <button className="icon-btn">
          <FaChevronDown />
        </button>
      </div>

      {/* Incident Reported Analysis */}
      <div className="lagging-sub-header d-flex justify-content-between align-items-center mt-3">
        <span>Incident Reported Analysis (IRA)</span>
        <button className="icon-btn white">
          <FaChevronDown />
        </button>
      </div>

    </div>
  );
};

export default LaggingIndicatorHeader;