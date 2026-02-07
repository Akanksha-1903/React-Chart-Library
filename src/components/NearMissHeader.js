import React from "react";
import { FaChevronDown } from "react-icons/fa";
import "../css/SectionHeader.css"

const NearMissHeader = () => {
  return (
    <div className="container-fluid mt-3">
      <div className="section-header-card d-flex justify-content-between align-items-center">
        <h6 className="section-title mb-0">
          Near Miss (NM) Analysis
        </h6>

        <button className="dropdown-btn">
          <FaChevronDown />
        </button>
      </div>
    </div>
  );
};

export default NearMissHeader;