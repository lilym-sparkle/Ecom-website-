
import { Link } from "react-router-dom";
import SearchBar from "./searchBar";
import { useCart } from "../context/useCart";

function Header({ search, setSearch }) {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <Link to="/" className="site-logo">
        E-Commerce Store
      </Link>

      <SearchBar search={search} setSearch={setSearch} />

      <Link to="/cart" className="cart-link">
        🛒 Cart ({totalItems})
      </Link>
    </header>
  );
}

export default Header;
