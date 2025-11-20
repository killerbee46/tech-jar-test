import { useEffect, useState } from "react";
import Container from "./Container";
import { Link, useSearchParams } from "react-router-dom";
import { getTasks, saveTasks } from "../api/mockApi";
import { TaskTypes } from "../types/Task.types";
import { DeleteFilled, EditFilled } from "@ant-design/icons";
import AddTaskModal from "./AddTaskModal";
import SearchBar from "./SearchBar";
import PopConfirm from "./PopConfirm";
import dayjs from "dayjs";
import TaskForm from "./TaskForm";
import { PageStateTypes, Pagination } from "./Pagination";


export default function TaskList({ small }: any) {
  const [tasks, setTasks] = useState<TaskTypes>();
  const [searchParams, setSearchParams] = useSearchParams();

  
  const [pagestate, setPageState] = useState<PageStateTypes>({
    page:1,
    perPage:2
  })
  console.log(pagestate)

  const dataPerPage = parseInt(searchParams.get("perPage") || "1")
  const dataPage = parseInt(searchParams.get("page")||"1")
  const status = searchParams.get("status") ?? "";
  const search = searchParams.get("query") ?? "";
  const sortBy = searchParams.get("sortBy") ?? "";
  const filteredData = tasks && tasks
    ?.filter((f: TaskTypes) =>
      status !== "" ? f?.status?.toLowerCase() === status : true
    )
    ?.filter((f: TaskTypes) =>
      f?.title?.toLowerCase()?.includes(search?.toLowerCase())
    ).sort((a:any, b:any) =>sortBy !== "" && sortBy === "name"?  
         a.title.localeCompare(b.title) : b.title.localeCompare(a.title))

  useEffect(() => setTasks(getTasks()), []);

  const persist = (newTasks: any) => {
    setTasks(newTasks);
    saveTasks(newTasks);
    searchParams.forEach((sp) => searchParams.delete(sp));
    setSearchParams(searchParams);
  };

  const handleSave = (task: any) => {
    if (task.id) {
      persist(tasks?.map((t: any) => (t.id === task.id ? task : t)));
    } else {
      persist([...tasks, { ...task, id: Date.now() }]);
    }
  };

  const handleDelete = (id: any) =>
    persist(tasks?.filter((t: any) => t.id !== id));

  const statusChange = (status: "" | "pending" | "done") => {
    searchParams.set("status", status);
    setSearchParams(searchParams);
  };

  return (
    <Container>
      <div>
        <div className="flex justify-between my-5 items-center h-full flex-wrap" hidden={small}>
            <div className="text-[#fe6601] text-lg font-semibold my-5">
              My Task History
            </div>
          <div className="flex gap-4 justify-between h-full flex-wrap">
          <SearchBar />
            <div className="flex gap-4">
              <select className="border-1 cursor-pointer outline-0 rounded" defaultValue={sortBy} onChange={(e)=> {
              searchParams.set('sortBy',e?.target?.value)
              setSearchParams(searchParams)
            }}>
              <option value={""} disabled >Sort By</option>
              <option value={"name"}>Task Name</option>
              <option value={"name-dsc"}>Task Name (Desc)</option>
            </select>
            <AddTaskModal handleSave={handleSave} />
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex justify-between">
            <div className="c_tabs flex gap-3">
            <div
              className={`${
                status == "" ? "border-b-2 text-[#ed9e67]" : ""
              } border-[#ed9e67] cursor-pointer`}
              onClick={() => statusChange("")}
            >
              All
            </div>
            <div
              className={`${
                status == "pending" ? "border-b-2 text-[#ed9e67]" : ""
              } border-[#ed9e67] cursor-pointer`}
              onClick={() => statusChange("pending")}
            >
              Pending
            </div>
            <div
              className={`${
                status == "done" ? "border-b-2 text-[#ed9e67]" : ""
              } border-[#ed9e67] cursor-pointer`}
              onClick={() => statusChange("done")}
            >
              Done
            </div>
          </div>
          <div hidden={!small}>
            <Link to={"/tasks"}><button className="px-3 py-1 cursor-pointer border-2 font-semibold rounded text-blue-600 border-blue-600">View All</button></Link>
          </div>
          </div>
          <hr className="my-1 text-slate-200" />
          <div className="c_tabs_content py-2">
            <table className="table-auto w-full">
              <tr className="text-left">
                <th>SN</th>
                <th>Title</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
              {filteredData && filteredData.length <= 0 ? (
                <tr>
                  <td colSpan={5}>
                    <p className="text-gray-500 text-center my-15 w-full">
                   No tasks found.
                </p>
                  </td>
                </tr>
              ) : (
                tasks?.slice((pagestate?.page-1)*pagestate?.perPage, pagestate?.page*pagestate?.perPage)?.map((t: any, i: number) => {
                  return (
                    <tr key={i} className="pt-2">
                      <td>{i + 1}</td>
                      <td>{t?.title + " " + (i+1)}</td>
                      <td>{dayjs(t?.dueDate).format("MM DD YYYY - HH:MM ")}</td>
                      <td>
                        <button
                          className={`${
                            t?.status?.toLowerCase() == "done"
                              ? "bg-green-600"
                              : "bg-yellow-600"
                          } text-white px-2 rounded cursor-pointer mt-1 uppercase`}
                        >
                          {t?.status}
                        </button>
                      </td>
                      <td>
                        <div className="flex gap-2 justify-around">
                          <PopConfirm
                            footer={false}
                            message={
                              <TaskForm
                                handleSave={handleSave}
                                taskId={t?.id}
                                noCancelButton
                              />
                            }
                            closeConfirm
                          >
                            <EditFilled
                              title="Edit"
                              className="!text-blue-600 cursor-pointer"
                            />
                          </PopConfirm>
                          <PopConfirm
                            message={
                              "Are you sure you want to delete this task?"
                            }
                            onConfirm={() => handleDelete(t?.id)}
                          >
                            <DeleteFilled
                              title="Delete"
                              className="!text-[crimson]"
                            />
                          </PopConfirm>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </table>
          </div>
        </div>
        <Pagination data={tasks} pageState={pagestate} changePageState={setPageState} />
      </div>
    </Container>
  );
}

// <div className="space-y-2 mt-3">
//   {tasks.map((t:any) => (
//     <div
//       key={t.id}
//       className="p-3 border rounded-xl flex justify-between items-center bg-white"
//     >
//       <div>
//         <p className="font-medium">{t.title}</p>
//         <p className="text-sm text-gray-500">
//           Due: {t.dueDate} | Status:{" "}
//           <span
//             className={`font-semibold ${
//               t.status === "Done" ? "text-green-600" : "text-yellow-600"
//             }`}
//           >
//             {t.status}
//           </span>
//         </p>
//       </div>
//       <div className="flex gap-2">
//         <button
//           onClick={() => onEdit(t)}
//           className="px-2 py-1 bg-blue-500 text-white rounded"
//         >
//           Edit
//         </button>
//         <button
//           onClick={() => onDelete(t.id)}
//           className="px-2 py-1 bg-red-500 text-white rounded"
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   ))}
// </div>
