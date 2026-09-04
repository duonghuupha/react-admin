import SellersPage from './pages/SellersPage';
import SellersForm from './pages/SellersForm';
import PrintBill from './components/PrintBIll';

const sellersRoutes = [
    {
        path: "sellers",
        element: <SellersPage/>
    },
    {
        path: "sellers/create",
        element: <SellersForm/>
    },
    {
        path: "sellers/print-bill/:id",
        element: <PrintBill/>
    }
];

export default sellersRoutes;