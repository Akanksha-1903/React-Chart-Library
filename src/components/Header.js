import React from "react";

import "../css/Header.css"
import clideLogo from "../images/clidelogo.jpeg";

export default function Header() {
  return (
    <nav
  className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4"
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    margin: "2px",
    padding: "10px",
    backgroundColor: "#ebb896ff"
  }}
>
  {/* Left Logo */}
  <div className="d-flex align-items-center" >
    <img src={clideLogo} alt="Clide Logo" className="logo" style={{width: "50px", height: "50px"}}/>
  </div>

  {/* Center Menu */}
  <ul
    className="navbar-nav d-flex flex-row gap-4"
    style={{ display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%" }}
  >
    <li className="nav-item">Dashboard</li>
    <li className="nav-item active-menu">Safety Mgmt.</li>
    <li className="nav-item">Compliance</li>
    <li className="nav-item">Analysis</li>
    <li className="nav-item">Engagement</li>
    <li className="nav-item">Documents</li>
    <li className="nav-item">Goals/Tasks</li>
    <li className="nav-item">Competency</li>
    <li className="nav-item">Voice</li>
  </ul>

  {/* Right Empty Space (future icons / profile) */}
  <div style={{ width: "120px" }}></div>
</nav>
      
      

  );
}