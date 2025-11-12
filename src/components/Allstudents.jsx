import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";

function Allstudents() {
  const contextData = useContext(StudentContext);

  const DeleteHandler = (id) => {
    const newStudents = contextData.allStudents.filter(
      (item) => item.id !== id
    );
    contextData.setAllStudents(newStudents);
    contextData.setEditMode(false);
  };

  const Editehandler = (studentid) => {
    const toBeEditedStudent = contextData.allStudents.find(
      (item) => item.id === studentid
    );
    contextData.setEditMode(true);
    contextData.setEditableStudent(toBeEditedStudent);
    contextData.setStudentName(contextData.editableStudent.name);
  };

  const presentHandler = (studentid) => {
    const student = contextData.allStudents.find(
      (item) => item.id === studentid
    );
    if (student.isPresent === true) {
      alert("bhi ai to age teke present ase ☹️");
    } else if (student.isPresent === false) {
      alert("ai student  to absent ase 🙄");
    } else if (student.isPresent === undefined) {
      const newStudent = contextData.allStudents.map((item) => {
        if (item.id === studentid) {
          item.isPresent = true;
        }

        return item;
      });

      contextData.setAllStudents(newStudent);
    }
  };

  const AdsentHandler = (studentid) => {
    const student = contextData.allStudents.find(
      (item) => item.id === studentid
    );
    if (student.isPresent === true) {
      alert("bhi ai to age teke present ase ☹️");
    } else if (student.isPresent === false) {
      alert("ai student  to absent ase 🙄");
    } else if (student.isPresent === undefined) {
      const newStudent = contextData.allStudents.map((item) => {
        if (item.id === studentid) {
          item.isPresent = false;
        }

        return item;
      });

      contextData.setAllStudents(newStudent);
    }
  };

  return (
    <div className="all-list">
      <h2>All Students</h2>
      <ul>
        {contextData.allStudents.map((student) => (
          <li key={student.id}>
            <span>{student.name}</span>
            <button onClick={() => Editehandler(student.id)}>Edit</button>
            <button onClick={() => DeleteHandler(student.id)}>Delete</button>
            <button onClick={() => presentHandler(student.id)}>Present</button>
            <button onClick={() => AdsentHandler(student.id)}>Absent</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Allstudents;
