import ImportsPage from './pages/ImportsPage';
import ImportsForm from './pages/ImportsForm';
import ImportPrintLabel from './pages/ImportPrintLabel';

const importRoutes = [
    {
        path: "imports",
        element: <ImportsPage/>
    },
    {
        path: "imports/create",
        element: <ImportsForm/>
    },
    {
        path: "imports/print_label/:id",
        element: <ImportPrintLabel/>
    }
];

export default importRoutes;