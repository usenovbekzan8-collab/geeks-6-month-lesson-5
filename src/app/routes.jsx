import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./layout";
import { Home } from  "../pages/Home";
import { Basket } from "../pages/Basket";
import { Orders } from "../pages/Orders";
import { Favorites } from "../pages/Favorites";
import { Auth } from "../pages/Auth";
import { Providers } from "./providers";


export const routes = createBrowserRouter([
    {
        element: (
            <Providers>
                <Layout />
            </Providers>
        ),
        children: [
            { path: '/', element: <Home /> },
            { path: '/basket', element: <Basket /> },
            { path: '/orders', element: <Orders /> },
            { path: '/favorites', element: <Favorites /> },
            { path: '/auth', element: <Auth /> },
            { path: '*', element: <h1> Страница не найдена  </h1> },
        ] 
    }
])