
import React, { useState, useEffect } from 'react';
import './src/App.css';

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

import { ProductListing } from './src/component/productlist';
import { ProductDetails } from './src/component/productdetails';
import { Cart } from './src/component/Cart';

function App() {
  const [categories, setCategories] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then(response => response.json())
      .then(data => setCategories(data))
      .catch(error => console.log(error));
  }, []);

  return (
    <BrowserRouter>
      <header>
        <h1>E-Commerce</h1>
        <div>
          <Link to="/cart">Cart ({cartItems.length})</Link>
        </div>
      </header>

      <nav>
        {categories.map(category => (
          <Link key={category} to={`/categories/${category}`}>
            {category}
          </Link>
        ))}
      </nav>

      <Routes>
        <Route path="/" element={<ProductListing />} />
        <Route path="/categories/:category" element={<ProductListing />} />

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')).render(<App />);