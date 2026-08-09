import ExaminationPages from './pages/ExaminationPages';
import ExaminationForm from './pages/ExaminationForm';

const examinationRoutes = [
    {
        path: "examination",
        element: <ExaminationPages/>
    },
    {
        path: "examination/create",
        element: <ExaminationForm/>
    }
];

export default examinationRoutes;