import { useContext } from "react";
import { StudentContext } from "../contexts/StudentContext";
import toast from "react-hot-toast";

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
      toast.success("Student Added !");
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
      toast.success("Student Name is Updated!");
    } else {
      alert("kire bhi ki chas hudai kutas kan ?");
    }
  };
  return (
    <form
      onSubmit={(e) => (obj.editMode ? upDateHandaler(e) : CreateHandler(e))}
      className="text-center flex max-w-lg max-sm:scale-75 justify-center  mx-auto">
      <input
        type="text"
        value={obj.studentName}
        placeholder="Enter Student Name.."
        required
        onChange={(e) => obj.setStudentName(e.target.value)}
        className=" text-white  px-4 py-2 mt-10 bg-[#1d222f] rounded outline-0 border border-slate-700/50"
      />
      <button
        className=" text-white ml-5 mt-10 bg-[#2b72ff] rounded p-2 font-medium"
        type="submit">
        {obj.editMode ? "Update student name" : "Add Student"}
      </button>
    </form>
  );
}

export default From;
