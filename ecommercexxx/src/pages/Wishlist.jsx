import React, { useState } from 'react';
import './Wishlist.css';
import { MOCK_PRODUCTS } from '../products';
import WishlistItemCard from '../components/WishlistItemCard';
import Footer from '../components/Footer';

function Wishlist({ onAddToCart }) {
    // For demo purposes, we'll pick 4 items for the wishlist and 4 for "Just For You"
    const [wishlistItems, setWishlistItems] = useState([
        { ...MOCK_PRODUCTS[0], discount: 35, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500' }, // Gucci duffle bag (placeholder image)
        { ...MOCK_PRODUCTS[1], image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=500' }, // RGB cooler (placeholder image)
        { ...MOCK_PRODUCTS[2], image: 'https://images.unsplash.com/photo-1606232677274-123456789abc?w=500' }, // Gamepad
        { ...MOCK_PRODUCTS[3], image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500' }, // Satin jacket
    ].map((p, i) => {
        // Overriding mock data to closely match the image
        const names = ["Gucci duffle bag", "RGB liquid CPU Cooler", "GP11 Shooter USB Gamepad", "Quilted Satin Jacket"];
        const prices = [960, 1960, 550, 750];
        const beforePrices = [1160, null, null, null];
        const discounts = [35, null, null, null];
        return { ...p, id: `w-${i}`, name: names[i], price: prices[i], before_price: beforePrices[i], discount: discounts[i] };
    }));

    const justForYouItems = [
        { ...MOCK_PRODUCTS[4], image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500' }, // Laptop
        { ...MOCK_PRODUCTS[5], image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' }, // Monitor
        { ...MOCK_PRODUCTS[6], image: 'https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=500' }, // Red gamepad
        { ...MOCK_PRODUCTS[7], image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500' }, // Keyboard
    ].map((p, i) => {
        // Overriding mock data to closely match the image
        const names = ["ASUS FHD Gaming Laptop", "IPS LCD Gaming Monitor", "HAVIT HV-G92 Gamepad", "AK-900 Wired Keyboard"];
        const prices = [960, 1160, 560, 200];
        const beforePrices = [1160, null, null, null];
        const discounts = [35, null, null, null];
        const isNew = [false, false, true, false]
        return { ...p, id: `j-${i}`, name: names[i], price: prices[i], before_price: beforePrices[i], discount: discounts[i], isNew: isNew[i], rating: 5, reviewCount: 65 };
    });

    const handleRemoveFromWishlist = (id) => {
        setWishlistItems(wishlistItems.filter(item => item.id !== id));
    }

    const handleMoveAllToBag = () => {
        wishlistItems.forEach(item => {
            onAddToCart(item);
        });
        setWishlistItems([]);
    }

    return (
        <div className="wishlist-page">
            <div className="wishlist-section">
                <div className="wishlist-header">
                    <h2>Wishlist ({wishlistItems.length})</h2>
                    <button className="wishlist-header-btn" onClick={handleMoveAllToBag}>Move All To Bag</button>
                </div>

                <div className="wishlist-grid">
                    {wishlistItems.map(item => (
                        <WishlistItemCard
                            key={item.id}
                            product={item}
                            variant="wishlist"
                            onAddToCart={onAddToCart}
                            onRemove={handleRemoveFromWishlist}
                        />
                    ))}
                </div>
            </div>

            <div className="wishlist-section jfy-section">
                <div className="wishlist-header">
                    <div className="jfy-title">
                        <div className="red-rect"></div>
                        <h2>Just For You</h2>
                    </div>
                    <button className="wishlist-header-btn">See All</button>
                </div>

                <div className="wishlist-grid">
                    {justForYouItems.map(item => (
                        <WishlistItemCard
                            key={item.id}
                            product={item}
                            variant="just-for-you"
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>
            </div>

            <div className='footer' style={{ marginTop: '4rem' }}>
                <Footer />
            </div>
        </div>
    );
}

export default Wishlist;
