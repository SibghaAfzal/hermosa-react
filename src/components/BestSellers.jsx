
import "./BestSellers.css";
import ProductCard from "./ProductCard";
import products from "../data/Products";

function BestSellers() {
  return (
    <section className="best">
      <h2>Best Sellers</h2>

      <div className="grid-page">
        {products.slice(0,6).map((item)=>(
          <ProductCard
            key={item.id}
            id={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
            type="cart"
          />
        ))}
      </div>
    </section>
  );
}

export default BestSellers;

