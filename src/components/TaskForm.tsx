import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getTask } from "../api/mockApi";

export default function TaskForm({ taskId, handleSave, noCancelButton=false }: any) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [task, setTask] = useState({
    id:null,
    title: "",
    dueDate: "",
    status:'pending'
  });

  const modalOpen = searchParams.get("taskAddModal");
  const closeModal = () => {
    if (modalOpen) {
      searchParams.delete("taskAddModal");
      setTask({
        id:null,
        title: "",
        dueDate: "",
        status:''
      });
    }
    setSearchParams(searchParams);
  };

  useEffect(() => {
    if (taskId) setTask(getTask(taskId));
  }, [taskId]);

  const handleSubmit = (e: any) => {
    e?.preventDefault();
    if (!task.title || !task.dueDate) return alert("All fields are required");
    if (taskId) {
      handleSave({...task,id:taskId});
      window.location.reload()
    } else {
      handleSave({ ...task, status: "pending" });
    }
    closeModal();
  };

  return (
    <div className="-mt-2">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-2xl w-80 space-y-3 text-left"
      >
        <div className="text-xl font-semibold">
          {taskId ? "Edit Task" : "Add Task"}
        </div>
        <hr className="text-slate-300" />
        <div>Task Title</div>
        <input
          type="text"
          placeholder="Task title"
          className="w-full border p-2 rounded"
          value={task.title}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
        />

        <div>Due By</div>
        <input
          type="datetime-local"
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          value={task.dueDate}
          onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
        />
        {
          taskId &&
         <>
          <div>Status</div>
        <select value={task?.status} onChange={(e) => setTask({ ...task, status: e.target.value })} className="w-full border-1">
          <option value="" disabled>Select Status</option>
          <option value="pending">Pending</option>
          <option value="done">Done</option>
        </select>
        </>
        }

        <div className="flex justify-end gap-3 mt-5">
          <button
          hidden={noCancelButton}
            onClick={() => closeModal()}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-[#0c5179] hover:bg-[#0c5179]/80 px-4 py-2 rounded  text-white transition cursor-pointer"
          >
            {taskId ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
