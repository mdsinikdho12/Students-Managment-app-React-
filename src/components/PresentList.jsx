import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";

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
      <h2>Present Students</h2>

      <ul>
        {contextData.allStudents
          .filter((item) => item.isPresent === true)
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

export default PresentList;
