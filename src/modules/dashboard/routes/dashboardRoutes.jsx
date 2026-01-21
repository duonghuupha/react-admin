import Dashboard from "../pages/Dashboard";

const dashboardRoutes = [
    {
        index: true,
        element: <Dashboard/>
    },
    {
        path: "dashboard",
        element: <Dashboard/>
    }
];

export default dashboardRoutes;