import React from 'react';
import './ProductList.css';

const ProductList = ({ addToCart }) => {
  const products = [
    { id: 1, name: 'Laptop', price: 999, description: 'High-performance laptop' },
    { id: 2, name: 'Headphones', price: 199, description: 'Noise-cancelling headphones' },
    { id: 3, name: 'Mouse', price: 49, description: 'Wireless mouse' },
    { id: 4, name: 'Keyboard', price: 89, description: 'Mechanical keyboard' },
  ];

  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="products">
        {products.map(product => (
          <div key={product.id} className="product-card">
            {/* <h3>{product.name}</h3>
            <p>{product.description}</p> */}
            <p className="price">${product.price}</p>
            <button 
              onClick={() => addToCart(product)}
              className="add-to-cart-btn"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;