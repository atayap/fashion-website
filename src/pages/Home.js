// src/pages/Home.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';
import home from './hero/fashion-collection.png'

const Home = () => {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate('/shop', { state: { searchQuery: search } });
    }
  };

  const handleFilterSelect = (filter) => {
    setSelectedFilter(filter);
    setShowFilters(false);
  };

  const filters = ['All', 'T-Shirt', 'Sweater', 'Jacket', 'Pants'];

  // Ambil 4 produk pertama untuk ditampilkan di homepage
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home">
      {/* Hero Section - Background default */}
      <div className="container">
        <section className="hero">
          <div className="hero-content">
            <h1>NEW</h1>
            <h1>COLLECTION</h1>
            <Link to="/shop" className="shop-now-btn">SHOP NOW</Link>
            
            {/* Search dengan Filters di dalam input */}
            <div className="home-search">
              <form onSubmit={handleSearch}>
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                  />
                  
                  <div 
                    className="filters-text"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    Filters
                  </div>
                  
                  {showFilters && (
                    <div className="filters-dropdown">
                      {filters.map((filter) => (
                        <div
                          key={filter}
                          className="filter-option"
                          onClick={() => handleFilterSelect(filter)}
                        >
                          {filter}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
          <div className="hero-image">
            <img 
                src={home} 
                alt="New Fashion Collection" 
                style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    borderRadius: '10px'
                }}
            />
          </div>
        </section>
      </div>

      {/* Products Section - Background #d4b996 */}
      <div className="home-products">
        <div className="container">
          <section className="products-section">
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Home;