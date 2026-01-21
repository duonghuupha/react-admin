import { Navigate, useLocation, Outlet } from "react-router-dom";
import {useAuth} from "./AuthContext";

function RequireRole({children}){
    const location = useLocation();
    const {user} = useAuth();
    
    console.log("RequireRole render, user =", user);
    if(!user){
        return <Navigate to="/login" state={{ from: location }} replace/>
    }

    return <Outlet/>;
}

export default RequireRole