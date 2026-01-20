import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import sidebarMenu from '../data/sidebarMenu'


function Sidebar({ isOpen, onItemClick }) {

    const [openIndex, setOpenIndex] = useState(null)
    const [activeKey, setActiveKey] = useState(null)
    const location = useLocation()
    const navigate = useNavigate()
    const userRole = "admin"

    const filteredMenu = sidebarMenu
        .filter(menu => {
            return !menu.roles || menu.roles.includes(userRole);
        })
        .map(menu => ({
            ...menu,
            children: menu.children.filter(child => {
                return !child.roles || child.roles.includes(userRole);
            })
        }));

    const toggleMenu = (index) => {
            setOpenIndex(openIndex == index ? null : index)
    }

    useEffect(() => {
        filteredMenu.forEach((menu, index) => {
            menu.children.forEach(child => {
                if(child.path === location.pathname){
                    setOpenIndex(index)
                }
            })
        })
    }, [location.pathname]);

    return (
        <aside className={`sidebar-fixed ${isOpen ? 'open' : ''}`}>
            <nav className="sidebar-menu">
                {filteredMenu.map((menu, index) => {
                    const isOpenMenu = openIndex === index

                    const isActiveMenu = menu.children.some(
                        (child) => child.path === location.pathname
                    )

                    return (
                        <div key={menu.key} className={`menu-item ${isActiveMenu ? 'active' : ''} ${isOpenMenu ? 'open' : ''}`}>
                            <div className="menu-title" onClick={() => toggleMenu(index)}>
                                <span className="menu-left">
                                    <span className="menu-icon">
                                        <i className={`bi ${menu.icon}`}></i>
                                    </span>
                                    {menu.title}
                                </span>
                                <span className={`menu-arrow ${isOpenMenu ? 'open' : ''}`}>
                                    <i className="bi bi-chevron-right"></i>
                                </span>
                            </div>

                            {isOpenMenu && (
                                <div className="submenu">
                                    {menu.children.map((child) => {
                                        const isActive = child.path === location.pathname
                                        return (
                                            <div 
                                                key = {child.key} 
                                                className={`submenu-item ${isActive ? "active" : ""}`} 
                                                onClick={() => {
                                                    navigate(child.path);
                                                    onItemClick && onItemClick();
                                                }}
                                            >
                                                {child.title}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )
                })}
            </nav>
        </aside>
    );
}

export default Sidebar;