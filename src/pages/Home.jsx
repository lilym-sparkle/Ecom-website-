
import { useState, useEffect } from "react";
import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory
} from "../services/productApi";

import ProductList from "../components/ProductList";
import Header from "../components/Header";
import Loader from "../components/Loader";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      setCategoryError("");

      try {
        const data = await getCategories();

        if (!ignore) {
          setCategories(data);
        }
      } catch (err) {
        if (!ignore) {
          setCategoryError(err.message);
        }
      }
    }

    loadCategories();

    return () => {
      ignore = true;
    };
  }, [retryCount]);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        let data;

        if (search.trim()) {
          data = await searchProducts(search.trim());

          if (category !== "all") {
            data = data.filter(
              (product) => product.category === category
            );
          }
        } else if (category !== "all") {
          data = await getProductsByCategory(category);
        } else {
          data = await getProducts();
        }

        if (!ignore) {
          setProducts(data);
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

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [search, category, retryCount]);

  return (
    <div>
      <Header search={search} setSearch={setSearch} />

      <h1>Our Products</h1>

      <div className="filter-section">
        <label htmlFor="category">Filter by Category:</label>

        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Products</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item.replace(/-/g, " ")}
            </option>
          ))}
        </select>
      </div>

      {categoryError && (
        <p role="alert">
          Could not load categories: {categoryError}
        </p>
      )}

      {loading ? (
        <Loader message="Loading products..." />
      ) : error ? (
        <div className="error-message" role="alert">
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button onClick={() => setRetryCount((count) => count + 1)}>
            Try Again
          </button>
        </div>
      ) : products.length === 0 ? (
        <p>No products found. Try another search or category.</p>
      ) : (
        <ProductList products={products} />
      )}
    </div>
  );
}

export default Home;
