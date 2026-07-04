import {createBrowserRouter} from "react-router-dom"
import Layout from "../components/layout/Layout"
import HomePage from "../features/todo/pages/HomePage"
import TodoPage from "@/features/todo/pages/TodoPage"

export const router = createBrowserRouter([
    {
        path : "/",
        element : <Layout />,
        children : [
            {
                index : true,
                element : <HomePage />
            }
        ]
    },
     {
        path : "/todos",
        element : <Layout />,
        children : [
            {
                index : true,
                element : <TodoPage />
            }
        ]
    }
])