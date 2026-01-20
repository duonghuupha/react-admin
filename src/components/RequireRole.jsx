import { Navigate, useLocation } from "react-router-dom";
import sidebarMenu from '../data/sidebarMenu';

function RequireRole({children}){
    const location = useLocation();
    const userRole = 'admin';

    let allow = false;

    sidebarMenu.forEach(menu => {
        menu.children.forEach(child => {
            if(child.path === location.pathname){
                if(!child.roles || child.roles.includes(userRole)){
                    allow = true;
                }
            }
        });
    });

    if(!allow){
        return <Navigate to="/403" replace />;
    }

    return children;
}

export default RequireRole