import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl"><Link to="/">E-Shop</Link></h1>
      <nav className="space-x-4">
        <Link to="/products">Products</Link>
        <Link to="/checkout">Cart ({totalQuantity})</Link>
      </nav>
    </header>
  );
}

export default Header;
