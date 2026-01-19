import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import sidebarMenu from '../data/sidebarMenu'


function Sidebar({ isOpen }) {

    const [openIndex, setOpenIndex] = useState(null)
    const [activeKey, setActiveKey] = useState(null)
    const location = useLocation()
    const navigate = useNavigate()

    const toggleMenu = (index) => {
            setOpenIndex(openIndex == index ? null : index)
    }

    useEffect(() => {
        sidebarMenu.forEach((menu, index) => {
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
                {sidebarMenu.map((menu, index) => {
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
                                            <div key = {child.key} className={`submenu-item ${isActive ? "active" : ""}`} onClick={() => navigate(child.path)}>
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