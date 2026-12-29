import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import taskList from "../assets/task-list.webp";
import { useNavigate } from "react-router-dom";

function AllTask() {
  const { tasks } = useContext(TaskContext);
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="p-4 font-bold text-3xl">
        {tasks.length > 0 ? "All Tasks" : "No Tasks"}
      </h1>
      {tasks.length > 0 ? (
        <section className="grid grid-cols-3 gap-4 p-4">
          {tasks.map(function (val, index) {
            return <Card key={index} data={val} />;
          })}
        </section>
      ) : (
        <div className="flex justify-center items-center ">
          <div className=" flex flex-col rounded-4xl items-center gap-3 text-gray-900 bg-gray-100 w-fit p-6">
            <div className="flex justify-center items-center w-full">
              <img
                src={taskList}
                alt="No tasks here!!"
                className="w-48 h-40 object-contain"
              />
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <h2 className="text-xl font-semibold">No Tasks on your List!!</h2>
              <p className="max-w-sm">
                Manage your schedule here. create tasks. complete them
                accordingly
              </p>
            </div>
            <div className="flex">
              <Button
                type="submit"
                text="Create Task"
                onClick={() => navigate("/add-task")}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllTask;
