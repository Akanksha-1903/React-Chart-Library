import React from "react";
import { FaChevronDown } from "react-icons/fa";
import "../css/UA_VS_GA_Header.css";

const UAVsGAHeader = () => {
  return (
    <div className="container-fluid mt-5">
      <div className="section-header-card d-flex justify-content-between align-items-center shadow-lg">
        <h6 className="section-title mb-0">
          Unsafe Act Vs Good Act (UA Vs GA) Analysis
        </h6>

        <button className="dropdown-btn">
          <FaChevronDown />
        </button>
      </div>
    </div>
  );
};

export default UAVsGAHeader;
