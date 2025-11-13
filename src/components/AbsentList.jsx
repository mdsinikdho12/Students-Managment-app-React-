import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";
import PresentStudentList from "./PresentStudentList";

function AbsentList() {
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
    <div className="absent-list">
      <h2 className="text-2xl text-center text-white font-medium">
        Absent Student
      </h2>
      <ul>
        {contextData.allStudents
          .filter((item) => item.isPresent === false)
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

export default AbsentList;
