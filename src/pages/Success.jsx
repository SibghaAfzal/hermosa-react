
import "./Success.css";
import { Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";

function Success() {
  return (
    <section className="success-page">

      <div className="success-card">

        <FiCheckCircle className="success-icon" />

        <h1>Order Confirmed!</h1>

        <p>
          Thank you for shopping with Hermosa.
          Your order has been placed successfully.
        </p>

        <div className="delivery-box">
          <h3>Estimated Delivery</h3>
          <p>3–5 Business Days</p>
        </div>

        <Link to="/">
          <button className="continue-btn">
            Continue Shopping
          </button>
        </Link>

      </div>

    </section>
  );
}

export default Success;
