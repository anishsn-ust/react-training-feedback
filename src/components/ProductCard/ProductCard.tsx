import React from 'react'
import type { Product } from '../../model/Product.model';
import './ProductCard.css';
type Props = {
  product: Product;
  addToCart: (product: Product) => void;
};

const ProductCard: React.FC<Props> = ({ product, addToCart }) => {
  return (
      <div key={product.id} className='card-container'>
        <img src={product.image} alt={product.title} className='product-image' />
        <h4>{product.title}</h4>
        <p>
        <strong>${product.price}</strong>
        </p>
        <button onClick={() => addToCart(product)}  className='add-to-cart-button'>
        Add to Cart
        </button>
    </div>
            
  )
}

export default ProductCard