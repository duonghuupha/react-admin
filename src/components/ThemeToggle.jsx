import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button className="navbar-icon"
            onClick={toggleTheme}
            title="Toggle theme"
        >
            <i className={`bi ${theme === "light" ? "bi-moon" : "bi-sun"}`} />
        </button>
    );
}
