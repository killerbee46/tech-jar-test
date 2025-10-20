import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "../views/Home";
import MainLayout from "../components/MainLayout";
import MyTasks from "../views/MyTasks";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children:[
      {
        path:'',
        element:<Home />
      },
      {
        path:'tasks',
        element:<MyTasks />
      }
    ]
  },
]);
const MainRoutes = () => {
  return (
    <RouterProvider router={router} />
  );
};

export default MainRoutes;
