import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaHeart, FaSearch, FaFilter, FaThLarge, FaList } from 'react-icons/fa';
import './Products.css';
import Footer from '../components/Footer';
import { MOCK_PRODUCTS } from '../products';

const Products = ({ onAddToCart }) => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [filteredProducts, setFilteredProducts] = useState(MOCK_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get unique categories
  const categories = ['All', ...new Set(MOCK_PRODUCTS.map(p => p.category))];

  // Filter and sort products
  useEffect(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Price filter
    result = result.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory, sortBy, priceRange]);

  const renderStars = (rating) => {
    if (!rating) return null;
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        style={{ color: i < Math.round(rating) ? '#FFD700' : '#ddd', fontSize: '0.75rem' }} 
      />
    ));
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <span>Products</span>
        </div>
        <h1>All Products</h1>
      </div>

      <div className="products-container">
        {/* Sidebar Filters */}
        <aside className={`filter-sidebar ${isFilterOpen ? 'open' : ''}`}>
          <div className="filter-header">
            <h2><FaFilter /> Filters</h2>
            <button className="close-filter" onClick={() => setIsFilterOpen(false)}>×</button>
          </div>

          {/* Category Filter */}
          <div className="filter-section">
            <h3>Category</h3>
            <div className="category-list">
              {categories.map((category) => (
                <label key={category} className="category-item">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === category}
                    onChange={() => setSelectedCategory(category)}
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div className="filter-section">
            <h3>Price Range</h3>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              />
              <span>to</span>
              <input
                type="number"
                placeholder="Max"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              />
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="price-slider"
            />
          </div>

          {/* Rating Filter */}
          <div className="filter-section">
            <h3>Rating</h3>
            <div className="rating-filters">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="rating-item">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        // Could add rating filter logic here
                      }
                    }}
                  />
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        style={{ color: i < rating ? '#FFD700' : '#ddd', fontSize: '0.7rem' }} 
                      />
                    ))}
                  </div>
                  <span>& Up</span>
                </label>
              ))}
            </div>
          </div>

          <button 
            className="clear-filters"
            onClick={() => {
              setSelectedCategory('All');
              setPriceRange([0, 1000]);
              setSearchQuery('');
              setSortBy('default');
            }}
          >
            Clear All Filters
          </button>
        </aside>

        {/* Main Content */}
        <main className="products-main">
          {/* Toolbar */}
          <div className="products-toolbar">
            <div className="toolbar-left">
              <button className="filter-toggle" onClick={() => setIsFilterOpen(true)}>
                <FaFilter /> Filters
              </button>
              <p className="results-count">{filteredProducts.length} products found</p>
            </div>

            <div className="toolbar-right">
              {/* Search */}
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <FaSearch />
              </div>

              {/* Sort */}
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="default">Default Sorting</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
                <option value="rating">Rating: High to Low</option>
              </select>

              {/* View Mode */}
              <div className="view-toggle">
                <button 
                  className={viewMode === 'grid' ? 'active' : ''} 
                  onClick={() => setViewMode('grid')}
                >
                  <FaThLarge />
                </button>
                <button 
                  className={viewMode === 'list' ? 'active' : ''} 
                  onClick={() => setViewMode('list')}
                >
                  <FaList />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid/List */}
          <div className={`products-${viewMode}`}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div key={product.id} className="product-item">
                  <Link to={`/product/${product.id}`} className="product-link">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                      {product.discount && (
                        <span className="discount-badge">-{product.discount}%</span>
                      )}
                      <button 
                        className="quick-add"
                        onClick={(e) => {
                          e.preventDefault();
                          onAddToCart && onAddToCart(product);
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                    <div className="product-details">
                      <span className="product-category">{product.category}</span>
                      <h3 className="product-name">{product.name}</h3>
                      <div className="product-rating">
                        {renderStars(product.rating)}
                        <span>({product.reviewCount || 0})</span>
                      </div>
                      <div className="product-price">
                        <span className="current-price">${product.price?.toFixed(2)}</span>
                        {product.before_price && (
                          <span className="old-price">${product.before_price?.toFixed(2)}</span>
                        )}
                      </div>
                      {viewMode === 'list' && product.description && (
                        <p className="product-description">{product.description}</p>
                      )}
                    </div>
                  </Link>
                </div>
              ))
            ) : (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search query</p>
                <button 
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange([0, 1000]);
                    setSearchQuery('');
                    setSortBy('default');
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
