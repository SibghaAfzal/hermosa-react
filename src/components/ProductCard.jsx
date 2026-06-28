import "./ProductCard.css";
import { FaShoppingBag } from "react-icons/fa";
import { useCart } from "../Context/CartContext";

function ProductCard({
  id,
  image,
  title,
  price,
  type,
  onClick,
}) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={image} alt={title} />

      <div className="info">
        <h3>{title}</h3>

        {price && <p>{price}</p>}

        {type === "explore" ? (
          <button onClick={onClick}>
            Explore
          </button>
        ) : (
          <button
            onClick={() =>
              addToCart({
                id,
                image,
                title,
                price,
              })
            }
          >
            <FaShoppingBag />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductCard;