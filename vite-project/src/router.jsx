import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from './page/Home/Home'
import About from "./page/About/About";
import DetailCocktail from "./page/DetailCocktail/DetailCocktail";
export const myRouter = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                path:"/",
                element:<Home/>,
            },
            {
                path:"/detailcocktail",
                element:<DetailCocktail/>,
            },
            {
                path:"/about",
                element:<About/>,
            },
        ]
    }
])
 