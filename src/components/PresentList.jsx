import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";
import PresentStudentList from "./PresentStudentList";

function PresentList() {
  const contextData = useContext(StudentContext);

  const ToggoleHandeler = (studentid) => {
    const newUpdatedStudent = contextData.allStudents.map((item) => {
      if (item.id === studentid) {
        item.isPresent = !item.isPresent;
      }
      return item;
    });
    contextData.setAllStudents(newUpdatedStudent);
  };
  return (
    <div className="present-list">
      <h2 className="text-2xl text-center text-white font-medium">
        Present Students
      </h2>

      <ul>
        {contextData.allStudents
          .filter((item) => item.isPresent === true)
          .map((student) => (
            <PresentStudentList
              key={student.id}
              student={student}
              ToggoleHandeler={ToggoleHandeler}
            />
          ))}
      </ul>
    </div>
  );
}

export default PresentList;
