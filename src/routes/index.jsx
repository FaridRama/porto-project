import { createBrowserRouter } from "react-router-dom";
import Template from "../Template";
import Home from "../pages/Home";
import ProjectDetail from "../pages/ProjectDetail";
import CommentsVault from "../pages/vault/CommentsVault";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/project/:id",
                element: <ProjectDetail />,
            }
            ,
            {
                path: "/vault/comments",
                element: <CommentsVault />,
            },
        ],
    },
]);
