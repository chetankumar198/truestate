// src/components/SearchBar.jsx
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar({ search, onChange }) {
  return (
    <div className="search-wrapper">
      <SearchIcon className="search-icon" />
      <input
        className="search-input-modern"
        type="text"
        placeholder="Search name, phone..."
        value={search}
        onChange={(e) => onChange("search", e.target.value)}
      />
    </div>
  );
}
