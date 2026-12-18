import { Routes, Route } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";

import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Forbidden from "../pages/Forbidden";

import {dashboardRoutes} from "../modules/dashboard";
import categlobalRoutes from "../modules/categlobal/categlobal.routes";
import productRoutes from "../modules/products/product.routes";
import petbreedsRoutes from "../modules/petbreeds/petbreeds.routes";
import customerRoutes from "../modules/customer/customer.routes";
import importRoutes from "../modules/imports/import.routes";
import sellersRoutes from "../modules/sellers/sellers.routes";
import receiptsRoutes from "../modules/receipts/receipts.routes";
import expensesRoutes from "../modules/expenses/expenses.routes";
import examinationRoutes from "../modules/examination/examination.routes";
import servicesRoutes from "../modules/services/services.routes";
import supplierRoutes from "../modules/supplier/supplier.routes";
import reportsellerRoutes from "../modules/reportseller/reportseller.routes";
import reportreceiptRoutes from "../modules/reportreceipt/reportreceipt.routes";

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

                {categlobalRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {productRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {servicesRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {supplierRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {petbreedsRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {customerRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {importRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {sellersRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {receiptsRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {expensesRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {examinationRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                {reportsellerRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))} 

                {reportreceiptRoutes.map((routes, index) => (
                    <Route key={index} path={routes.path} element={routes.element}/>
                ))}

                <Route path="403" element={<Forbidden />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;
