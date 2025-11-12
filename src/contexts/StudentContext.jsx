import { createContext, useState } from "react";

export const StudentContext = createContext();

const StudentContextProvider = ({ children }) => {
  const [studentName, setStudentName] = useState("");
  const [allStudents, setAllStudents] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editableStudent, setEditableStudent] = useState(null);
  const [absentStudent, setAbsentStudet] = useState([]);
  const [presentStudent, setPresentStudent] = useState([]);

  return (
    <StudentContext.Provider
      value={{
        studentName,
        setAllStudents,
        allStudents,
        setStudentName,
        editMode,
        setEditMode,
        editableStudent,
        setEditableStudent,
        absentStudent,
        setAbsentStudet,
        presentStudent,
        setPresentStudent,
      }}>
      {children}
    </StudentContext.Provider>
  );
};

export default StudentContextProvider;
