
export const getTasks = () => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};

export const getTask = (id:number) => {
  const data = localStorage.getItem("tasks");
  const temp =  data ? JSON.parse(data) : [];
  return temp?.find((d:any)=>d?.id === id)
};

export const saveTasks = (tasks:any) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};
