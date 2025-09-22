import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <nav className="bg-yellow-400 p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        🛍️ MyShop
      </Link>
      <div className="space-x-6">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/cart" className="hover:underline">
          Cart ({cartItems.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
