import React from "react";
import GaugeCard from "./GaugeCard";
import "../css/GaugeCard.css"

const KpiGaugeSection = () => {
  return (
    <div className="container-fluid mt-4">
      <div className="row gx-3">
        <div className="col-lg-2 col-md-4 col-sm-6 ">
          <GaugeCard title="UA / UC Reported" />
        </div>
        <div className="col-lg-2 col-md-4 col-sm-6 ">
          <GaugeCard title="NM Reported"  />
        </div>
        <div className="col-lg-2 col-md-4 col-sm-6 ">
          <GaugeCard title="Incident Reported"  />
        </div>
        <div className="col-lg-2 col-md-4 col-sm-6 ">
          <GaugeCard title="GA Reported"  />
        </div>
        <div className="col-lg-2 col-md-4 col-sm-6 ">
          <GaugeCard title="Training Conducted"  />
        </div>
        <div className="col-lg-2 col-md-4 col-sm-6 ">
          <GaugeCard title="TBT Conducted"  />
        </div>
      </div>
    </div>
  );
};

export default KpiGaugeSection;