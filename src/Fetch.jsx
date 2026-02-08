import React, { useEffect, useState } from "react";

const Fetch = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [noResult, setNoResult] = useState(false);

  // Load all products on first render
  useEffect(() => {
    loadAllProducts();
  }, []);

  const loadAllProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://dummyjson.com/products?limit=100");
      const result = await response.json();
      setProducts(result.products);
      setLoading(false);
    } catch {
      setError("Failed to load products.");
    }
  };

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() === "") {
        loadAllProducts();
      } else {
        searchProducts();
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const searchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${search}`
      );
      const result = await response.json();
      setProducts(result.products);
      setNoResult(result.products.length === 0);
      setLoading(false);
    } catch {
      setError("Search failed.");
    }
  };

  // Add to cart function
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (!exists) {
      setCart([...cart, product]);
      alert(`${product.title} added to cart!`);
    } else {
      alert("Item already added!");
    }
  };

  return (
    <div>
      <h1>Products</h1>

      {/* Cart Count */}
      <h3> Cart: {cart.length} items</h3>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <h3>Loading...</h3>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {noResult && !loading && <p>No products found</p>}

      <div className="myproduct">
        {products.map((product) => (
          <div key={product.id} className="card">
            <img src={product.thumbnail} alt={product.title} />

            <h2>{product.title}</h2>
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Rating:</strong> ⭐{product.rating}</p>
            <p>{product.description}</p>

            {/* Add-to-cart button */}
            <button
              className="cart-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Fetch;
