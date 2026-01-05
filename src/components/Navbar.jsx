import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.scss";

export default function Navbar() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav className={`navbar ${darkMode ? "dark" : "light"}`}>
      <div className="navbar__logo">🎬 StreamVibe</div>
      <ul className="navbar__links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/movies">Movies & Shows</Link></li>
        <li><Link to="/support">Support</Link></li>
        <li><Link to="/subscriptions">Subscriptions</Link></li>
      </ul>
      <button onClick={toggleTheme} className="theme-btn">
        {darkMode ? "🌙" : "☀️"}
      </button>
    </nav>
  );
}
