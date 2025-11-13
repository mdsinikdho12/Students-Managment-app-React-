import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";
import SingleStudent from "../components/SingleStudent";
import toast from "react-hot-toast";

function Allstudents() {
  const contextData = useContext(StudentContext);

  const DeleteHandler = (id) => {
    const newStudents = contextData.allStudents.filter(
      (item) => item.id !== id
    );
    contextData.setAllStudents(newStudents);
    contextData.setEditMode(false);
    toast.success("Student is Deleted!");
  };

  const Editehandler = (studentid) => {
    const toBeEditedStudent = contextData.allStudents.find(
      (item) => item.id === studentid
    );
    contextData.setEditMode(true);
    contextData.setEditableStudent(toBeEditedStudent);
    contextData.setStudentName(toBeEditedStudent.name);
  };

  const presentHandler = (studentid) => {
    const student = contextData.allStudents.find(
      (item) => item.id === studentid
    );
    if (student.isPresent === true) {
      toast.error("bhi ai to age teke present ase ☹️");
    } else if (student.isPresent === false) {
      toast.error("ai student  to absent ase 🙄");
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
      toast.error("bhi ai to age teke present ase ☹️");
    } else if (student.isPresent === false) {
      toast.error("ai student  to absent ase 🙄");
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
      <h2 className="text-2xl text-center text-white font-medium">
        All Students
      </h2>
      <ul className="text-white">
        {contextData.allStudents.map((student) => (
          <SingleStudent
            key={student.id}
            student={student}
            DeleteHandler={DeleteHandler}
            Editehandler={Editehandler}
            AdsentHandler={AdsentHandler}
            presentHandler={presentHandler}
          />
        ))}
      </ul>
    </div>
  );
}

export default Allstudents;
