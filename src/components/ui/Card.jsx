import { useContext } from "react";
import { TaskContext } from "../../context/TaskContext";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Card({ data }) {
  const { deleteTask } = useContext(TaskContext);
  const navigate = useNavigate();

  function handleDelete() {
    deleteTask(data.id);
  }
  function formatLabel(value) {
    const labels = {
      inprogress: "In Progress",
      todo: "To Do",
      done: "Done",
      important: "Important",
      normal: "Normal",
      urgent: "Urgent",
    };
    return labels[value] || value;
  }
  const priorityColors = {
    urgent: "bg-red-50 text-red-600",
    important: "bg-orange-50 text-orange-600",
    normal: "bg-blue-50 text-blue-700",
  };

  const statusColors = {
    todo: "bg-slate-100 text-slate-600",
    inprogress: "bg-amber-50 text-amber-700",
    done: "bg-green-50 text-green-700",
  };

  return (
    <article className="bg-gray-100 hover:bg-gray-200 p-4 rounded-xl flex flex-col gap-1">
      <div className="flex justify-between">
        <p className={priorityColors[data.priority]}>
          {formatLabel(data.priority)}
        </p>
        <p className={statusColors[data.status]}>{formatLabel(data.status)}</p>
      </div>
      <hr className="text-gray-400 mb-2" />
      <h2 className="font-semibold text-3xl break-words [overflow-wrap:anywhere] min-w-0">
        {data.title}
      </h2>
      <hr className="text-gray-400 mb-2" />
      <p className="text-xl text-gray-700 break-words [overflow-wrap:anywhere] min-w-0">
        {data.description}
      </p>
      <hr className="text-gray-400 mt-5" />
      <div className=" flex justify-around">
        <Button
          type="button"
          text="Done"
          className="bg-green-500"
          onClick={handleDelete}
        />
        <Button
          type="button"
          text="Edit"
          onClick={() => navigate("/edit-task", { state: data })}
        />
      </div>
    </article>
  );
}

export default Card;
