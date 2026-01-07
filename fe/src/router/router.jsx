import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/layout";
import Home from "../page/home";
import Post from "../page/post";
import Update from "../page/update";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/post",
        element: <Post />,
      },
      {
        path: "/update/:id",
        element: <Update />,
      },
    ],
  },
]);
