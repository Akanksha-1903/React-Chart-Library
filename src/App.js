import logo from "./logo.svg";
import "./App.css";

import Header from "./components/Header";
import GaugeCard from "./components/GaugeCard";
import KpiGaugeSection from "./components/KpiGaugeSection";
import LeadingIndicatorSection from "./components/LeadingIndicatorSection";
import UAUCOverallStatus from "./components/UAUCOverallStatus";
import UAUCBarriers from "./components/UAUCBarriers";
import UnsafeActAnalysis from "./components/UnsafeActAnalysis";
import UA_Vs_GA_Header from "./components/UA_VS_GA_Header";
import UAGAnalysis from "./components/UAGAnalysis";
import NearMissHeader from "./components/NearMissHeader";
import NearMissAnalysis from "./components/NearMissAnalysis";
import LaggingIndicatorHeader from "./components/LaggingIndicatorHeader";
import LaggingIncidentSection from "./components/LaggingIncidentSection";
import CompetencyHeader from "./components/CompetencyHeader";
import CompetencyTrainingSection from "./components/CompetencyTrainingSection";
import GoodActCategorySection from "./components/GoodActCategorySection";



export default function App() {
  return (
    <>
      <Header />
      <KpiGaugeSection />
      <LeadingIndicatorSection />
      <UAUCOverallStatus />
      <UAUCBarriers />
      <UnsafeActAnalysis />
      <UA_Vs_GA_Header />
      <UAGAnalysis />
      <NearMissHeader />
      <NearMissAnalysis />
      <LaggingIndicatorHeader />
      <LaggingIncidentSection />
      <CompetencyHeader />
      <CompetencyTrainingSection />
      <GoodActCategorySection />
    </>
  );
}
