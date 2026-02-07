import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../css/LeadingIndicatorSection.css";

const LeadingIndicatorSection = () => {
  const [open, setOpen] = useState(true);
  //const [showMenu, setShowMenu] = useState(false);
  // const [activeSection, setActiveSection] = useState("uauc");

  return (
    <div className="leading-wrapper">
      {/* ORANGE HEADER */}
      <div className="leading-header">
        <span>Leading Indicator</span>

        <button className="toggle-btn" onClick={() => setOpen(!open)}>
          {open ? <FaChevronUp /> : <FaChevronDown />}
        </button>
      </div>

      {/* WHITE SUB HEADER */}
      {open && (
        <div className="leading-subheader">
          <span>UAUC (Unsafe Act and Unsafe) Status</span>

          
          <button className="toggle-btn white" onClick={() => setOpen(!open)}>
            <FaChevronDown />
          </button>
        </div>
      )}
    </div>
  );
};

export default LeadingIndicatorSection;
