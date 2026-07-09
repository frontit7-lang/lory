import "./Cart.css";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2 className="empty">Your cart is empty</h2>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>${item.price}</p>

                <div className="quantity">
                  <button onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>
                </div>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-total">
            <h2>Total: ${total.toFixed(2)}</h2>
          </div>
          <Link to="/checkout" className="checkout-btn">
  Proceed to Checkout
</Link>
        </>
      )}
    </section>
  );
}

export default Cart;