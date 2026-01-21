import { useLocation } from "react-router-dom";
import sidebarMenu from "../data/sidebarMenu";

function Breadcrumb() {
    const { pathname } = useLocation();

    let parent = null;
    let child = null;

    sidebarMenu.forEach(menu => {
        // ✅ Case 1: menu KHÔNG có children
        if (menu.path && menu.path === pathname) {
            parent = menu.title;
        }

        // ✅ Case 2: menu CÓ children
        if (Array.isArray(menu.children)) {
            menu.children.forEach(item => {
                if (item.path === pathname) {
                    parent = menu.title;
                    child = item.title;
                }
            });
        }
    });

    // Không tìm thấy gì thì không render breadcrumb
    if (!parent) return null;

    return (
        <div className="breadcrumb-fixed">
            <span>{parent}</span>
            {child && (
                <>
                    <span className="mx-2">/</span>
                    <span>{child}</span>
                </>
            )}
        </div>
    );
}

export default Breadcrumb;
