import { CircleMinus } from "lucide-react";

function PresentStudentList({ student, ToggoleHandeler }) {
  return (
    <li className="text-white  bg-gradient-to-r from-[#1a2835] to-[#182430] border mt-4 rounded flex justify-between items-center gap-4 border-slate-700/50 p-4">
      {" "}
      <span className="font-medium">{student.name}</span>{" "}
      <button
        className="p-2.5 rounded-lg bg-slate-500/10 hover:bg-slate-500 text-slate-400 hover:text-white border border-slate-500/30 hover:border-slate-500 shadow-md hover:shadow-lg hover:shadow-slate-500/30 active:scale-95 transition-all duration-200"
        onClick={() => ToggoleHandeler(student.id)}
        title="Mark Absent">
        <CircleMinus size={18} />
      </button>
    </li>
  );
}

export default PresentStudentList;
