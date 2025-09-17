import React from 'react'
import type { Product } from '../../model/Product.model';
import './CartPage.css';

type Props = {
    carts: Product[],
    increaseQty: (id: number) => void,
    decreaseQty: (id: number) => void,
    removeFromCart: (id: number) => void,
    subtotal: number,
    discount?: number, // optional, default to 0 if not provided
    checkout: (isCheckedOut: boolean) => void
}
const CartPage: React.FC<Props> = ({ carts, increaseQty, decreaseQty, removeFromCart, subtotal, discount = 0, checkout }) => {
  const discountedTotal = subtotal * (1 - discount / 100);


return (
  carts.length > 0 ? (
    <div>
      <ul>
        {carts.map((item) => (
          <li key={item.id} className='cart-item'>
            {item.title} - ${item.price.toFixed(2)} × {item.quantity}
            <div style={{ marginTop: '5px' }}>
              <button
                onClick={() => decreaseQty(item.id)}
                className='decrease-button'
              >
                -
              </button>
              <button
                onClick={() => increaseQty(item.id)}
                className='increase-button'
              >
                +
              </button>
              <button
                onClick={() => removeFromCart(item.id)}
                className='remove-button'
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <h4>Subtotal: ${subtotal.toFixed(2)}</h4>
      {discount > 0 && <h4>Discount Applied: {discount}%</h4>}
      <h3>Final Total: ${discountedTotal.toFixed(2)}</h3>
      <button
        onClick={() => checkout(true)}
        className='checkout-button'>
        Proceed to Checkout
      </button>
    </div>
  ) : (
    <p>Your cart is empty.</p>
  )
);
}

export default CartPage