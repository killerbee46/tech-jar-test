import { Link } from "react-router-dom";
import { getTasks } from "../api/mockApi";
import AddTaskModal from "../components/AddTaskModal";
import Container from "../components/Container";
import TaskList from "../components/TaskList";
import { PlusOutlined } from "@ant-design/icons";

export default function Home() {
  const tasks = getTasks();

  return (
    <Container>
      <div className="mt-2">
        <div className="flex gap-4">
          <div className="w-[50%] border-1 p-3 rounded">
            <div className="text-lg font-semibold mb-4 text-[#ae4225]">My Tasks</div>
            <div className="flex justify-evenly">
              <div className="w-[30%] border-[0.5] py-5 bg-slate-400 text-white flex flex-col items-center justify-center gap-2">
                <div className="text-2xl font-bold">{tasks?.length}</div>
                <div>Total</div>
              </div>
              <div className="w-[30%] border-[0.5] py-5 bg-yellow-600 text-white flex flex-col items-center justify-center gap-2">
                <div className="text-2xl font-bold">
                  {tasks?.filter((f:any) => f?.status == "pending")?.length}
                </div>
                <div>Pending</div>
              </div>
              <div className="w-[30%] border-[0.5] bg-green-600 text-white py-5 flex flex-col items-center justify-center gap-2">
                <div className="text-2xl font-bold">
                  {tasks?.filter((f:any) => f?.status == "done")?.length}
                </div>
                <div>Done</div>
              </div>
            </div>
          </div>
          <div className="w-[50%] border-1 p-3 rounded flex flex-col items-center text-[#ae4225]">
            <div className="text-lg font-bold mb-4">Need Something Done!</div>
            <div className="font-semibold mb-4">Add Task To Keep Track</div>
            <Link to={'/tasks'}>
            <button className="bg-[#ae4225] px-3 py-1.5 cursor-pointer text-white rounded">
              <PlusOutlined /> Add Task
            </button>
            </Link>
          </div>
        </div>
        <div className="mt-5 border-1 p-3 rounded">
          <div className="text-lg font-semibold mb-4 text-[#ae4225]">Tasks List</div>
          <TaskList small />
        </div>
      </div>
    </Container>
  );
}
