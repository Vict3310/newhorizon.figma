import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaHeart, FaTruck, FaUndo } from 'react-icons/fa';
import './ProductDetail.css';
import Footer from '../components/Footer';
import { MOCK_PRODUCTS } from '../products';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || 'black');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return <div>Product not found</div>;
  }

  // Use product images array or fallback to single image
  const images = product.images && product.images.length > 0 
    ? product.images 
    : [product.image, product.image, product.image, product.image];
  
  const sizes = product.sizes || ['XS', 'S', 'M', 'L', 'XL'];
  const colors = product.colors || ['black', 'red'];

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({
        ...product,
        selectedSize,
        selectedColor,
        quantity
      });
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  // Render star rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        style={{ color: i < Math.round(rating) ? '#FFD700' : '#ddd' }} 
      />
    ));
  };

  return (
    <div className="product-detail-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/">{product.category}</Link> / <span>{product.name}</span>
      </div>

      <div className="product-detail-container">
        <div className="product-images">
          <div className="thumbnail-list">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className={selectedImage === index ? 'active' : ''}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
          <div className="main-image">
            <img src={images[selectedImage]} alt={product.name} />
          </div>
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <div className="rating">
            <div className="stars">
              {renderStars(product.rating)}
            </div>
            <span>({product.reviewCount || 0} Reviews)</span>
            <span className="stock">{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
          </div>

          <div className="price">
            <span className="current-price">${product.price?.toFixed(2)}</span>
            {product.before_price && (
              <span className="old-price">${product.before_price?.toFixed(2)}</span>
            )}
            {product.discount && (
              <span className="discount-badge">-{product.discount}%</span>
            )}
          </div>

          <p className="description">
            {product.fullDescription || product.description}
          </p>

          {/* Color and Size Options */}
          <div className="options">
            {colors.length > 1 && (
              <div className="option-group">
                <label>Colours:</label>
                <div className="color-options">
                  {colors.map((color, index) => (
                    <button
                      key={index}
                      className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                      style={{ background: color }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {sizes.length > 0 && sizes[0] !== 'One Size' && (
              <div className="option-group">
                <label>Size:</label>
                <div className="size-options">
                  {sizes.map(size => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="buy-btn">Buy Now</button>
            <button className="add-to-cart-btn" onClick={handleAddToCart}>Add To Cart</button>
            <button 
              className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={handleWishlist}
            >
              <FaHeart />
            </button>
          </div>

          <div className="delivery-info">
            <div className="info-item">
              <FaTruck />
              <div>
                <strong>Free Delivery</strong>
                <p>Enter your postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="info-item">
              <FaUndo />
              <div>
                <strong>Return Delivery</strong>
                <p>Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Section */}
      {product.specifications && Object.keys(product.specifications).length > 0 && (
        <div className="specifications-section">
          <h2>Specifications</h2>
          <div className="specifications-table">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="spec-row">
                <span className="spec-label">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="spec-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="reviews-section">
          <h2>Customer Reviews</h2>
          <div className="reviews-list">
            {product.reviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <span className="review-user">{review.user}</span>
                  <div className="review-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="review-comment">{review.comment}</p>
                <div className="review-footer">
                  <span className="review-date">{review.date}</span>
                  {review.helpful && (
                    <span className="review-helpful">{review.helpful} people found this helpful</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products Section */}
      <div className="related-section">
        <h2>Related Products</h2>
        <div className="related-products">
          {MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map(p => (
              <Link to={`/product/${p.id}`} key={p.id} className="related-card">
                {p.discount && <span className="discount-badge">-{p.discount}%</span>}
                <img src={p.image} alt={p.name} />
                <button className="add-to-cart-btn" onClick={(e) => {
                  e.preventDefault();
                  onAddToCart && onAddToCart(p);
                }}>Add To Cart</button>
                <h3>{p.name}</h3>
                <div className="price-row">
                  <span className="current-price">${p.price?.toFixed(2)}</span>
                  {p.before_price && (
                    <span className="old-price">${p.before_price?.toFixed(2)}</span>
                  )}
                </div>
                <div className="rating">
                  {renderStars(p.rating)}
                  <span>({p.reviewCount || 0})</span>
                </div>
              </Link>
            ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
