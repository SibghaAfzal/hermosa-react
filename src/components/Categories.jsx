import "./Categories.css";
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";


import e1 from "../assets/Earrings/e1.webp";
import b1 from "../assets/Bags/b1.webp";
import w1 from "../assets/Watches/w1.jpg";

function Categories() {
  const navigate = useNavigate();
  return (
    <section className="categories">
      <h2>Featured Products</h2>

      <div className="grid">
       <ProductCard
  image={e1}
  title="Earrings"
  type="explore"
  onClick={() => navigate("/earrings")}
/>
       <ProductCard
  image={b1}
  title="Bags"
  type="explore"
  onClick={() => navigate("/bags")}
/>
<ProductCard
  image={w1}
  title="Watches"
  type="explore"
  onClick={() => navigate("/watches")}
/>
      </div>
    </section>
  );
}

export default Categories;