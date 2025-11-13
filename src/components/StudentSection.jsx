import React from "react";
import Allstudents from "./Allstudents";
import PresentList from "./PresentList";
import AbsentList from "./AbsentList";

function StudentSection() {
  return (
    <div className="student-section mt-10 p-4 ">
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <Allstudents />
        <PresentList />
        <AbsentList />
      </div>
    </div>
  );
}

export default StudentSection;
