import { Trash2, UserPen, CircleCheckBig, CircleMinus } from "lucide-react";

function SingleStudent({
  student,
  Editehandler,
  presentHandler,
  AdsentHandler,
  DeleteHandler,
}) {
  return (
    <li
      key={student.id}
      className="group mt-3 rounded bg-gradient-to-r from-[#1a2835] to-[#182430] p-4 flex justify-between items-center gap-4 border border-slate-700/50">
      <span className="font-semibold text-lg text-slate-100 group-hover:text-white transition-colors">
        {student.name}
      </span>
      <div className="flex gap-2">
        <button
          className="p-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-white border border-amber-500/30 hover:border-amber-500 shadow-md hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 transition-all duration-200"
          onClick={() => Editehandler(student.id)}
          title="Edit Student">
          <UserPen size={18} />
        </button>
        <button
          className="p-2.5 rounded-lg bg-green-500/10 hover:bg-green-500 text-green-400 hover:text-white border border-green-500/30 hover:border-green-500 shadow-md hover:shadow-lg hover:shadow-green-500/30 active:scale-95 transition-all duration-200"
          onClick={() => presentHandler(student.id)}
          title="Mark Present">
          <CircleCheckBig size={18} />
        </button>
        <button
          className="p-2.5 rounded-lg bg-slate-500/10 hover:bg-slate-500 text-slate-400 hover:text-white border border-slate-500/30 hover:border-slate-500 shadow-md hover:shadow-lg hover:shadow-slate-500/30 active:scale-95 transition-all duration-200"
          onClick={() => AdsentHandler(student.id)}
          title="Mark Absent">
          <CircleMinus size={18} />
        </button>
        <button
          className="p-2.5 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/30 hover:border-red-500 shadow-md hover:shadow-lg hover:shadow-red-500/30 active:scale-95 transition-all duration-200"
          onClick={() => DeleteHandler(student.id)}
          title="Delete Student">
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  );
}

export default SingleStudent;
