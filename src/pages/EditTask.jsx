import { useForm } from "react-hook-form";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { useLocation, useNavigate } from "react-router-dom";
import { BadgeQuestionMark, UserStar } from "lucide-react";
import TextArea from "../components/ui/TextArea";

function EditTask() {
  const { state } = useLocation();
  const { register, handleSubmit } = useForm({
    defaultValues: state,
  });
  const navigate = useNavigate();
  const { updateTask } = useContext(TaskContext);

  function handleData(data) {
    updateTask(state.id, data);
    navigate("/all-task");
  }

  return (
    <div className=" flex justify-center items-center p-1">
        <div className="w-full max-w-lg bg-gray-100 rounded-2xl p-3">
          <h1 className="text-3xl font-semibold text-center mb-3">
            Create your Task
          </h1>
          <form
            onSubmit={handleSubmit(handleData)}
            className="flex flex-col gap-2"
          >
            <Input
              label={"title"}
              type="text"
              placeholder="Task Title"
              register={register}
            />
            <TextArea
              label={"description"}
              type="text"
              placeholder="Task Description"
              register={register}
            />
            <label className="font-semibold capitalize flex gap-1">
              <BadgeQuestionMark />
              Task Status
            </label>
            <select
              {...register("status")}
              className="px-3 py-2 border border-gray-300 rounded mb-2"
            >
              <option>Task Status</option>
              <option value="todo">🔵To Do</option>
              <option value="inprogress">🟡In Progress</option>
              <option value="done">🟢Done</option>
            </select>

            <label className="font-semibold capitalize flex gap-1">
              <UserStar />
              Task Priority
            </label>
            <select
              {...register("priority")}
              className="px-3 py-2 border border-gray-300 rounded mb-2"
            >
              <option>Task Priority</option>
              <option value="normal">🟡Normal</option>
              <option value="important">🟠Important</option>
              <option value="urgent">🔴Urgent</option>
            </select>

            <Button type="submit" text="Edit Task" />
          </form>
        </div>
      </div>
  );
}

export default EditTask;
