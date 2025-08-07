import { createBrowserRouter } from 'react-router-dom';
import { Home } from '../Components/Home/Home.jsx';
import { Todo } from '../Components/ToDo/todo.jsx';


export const router = createBrowserRouter([

    {
        path: "/", 
        element: <Home/>
    },
    {
        path: "/todo", 
        element: <Todo/>
    }
])
