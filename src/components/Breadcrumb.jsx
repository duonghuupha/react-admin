import { useLocation } from "react-router-dom";
import sidebarMenu from "../data/sidebarMenu";

function Breadcrumb(){

    const {pathname} = useLocation();
    let parent = null;
    let child = null;

    sidebarMenu.forEach((menu) => {
        menu.children.forEach((item) => {
            if(item.path === pathname){
                parent == menu.title;
                child = item.title;
            }
            console.log(parent);
        });
    });

    return (
        <div className="breadcrumb-fixed">
            <span>{parent}</span>
            <span className="mx-2">/</span>
            <span>{child}</span>
        </div>
    );
}

export default Breadcrumb;