import "./Checkout.css";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

function Checkout() {
  const { cartItems, setCartItems } = useCart();

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }

    if (!form.name || !form.address || !form.phone) {
      alert("Please fill all fields!");
      return;
    }

    const message = `🛒 New Order

👤 Name: ${form.name}
🏠 Address: ${form.address}
📞 Phone: ${form.phone}

🛍 Items:
${cartItems
  .map(
    (item) =>
      `- ${item.name} x${item.quantity} = $${item.price * item.quantity}`
  )
  .join("\n")}

💰 Total: $${total.toFixed(2)}
`;

    const whatsappNumber = "YOUR_NUMBER_HERE"; // بدون +

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");

    // تفريغ السلة
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  return (
    <section className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-container">

        <form onSubmit={handleOrder} className="checkout-form">

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <button type="submit">
            Send Order on WhatsApp
          </button>

        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div key={item.id} className="summary-item">
              <span>{item.name}</span>
              <span>
                {item.quantity} x ${item.price}
              </span>
            </div>
          ))}

          <h3>Total: ${total.toFixed(2)}</h3>
        </div>

      </div>
    </section>
  );

}
export default Checkout;