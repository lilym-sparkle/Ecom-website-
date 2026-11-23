
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <h3>{product.title}</h3>

      <p className="price">${product.price}</p>
      <p>⭐ {product.rating}</p>
      <p className="discount">
        {product.discountPercentage}% OFF
      </p>

      <Link to={`/product/${product.id}`}>
        <button>View Details</button>
      </Link>

      <button
        onClick={() => addToCart(product)}
        disabled={product.stock <= 0}
      >
        {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
