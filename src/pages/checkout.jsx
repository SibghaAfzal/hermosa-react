
import "./Checkout.css";
import { useState } from "react";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Checkout() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    zip: "",
    payment: "Cash on Delivery",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = (e) => {
    e.preventDefault();

    const values = Object.values(form);

    if (values.some((value) => value === "")) {
      toast.error("Please complete all fields.");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    toast.success("Order placed successfully!");

    clearCart();

    setTimeout(() => {
      navigate("/success");
    }, 2000);
  };

  return (
    <section className="checkout-page">
      <div className="checkout-container">

        <form className="checkout-form" onSubmit={placeOrder}>

          <h2>Billing Details</h2>

          <div className="two-inputs">
            <input
              name="firstName"
              placeholder="First Name"
              onChange={handleChange}
            />

            <input
              name="lastName"
              placeholder="Last Name"
              onChange={handleChange}
            />
          </div>

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Shipping Address"
            onChange={handleChange}
          />

          <div className="two-inputs">
            <input
              name="city"
              placeholder="City"
              onChange={handleChange}
            />

            <input
              name="country"
              placeholder="Country"
              onChange={handleChange}
            />
          </div>

          <input
            name="zip"
            placeholder="ZIP Code"
            onChange={handleChange}
          />

          <select
            name="payment"
            value={form.payment}
            onChange={handleChange}
          >
            <option>Cash on Delivery</option>
            <option>Credit Card</option>
            <option>Debit Card</option>
          </select>

          <button type="submit" className="checkout-btn">
            Place Order
          </button>

        </form>

        <div className="order-summary">

          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>

              <span>
                $
                {(Number(item.price.replace("$", "")) * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <hr />

          <h3>Total Items: {totalItems}</h3>

          <h2>Total: ${totalPrice.toFixed(2)}</h2>

        </div>

      </div>
    </section>
  );
}

export default Checkout;
