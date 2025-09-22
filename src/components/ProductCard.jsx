import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="border p-4 rounded-lg shadow hover:shadow-lg">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-40 mx-auto"
        />
        <h2 className="font-bold mt-2 text-sm">{product.title}</h2>
      </Link>
      <p className="text-lg font-semibold mt-2">${product.price}</p>
      <button
        onClick={() => dispatch(addToCart(product))}
        className="bg-yellow-500 px-4 py-2 mt-3 rounded hover:bg-yellow-600"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;

