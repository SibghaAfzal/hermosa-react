import "./Cart.css";
import { FiTrash2, FiPlus, FiMinus } from "react-icons/fi";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();
const navigate = useNavigate();
  return (
    
    <section className="cart-page">
      <h1 className="cart-title">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty.</h2>
          <p>Add some beautiful products to get started.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-card" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-info">
                  <h3>{item.title}</h3>
                  <p>{item.price}</p>

                  <div className="quantity-box">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      <FiMinus />
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      <FiPlus />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <p>
              <span>Total Items</span>
              <span>{totalItems}</span>
            </p>

            <p>
              <span>Total Price</span>
              <span>${totalPrice.toFixed(2)}</span>
            </p>

            <button className="clear-btn" onClick={clearCart}>
              Empty Cart
            </button>
            <button
  className="checkout-btn"
  onClick={() => navigate("/checkout")}
>
  Proceed to Checkout
</button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;