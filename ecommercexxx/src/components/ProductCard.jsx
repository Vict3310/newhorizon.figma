import './productcard.css'
import viewmore from '../icons/Quick View.svg'
import whishlist from '../icons/heart small.svg'
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const renderStars = (rating) => {
    if (!rating) return null;
    
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="star" />)
    }
    
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star" />)
    }
    
    // Fill remaining with empty stars
    const remainingStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} className="star" style={{ color: '#ddd' }} />)
    }
    
    return stars
  }

  const handleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  }

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    }
  }

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  }

  return (
    <div className="productcard" onClick={handleCardClick}>
      <img src={product.image} alt={product.name} className='imggg'/>
      {product.discount && (
        <span className="discount-badge">-{product.discount}%</span>
      )}
      <button onClick={handleAddToCart}>Add to Cart</button>
      <div className="productcard-icons">
        <img 
          src={viewmore} 
          alt="Quick view" 
          className="productcard-icon"
          onClick={handleCardClick}
        />
        <img 
          src={whishlist} 
          alt="Add to wishlist" 
          className={`productcard-icon ${isWishlisted ? 'wishlisted' : ''}`}
          onClick={handleWishlist}
        />
      </div>
       
      <h3 className="product-name">{product.name}</h3>
      <p className="product-category">{product.category}</p>
      <div className='price'>
        <p className="product-price"><strong>${product.price?.toFixed(2)}</strong></p>
        {product.before_price && (
          <p className="product-before-price">${product.before_price?.toFixed(2)}</p>
        )}
      </div>
      {product.rating && (
        <div className="rating">
          {renderStars(product.rating)}
          <span>{product.rating?.toFixed(1)}</span>
        </div>
      )}
      
    </div>
  );
}

export default ProductCard;
