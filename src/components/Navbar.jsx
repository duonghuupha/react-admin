import { useState, useRef, useEffect } from 'react';
import { useAuth } from "../auth/AuthContext";
import { Navigate, replace, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function Navbar({onToggleSidebar}){
    const user = JSON.parse(localStorage.getItem("user"));  
    console.log(user.fullname);
    const [notifyOpen, setNotifyOpen] = useState(false);
    const notifyRef = useRef(false);
    const {logout} = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        function handleClickOutside(event){
            if(notifyRef.current && !notifyRef.current.contains(event.target)){
                setNotifyOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login", {replace: true});
    }

    return (
        <header className="navbar-fixed">
            <div className="navbar-inner">
                
                <div className="navbar-left">

                    <button className="sidebar-toggle" onClick={onToggleSidebar}>
                        <i className="bi bi-border-width"></i>
                    </button>

                    <img
                        src="\vite.svg"
                        alt="Logo"
                        className="navbar-logo"
                    />
                    <span className="navbar-title">Admin System</span>
                </div>

                <div className="navbar-right">
                    {/*<ThemeToggle/>*/}

                    <div className="navbar-notify" onClick={() => setNotifyOpen(!notifyOpen)} ref={notifyRef}>
                        <button className="navbar-icon">
                            <i className="bi bi-bell"></i>
                            <span className="notify-badge">3</span>
                        </button>
                        <div className={`dropdown-menu-custom notify-dropdown ${notifyOpen ? "show" : ""}`}>
                            <div className="dropdown-header">
                                Thông báo mới
                            </div>

                            <div className="notify-list">
                                <div className="notify-item">
                                    <i className="bi bi-info-circle"></i>
                                    <span>Thông báo số 1</span>
                                </div>
                                <div className="notify-item">
                                    <i className="bi bi-check-circle"></i>
                                    <span>Thông báo số 2</span>
                                </div>
                                <div className="notify-item">
                                    <i className="bi bi-exclamation-circle"></i>
                                    <span>Thông báo số 3</span>
                                </div>
                            </div>

                            <div className="dropdown-footer">
                                <a href="#">Xem thêm</a>
                            </div>
                        </div>
                    </div>

                    <div className="navbar-user dropdown-hover">
                        <img
                            src="\vite.svg"
                            alt="Logo"
                            className="navbar-avatar"
                        />
                        <span className="navbar-username" title={user.fullname}>
                            {user.fullname}
                        </span>
                        <i className="bi bi-chevron-down ms-1"></i>
                        <div className="dropdown-menu-custom">
                            <a className="dropdown-item" href="#">
                                <i className="bi bi-gear me-2"></i>
                                Cài đặt
                            </a>
                            <div className="dropdown-divider"></div>
                            <button className="dropdown-item text-danger" onClick={handleLogout}>
                                <i className="bi bi-box-arrow-right me-2"></i>
                                Đăng xuất
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </header>
    );
}

export default Navbar;