import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";

function From() {
  const obj = useContext(StudentContext);

  const CreateHandler = (e) => {
    e.preventDefault();
    if (obj.studentName) {
      const newStudent = {
        id: Date.now(),
        name: obj.studentName,
        isPresent: undefined,
      };
      obj.setAllStudents([...obj.allStudents, newStudent]);
      obj.setStudentName("");
    } else {
      alert("Do not try to create bug 😡 ");
    }
  };

  const upDateHandaler = (e) => {
    e.preventDefault();
    if (obj.studentName) {
      const updatedStudent = obj.allStudents.map((item) => {
        if (item.id === obj.editableStudent.id) {
          item.name = obj.studentName;
        }

        return item;
      });

      obj.setAllStudents(updatedStudent);
      obj.setEditMode(false);
      obj.setEditableStudent(null);
      obj.setStudentName("");
    } else {
      alert("kire bhi ki chas hudai kutas kan ?");
    }
  };
  return (
    <form
      onSubmit={(e) => (obj.editMode ? upDateHandaler(e) : CreateHandler(e))}
      className="form ">
      <input
        type="text"
        value={obj.studentName}
        onChange={(e) => obj.setStudentName(e.target.value)}
        className="border-2  p-2 border-[#fff]"
      />
      <button
        className="bg-blue-600 p-4 rounded-2xl text-white font-medium"
        type="submit">
        {obj.editMode ? "Update student name" : "Add Student"}
      </button>
    </form>
  );
}

export default From;
