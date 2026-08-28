import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        color: "white",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0 }}>  News Explorer</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Headlines
        </Link>

        <Link to="/categories" style={{ color: "white", textDecoration: "none" }}>
          Categories
        </Link>

        <Link to="/bookmarks" style={{ color: "white", textDecoration: "none" }}>
          Bookmarks
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;