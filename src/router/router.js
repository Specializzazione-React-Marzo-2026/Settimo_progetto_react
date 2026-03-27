import { createBrowserRouter } from "react-router";
import Homepage from "../views/Homepage";
import Info from "../views/Info";
import { info_loader, info_details_loader } from "./loader";
import Detail from "../views/Detail";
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
                loader: info_loader,
            },
            {   
                path: routes.info_details,
                Component: Detail, 
                loader: info_details_loader,

            }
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