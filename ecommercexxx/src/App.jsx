import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import About from "./pages/About";
import ProductDetail from "./pages/ProductDetail";
import Products from "./pages/Products";
import Wishlist from "./pages/Wishlist";
import { AuthProvider } from "./context/AuthContext";

function App() {
  const savedCart = localStorage.getItem('shoppingCart');
  let startingCart = [];

  if (savedCart != null) {
    startingCart = JSON.parse(savedCart);
  }
  const [cart, setCart] = useState(startingCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(function () {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    const newCart = cart.slice();

    let found = false;
    for (let i = 0; i < newCart.length; i++) {
      if (newCart[i].id === product.id) {
        newCart[i].quantity = newCart[i].quantity + 1;
        found = true;
        break;
      }
    }

    if (!found) {
      newCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    setCart(newCart);

    setToastMsg(product.name + " added to cart!");

    setTimeout(function () {
      setToastMsg(null);
    }, 3000);
  }

  function removeFromCart(productId) {
    const newCart = [];
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id !== productId) {
        newCart.push(cart[i]);
      }
    }
    setCart(newCart);
  }

  let cartItemCount = 0;
  for (let i = 0; i < cart.length; i++) {
    cartItemCount = cartItemCount + cart[i].quantity;
  }

  return (
    <AuthProvider>
      <Router>
        <div className="App">
        <Navbar
          cartCount={cartItemCount}
          onCartClick={function () { setIsCartOpen(true); }}
        />

        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/products" element={<Products onAddToCart={addToCart} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
          <Route path="/wishlist" element={<Wishlist onAddToCart={addToCart} />} />
        </Routes>

        <CartDrawer
          isOpen={isCartOpen}
          onClose={function () { setIsCartOpen(false); }}
          cartItems={cart}
          onRemove={removeFromCart}
        />

        <Toast message={toastMsg} />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
