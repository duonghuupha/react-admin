import CustomerPage from './pages/CustomerPage';
import CustomerDetail from './pages/CustomerDetail';

const customerRoutes = [
    {
        path: "customer",
        element: <CustomerPage/>
    },
    {
        path: "customer/detail/:id",
        element: <CustomerDetail/>
    },
];

export default customerRoutes;