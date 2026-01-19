function Navbar() {
    return (
        <nav className="navbar navbar-dark bg-dark fixed-top px3">
            {/*Left: Logo + System name*/}
            <div className="d-flex align-items-center text-white">
                <img
                    src="./vite.svg"
                    alt="Logo"
                    width="32"
                    height="32"
                    className="me-2"
                />
                <span className="navbar-brand mb-0 fs-6">
                    IVYVET
                </span>
            </div>
            {/*RIGHT: Notification + User*/}
            <div className="d-flex align-items-center ms-auto gap-3 text-white">
                {/*Notification*/}
                <i className="bi bi-bell fs-5"></i>
                {/*User info*/}
                <div className="dropdown user-dropdown">
                    <button
                        className="btn btn-dark dropdown-toggle d-flex align-items-center user-info"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        <img
                            src="/vite.svg"
                            width="28"
                            height="28"
                            className="rounded-circle me-2"
                        />
                        <span className="username text-truncate">
                            Username rất rất dài không thể hiển thị hết
                        </span>
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end">
                        <li>
                            <a className="dropdown-item" href="#">
                                <i className="bi bi-gear me-2"></i>
                                Cài đặt
                            </a>
                        </li>
                        <li>
                            <a className="dropdown-item text-danger" href="#">
                                <i className="bi bi-box-arrow-right me-2"></i>
                                Đăng xuất
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;