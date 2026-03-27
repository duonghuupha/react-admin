import SellersPage from './pages/SellersPage';
import SellersForm from './pages/SellersForm';

const sellersRoutes = [
    {
        path: "sellers",
        element: <SellersPage/>
    },
    {
        path: "sellers/create",
        element: <SellersForm/>
    }
];

export default sellersRoutes;