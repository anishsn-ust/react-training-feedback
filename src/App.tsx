import React, { useEffect, useState, useRef } from 'react';
import type { Product } from './model/Product.model';
import { useFetch } from './hooks/useFetch';
import ProductCard from './components/ProductCard/ProductCard';
import CartPage from './pages/CartPage/CartPage';
import './App.css';

function EcommerceApp() {
  const [products, setProducts] = useState([]); // products list
  const { data, loading, error } = useFetch('https://fakestoreapi.com/products');
  useEffect(() => {
    if (data) {
      setProducts(data);
    }
  }, [data]);
  const [cart, setCart] = useState<Product[]>([]); // cart state

  // Function to add a product to the cart
  const addToCart = (product: Product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  // Update products when data changes
  
  return (
    <div className="app">
      <h2>🛒 E-Commerce Store</h2>


      {/* Product List */}
          <h3>Products</h3>
          {products.length > 0 ? (
            <div className='container'>
              {products.map((product:Product) => (
                <ProductCard key={product.id} product={product} addToCart={addToCart} />
              ))}
            </div>
          ) : (
            <p>No products found.</p>
          )}
          <hr />
          <CartPage
            carts={cart}
            increaseQty={(id) => {
              setCart((prevCart) =>
                prevCart.map((item) =>
                  item.id === id ? { ...item, quantity: item.quantity + 1 } : item
                )
              );
            }}
            decreaseQty={(id) => {
              setCart((prevCart) =>
                prevCart.map((item) =>
                  item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
              );
            }}
            removeFromCart={(id) => {
              setCart((prevCart) => prevCart.filter((item) => item.id !== id));
            }}
            subtotal={cart.reduce((acc, item) => acc + item.price * item.quantity, 0)}
            discount={0}
            checkout={(isCheckedOut) => {
              if (isCheckedOut) {
                // Handle checkout logic
              }
            }}
          />
</div>
         

      
  );
}

export default EcommerceApp;