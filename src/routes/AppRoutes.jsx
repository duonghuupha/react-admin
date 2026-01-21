import { Routes, Route } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";
import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/login/Login";

function AppRoutes(){
    return (
        <Routes>
            <Route
                path="/login"
                element={
                    <AuthLayout>
                        <Login/>
                    </AuthLayout>
                }
            />

            <Route
                path="/*"
                element={
                    <PrivateRoutes>
                        <AdminLayout/>
                    </PrivateRoutes>
                }
            />
        </Routes>
    );
}

export default AppRoutes;