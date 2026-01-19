import { useState } from "react";
import sidebarMenu from '../data/sidebarMenu'

function Sidebar({ isOpen }) {

    const [openIndex, setOpenIndex] = useState(null)
    const [activeKey, setActiveKey] = useState(null)

    const toggleMenu = (index) => {
            setOpenIndex(openIndex == index ? null : index)
    }

    return (
        <aside className={`sidebar-fixed ${isOpen ? 'open' : ''}`}>
            <nav className="sidebar-menu">
                {sidebarMenu.map((menu, index) => {
                    const isOpenMenu = openIndex === index
                    const isActiveMenu = menu.children.some(
                        c => c.key === activeKey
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
                                    {menu.children.map(child => (
                                        <div
                                            key={child.key}
                                            className={`submenu-item ${activeKey === child.key ? 'active' : ''}`}
                                            onClick={() => setActiveKey(child.key)}
                                        >
                                            {child.title}
                                        </div>
                                    ))}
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