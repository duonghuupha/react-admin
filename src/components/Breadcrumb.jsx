import { useLocation } from "react-router-dom";
import sidebarMenu from "../data/sidebarMenu";

function Breadcrumb() {
    const { pathname } = useLocation();

    let parent = null;
    let child = null;
    let action = null;

    sidebarMenu.forEach(menu => {
        // ✅ Case 1: menu KHÔNG có children
        if (menu.path && pathname.startsWith(menu.path)) {
            parent = menu.title;
        }

        // ✅ Case 2: menu CÓ children
        if (Array.isArray(menu.children)) {
            menu.children.forEach(item => {
                if (pathname.startsWith(item.path)) {
                    parent = menu.title;
                    child = item.title;
                }
            });
        }
    });

    // xác định action
    if (pathname.includes("/create")) action = "Tạo mới";
    if (pathname.includes("/edit")) action = "Chỉnh sửa";
    if (pathname.includes("/detail")) action = "Chi tiết";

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
            {action && (
                <>
                    <span className="mx-2">/</span>
                    <span>{action}</span>
                </>
            )}
        </div>
    );
}

export default Breadcrumb;
