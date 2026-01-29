import { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import sidebarMenu from "../data/sidebarMenu";
import { useAuth } from "../auth/AuthContext";

function Sidebar({ isOpen, onItemClick }) {
    const [openIndex, setOpenIndex] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    // Chưa login → không render sidebar
    if (!user) return null;

    const permissions = user.permissions || [];
    console.log(permissions);

    // Filter menu theo role (HỖ TRỢ CẢ MENU KHÔNG CHILDREN)
    const filteredMenu = useMemo(() => {
        return sidebarMenu.reduce((acc, menu) => {
            const hasChildren = Array.isArray(menu.children);
            if(!hasChildren){
                if(!menu.permission || permissions.includes(menu.permission)){
                    acc.push(menu);
                }
                return acc;
            }

            const validChildren = menu.children.filter(
                child =>
                    !child.permission ||
                    permissions.includes(child.permission)
            );

            if (
                (!menu.permission ||
                    permissions.includes(menu.permission)) &&
                validChildren.length > 0
            ) {
                acc.push({
                    ...menu,
                    children: validChildren,
                });
            }

            return acc;
        }, []);
    }, [permissions]);

    const toggleMenu = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // Tự mở menu cha khi reload theo route
    useEffect(() => {
        filteredMenu.forEach((menu, index) => {
            if (menu.children) {
                menu.children.forEach(child => {
                    if (child.path === location.pathname) {
                        setOpenIndex(index);
                    }
                });
            }
        });
    }, [location.pathname, filteredMenu]);

    return (
        <aside className={`sidebar-fixed ${isOpen ? "open" : ""}`}>
            <nav className="sidebar-menu">
                {filteredMenu.map((menu, index) => {
                    const hasChildren =
                        menu.children && menu.children.length > 0;

                    const isActive = hasChildren
                        ? menu.children.some(
                              child =>
                                  child.path === location.pathname
                          )
                        : menu.path === location.pathname;

                    return (
                        <div
                            key={menu.key}
                            className={`menu-item ${
                                isActive ? "active" : ""
                            } ${openIndex === index ? "open" : ""}`}
                        >
                            {/* ===== MENU KHÔNG CÓ CHILD ===== */}
                            {!hasChildren && (
                                <div
                                    className="menu-title"
                                    onClick={() => {
                                        navigate(menu.path);
                                        onItemClick && onItemClick();
                                    }}
                                >
                                    <span className="menu-left">
                                        <span className="menu-icon">
                                            <i
                                                className={`bi ${menu.icon}`}
                                            ></i>
                                        </span>
                                        {menu.title}
                                    </span>
                                </div>
                            )}

                            {/* ===== MENU CÓ CHILD ===== */}
                            {hasChildren && (
                                <>
                                    <div
                                        className="menu-title"
                                        onClick={() =>
                                            toggleMenu(index)
                                        }
                                    >
                                        <span className="menu-left">
                                            <span className="menu-icon">
                                                <i
                                                    className={`bi ${menu.icon}`}
                                                ></i>
                                            </span>
                                            {menu.title}
                                        </span>
                                        <span
                                            className={`menu-arrow ${
                                                openIndex === index
                                                    ? "open"
                                                    : ""
                                            }`}
                                        >
                                            <i className="bi bi-chevron-right"></i>
                                        </span>
                                    </div>

                                    {openIndex === index && (
                                        <div className="submenu">
                                            {menu.children.map(child => {
                                                const isChildActive =
                                                    child.path ===
                                                    location.pathname;

                                                return (
                                                    <div
                                                        key={child.key}
                                                        className={`submenu-item ${
                                                            isChildActive
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                        onClick={() => {
                                                            navigate(
                                                                child.path
                                                            );
                                                            onItemClick &&
                                                                onItemClick();
                                                        }}
                                                    >
                                                        {child.title}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
}

export default Sidebar;
