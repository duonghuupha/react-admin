function Sidebar() {
    return (
        <aside className="sidebar bg-light border-end position-fixed">
            <ul className="nav flex-column pt-3">
                <li className="nav-item">
                    <a className="nav-link d-flex align-items-center" data-bs-toggle="collapse" href="#menuDashboard" role="button">
                        <i className="bi bi-speedometer2 me-2"></i>
                        Dashboard
                        <i className="bi bi-chevron-down ms-auto"></i>
                    </a>
                    <div className="collapse show" id="menuDashboard">
                        <ul className="nav flex-column ms-3">
                            <li className="nav-item">
                                <a className="nav-link" href="#">Tổng quan</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Thống kê</a>
                            </li>
                        </ul>
                    </div>
                </li>
                {/* System */}
                <li className="nav-item">
                    <a
                        className="nav-link d-flex align-items-center"
                        data-bs-toggle="collapse"
                        href="#menuSystem"
                        role="button"
                    >
                        <i className="bi bi-gear me-2"></i>
                        Hệ thống
                        <i className="bi bi-chevron-down ms-auto"></i>
                    </a>

                    <div className="collapse" id="menuSystem">
                        <ul className="nav flex-column ms-3">
                            <li className="nav-item">
                                <a className="nav-link" href="#">Người dùng</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Phân quyền</a>
                            </li>
                        </ul>
                    </div>
                </li>
            </ul>
        </aside>
    );
}

export default Sidebar;