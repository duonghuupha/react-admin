import ThemeToggle from './ThemeToggle';

function Navbar({onToggleSidebar}){
    const username = "Nguyen Van Ten Rat La Dai De Test Ellipsis"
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
                    <ThemeToggle/>
                    <button className="navbar-icon">
                        <i className="bi bi-bell"></i>
                    </button>
                    <div className="navbar-user">
                        <img
                            src="\vite.svg"
                            alt="Logo"
                            className="navbar-avatar"
                        />
                        <span className="navbar-username" title={username}>
                            {username}
                        </span>
                    </div>
                </div>

            </div>
        </header>
    );
}

export default Navbar;