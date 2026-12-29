import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { CircleCheck, Hourglass, Menu } from "lucide-react";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
// import AiChat from "../components/AIChat";

function Home() {
  const { tasks } = useContext(TaskContext);
  const progress = tasks.filter((task) => task.status === "inprogress").length;
  const pending = tasks.filter((task) => task.status === "todo").length;
  const complete = tasks.filter((task) => task.status === "done").length;
  const navigate = useNavigate();
  return (
    <div>
      <div >
        {/* upper part */}
        <section className="flex justify-between px-4 pt-4 items-center">
          <div className="flex flex-col">
            <h1 className="font-semibold text-3xl text-gray-900">
              Welcome back!
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Here's where your work stands. Pick the next task and finish it.
            </p>
          </div>
          <div className="flex gap-8">
            <Button
              text="View All Tasks"
              onClick={() => navigate("/all-task")}
            />
            <Button text="Create Task" onClick={() => navigate("/add-task")} />
          </div>
        </section>
        {/* Middle part */}
        <section className="mt-7 grid w-full grid-cols-3 gap-4 px-4">
          {/* box 1 */}
          <div className="bg-white rounded-lg border border-gray-100 p-5 shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">Total Tasks</p>
              <Menu size={18} />
            </div>
            <p className="mt-1 text-2xl font-semibold">{tasks.length}</p>
            <p className="text-xs text-gray-700">{progress} in progress</p>
          </div>
          {/* box 2 */}
          <div className="bg-white rounded-lg border border-gray-100 p-5 shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">Pending Tasks</p>
              <Hourglass size={18} />
            </div>
            <p className="mt-1 text-2xl font-semibold">{pending}</p>
            <p className="text-xs text-gray-700">Not started</p>
          </div>
          {/* box3 */}
          <div className="bg-white rounded-lg border border-gray-100 p-5 shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">Completed Tasks</p>
              <CircleCheck size={18} />
            </div>
            <p className="mt-1 text-2xl font-semibold">{complete}</p>
            <p className="text-xs text-gray-700">
              {tasks.length > 0
                ? Math.round(complete / tasks.length) * 100
                : "0"}{" "}
              % of all
            </p>
          </div>
        </section>
        {/* AI window */}
        <section className="mt-10">
          {/* <AiChat/> */}
        </section>
      </div>
    </div>
  );
}

export default Home;
