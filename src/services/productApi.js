
const BASE_URL = "https://dummyjson.com";

export async function getCategories() {
  const response = await fetch(`${BASE_URL}/products/category-list`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
}

export async function getProductsByCategory(category) {
  const response = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=0`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products by category");
  }

  const data = await response.json();
  return data.products;
}

export async function getProducts() {
  const response = await fetch(`${BASE_URL}/products?limit=0`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();
  return data.products;
}

export async function getProductById(id) {
  const response = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product details");
  }

  const data = await response.json();

  return data;
}


export async function searchProducts(query) {
  const response = await fetch(
    `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to search products");
  }

  const data = await response.json();

  return data.products;
}
