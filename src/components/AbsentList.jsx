import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";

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
      <h2>Absent Student</h2>
      <ul>
        {contextData.allStudents
          .filter((item) => item.isPresent === false)
          .map((student) => (
            <li>
              {" "}
              <span>{student.name}</span>{" "}
              <button onClick={() => ToggoleHandeler(student.id)}>
                Accidentaly Added
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default AbsentList;
