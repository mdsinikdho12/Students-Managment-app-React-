import React from "react";
import Allstudents from "./Allstudents";
import PresentList from "./PresentList";
import AbsentList from "./AbsentList";

function StudentSection() {
  return (
    <div className="student-section">
      <Allstudents />
      <PresentList />
      <AbsentList />
    </div>
  );
}

export default StudentSection;
