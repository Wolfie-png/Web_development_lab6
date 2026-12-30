import { Link } from "react-router";

function NavBar() {
  return (
    <div className="nav-bar">
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
    </div>
  );
}

export default NavBar;
