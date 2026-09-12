import {createBrowserRouter} from 'react-router';
import Profile from '../features/auth/pages/Profile';

let router = createBrowserRouter([
    {
        path:"/profile",
        element:<Profile/>
    },
    {
        path:"/register",
        element:<Register/>
    }
])

export default router;