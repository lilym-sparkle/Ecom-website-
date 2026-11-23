
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalItems,
    totalAmount,
  } = useCart();

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/">Continue Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>Price: ${item.price}</p>

                <div className="quantity-controls">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    disabled={item.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>

                <p>
                  Subtotal: $
                  {(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total Items: {totalItems}</p>
            <h3>Total Amount: ${totalAmount.toFixed(2)}</h3>
          </div>

          <Link to="/">Continue Shopping</Link>
        </>
      )}
    </div>
  );
}

export default Cart;
