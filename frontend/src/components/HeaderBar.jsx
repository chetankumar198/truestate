// src/components/HeaderBar.jsx
import SearchBar from "./SearchBar";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function HeaderBar({ params, update }) {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <header className="topbar">
      <div>
        <h1 className="topbar-title">Sales Management System</h1>
        <p className="topbar-subtitle">Retail sales overview and filters</p>
      </div>

      <div className="topbar-right">
        <SearchBar search={params.search} onChange={update} />
        <button
          className="theme-toggle"
          onClick={() => setDark(!dark)}
          title="Toggle dark mode"
        >
          {dark ? <LightModeIcon /> : <DarkModeIcon />}
        </button>
      </div>
    </header>
  );
}
