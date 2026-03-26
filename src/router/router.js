import { createBrowserRouter } from "react-router";
import Homepage from "../views/Homepage";
import Info from "../views/Info";
import Layout from "../layouts/layout";
import routes from "./routes";
import Auth from "../layouts/auth";
import Login from "../views/auth/login";
import Register from "../views/auth/register";


const router = createBrowserRouter([
    {
        path: routes.home,
        Component: Layout,
        children: [
            {
                index: true,
                Component: Homepage,
            },
            {
                path: routes.info,
                Component: Info,
            },
        ],
    },
    {
        path: routes.auth,
        Component: Auth,
        children: [
            {
                path: routes.login,
                Component: Login,
            },
            {
                path: routes.register,
                Component: Register,
            },
        ]
    }
]);
export default router;