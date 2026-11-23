
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productApi";
import { useCart } from "../context/useCart";
import Loader from "../components/Loader";

function ProductDetails() {
  const { addToCart } = useCart();
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        const data = await getProductById(id);

        if (!ignore) {
          setProduct(data);
          setSelectedImage(data.images?.[0] || data.thumbnail);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

if (loading) {
  return <Loader message="Loading product details..." />;
}

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div className="details-page">
      <Link to="/">← Back to Products</Link>

      <div className="product-details">
        <div className="product-gallery">
          <img
            src={selectedImage}
            alt={product.title}
            className="main-product-image"
          />

          <div className="thumbnail-list">
            {(product.images?.length
              ? product.images
              : [product.thumbnail]
            ).map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.title} view ${index + 1}`}
                onClick={() => setSelectedImage(image)}
                className="thumbnail-image"
              />
            ))}
          </div>
        </div>

        <div className="product-info">
          <h1>{product.title}</h1>

          <p>Brand: {product.brand || "Not specified"}</p>

          <p>Category: {product.category}</p>

          <p>⭐ Rating: {product.rating}</p>

          <h2>${product.price}</h2>

          <p className="discount">
            {product.discountPercentage}% OFF
          </p>

          <p>{product.description}</p>

          <p>
            Availability:{" "}
            {product.stock > 0
              ? `In Stock (${product.stock} available)`
              : "Out of Stock"}
          </p>

          <button
            className="details-cart-button"
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
          >
            {product.stock > 0
              ? "Add to Cart"
              : "Out of Stock"}
          </button>

          <Link to="/cart">
            <button className="details-cart-button">
              View Cart
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
