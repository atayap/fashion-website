// src/pages/Shop.js
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Shop.css';

const Shop = () => {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const location = useLocation();

  // Handle search query dari homepage
  useEffect(() => {
    if (location.state?.searchQuery) {
      setSearch(location.state.searchQuery);
    }
  }, [location.state]);

  // Filter products berdasarkan search dan category
  useEffect(() => {
    let result = products;
    
    // Filter by search
    if (search) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Filter by category
    if (selectedFilter !== 'All') {
      result = result.filter(product =>
        product.name.toLowerCase().includes(selectedFilter.toLowerCase())
      );
    }
    
    setFilteredProducts(result);
  }, [search, selectedFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search logic sudah handled oleh useEffect di atas
  };

  const handleFilterSelect = (filter) => {
    setSelectedFilter(filter);
    setShowFilters(false);
  };

  const filters = ['All', 'T-Shirt', 'Sweater', 'Jacket', 'Pants'];

  return (
    <div className="shop">
      <div className="container">
        <h1 className="shop-title">SHOP</h1>
        
        {/* Search dengan Filters - NOW FULL WIDTH */}
        <div className="shop-search-container">
          <form onSubmit={handleSearch}>
            <div className="search-container">
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              
              {/* Tulisan Filters di dalam input (kanan) */}
              <div 
                className="filters-text"
                onClick={() => setShowFilters(!showFilters)}
              >
                Filters
              </div>
              
              {/* Dropdown Filters */}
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

        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;