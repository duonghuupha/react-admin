import { Routes, Route } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";

import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/login/Login";
import Forbidden from "../pages/Forbidden";

import {dashboardRoutes} from "../modules/dashboard";

function AppRoutes() {
    return (
        <Routes>
            {/* Login */}
            <Route path="/login" element={<AuthLayout><Login /></AuthLayout>}/>

            {/* Admin */}
            <Route path="/" element={<PrivateRoutes><AdminLayout /></PrivateRoutes>}>
                
                {dashboardRoutes.map((routes, index) =>(
                    <Route key={index} {...routes}/>
                ))}

                <Route path="403" element={<Forbidden />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;
