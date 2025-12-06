import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaSearch, FaMoon } from "react-icons/fa";

export default function Header({ search, setSearch }) {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <div>
      <input
        className="search-box"
        placeholder="Search note..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          borderColor: "#7b61ff",
        }}
      />

      <button
        style={{
          background: "#7b61ff",
          padding: "10px 20px",
          color: "white",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
        }}
      >
        ALL ▼
      </button>

      <button
        onClick={() => setDark(!dark)}
        style={{
          marginLeft: "10px",
          padding: "10px 12px",
          background: "transparent",
          border: "1px solid #7b61ff",
          color: "#7b61ff",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        <FaMoon />
      </button>
    </div>
  );
}
