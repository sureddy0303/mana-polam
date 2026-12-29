import React from "react";
import { FarmRoadmap, FarmsAndCrops, QuickActions, TextSize, TodayCard } from "../../components/FarmExtras.jsx";
import BeginnerDashboard from "../../dashboards/BeginnerDashboard.jsx";
import IntermediateDashboard from "../../dashboards/IntermediateDashboard.jsx";
import ExpertDashboard from "../../dashboards/ExpertDashboard.jsx";

/* Home page: each learning level gets its own dashboard layout. */
export default function Dashboard(props) {
  props = { ...props, extra: (
    <>
      <div className="fx-toolbar"><TextSize /></div>
      <TodayCard done={props.done} location={props.farmer?.location} />
      <QuickActions level={props.level} go={props.go} />
      <FarmRoadmap done={props.done} setDone={props.setDone} cropName={props.crop?.name} />
      <FarmsAndCrops farms={props.farms} go={props.go} />
    </>
  ) };
  if (props.level === "expert") return <ExpertDashboard {...props} />;
  if (props.level === "intermediate") return <IntermediateDashboard {...props} />;
  return <BeginnerDashboard {...props} />;
}
