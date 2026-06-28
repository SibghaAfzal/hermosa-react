import ProductCard from "../components/ProductCard";

import w1 from "../assets/Watches/w1.jpg";
import w2 from "../assets/Watches/w2.webp";
import w3 from "../assets/Watches/w3.avif";
import w4 from "../assets/Watches/w4.avif";
import w5 from "../assets/Watches/w5.jpg";
import w6 from "../assets/Watches/w6.webp";
const watches = [
  {
    id: 7,
    image: w1,
    title: "Heart strap Watch",
    price: "$225"
  },
  {
    id:8,
    image: w2,
    title: "Simple Rose Watch",
    price: "$130"
  },
  { 
    id:9,
    image: w3,
    title: "Rose Gold Watch",
    price: "$235"
  },
  {
    id:10,
    image: w4,
    title: "Simple Elegant Watch",
    price: "$128"
  },
  {
    id:11,
    image: w5,
    title: "Pearl Strap Watch",
    price: "$312"
  },
  {
    id:12,
    image: w6,
    title: "Elegant single Stap Watch",
    price: "$240"
  }
];
function Watches() {
  return (
  <div className="grid-page">
  {watches.map((item, index) => (
    <ProductCard
      id={item.id}
      key={index}
      image={item.image}
      title={item.title}
      price={item.price}
      type="cart"
    />
  ))}
</div>
  );
}

export default Watches;