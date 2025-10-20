export type TaskTypes = {
    id?:number;
    title:string;
    status?:"pending"|'done';
    dueDate:string;
}