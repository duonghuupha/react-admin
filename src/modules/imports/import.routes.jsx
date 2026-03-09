import ImportsPage from './pages/ImportsPage';
import ImportsForm from './pages/ImportsForm';

const importRoutes = [
    {
        path: "imports",
        element: <ImportsPage/>
    },
    {
        path: "imports/create",
        element: <ImportsForm/>
    }
];

export default importRoutes;