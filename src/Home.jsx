import React from "react";
import { Link } from "react-router-dom";
// import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">ProductFinder</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>Find The Best Products Instantly</h1>
        <p>Search from thousands of products using our smart product finder system.</p>

        <Link to="/products">
          <button className="btn-primary">Search Products</button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🔍 Smart Search</h3>
          <p>Instant search results with auto suggestions.</p>
        </div>

       <div className="feature-card">
  <h3>ℹ️ About our website</h3>
  <p>
    ProductFinder helps you browse thousands of items with instant search,
    product details, ratings, and an easy add-to-cart system.
  </p>
</div>


        <div className="feature-card">
          <h3>📦 Product Details</h3>
          <p>Get ratings, pricing, and full product information.</p>
        </div>
      </section>

    </div>
  );
};

export default Home;
