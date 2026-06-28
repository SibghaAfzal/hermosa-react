import "./Navbar.css";
import { FiSearch, FiUser, FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
function Navbar() {
  const { totalItems } = useCart();
  return (
    <header className="header">
      <div className="topbar">
        Complimentary Shipping on Orders Above $100
      </div>

      <div className="nav">
        <div className="logo">HERMOSA</div>

        <div className="links">
          <Link to="/">Home</Link>
<Link to="/earrings">Earrings</Link>
<Link to="/bags">Bags</Link>
<Link to="/watches">Watches</Link>
        </div>

        <div className="icons">
          <Link to="/search">
  <FiSearch />
</Link>
          <Link to="/login">
    <FiUser />
</Link>
          <Link to="/cart" className="cart-icon">

    <FiShoppingBag />

    {totalItems > 0 && (
        <span className="cart-badge">
            {totalItems}
        </span>
    )}

</Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;