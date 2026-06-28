import ProductCard from "../components/ProductCard";

import e1 from "../assets/Earrings/e1.webp";
import e2 from "../assets/Earrings/e2.webp";
import e3 from "../assets/Earrings/e3.jpg";
import e4 from "../assets/Earrings/e4.jfif";
import e5 from "../assets/Earrings/e5.jfif";
import e6 from "../assets/Earrings/e6.jfif";

const earrings = [
  {
    id: 1,
    image: e1,
    title: "Classic jhumkas",
    price: "$25"
  },
  {
    id: 2,
    image: e2,
    title: "Traditional Jhumkas",
    price: "$30"
  },
  {
    id: 3,
    image: e3,
    title: "Heart Earrings",
    price: "$35"
  },
  {
    id: 4,
    image: e4,
    title: "Silver Mini Jhumkas",
    price: "$28"
  },
  {
    id: 5,
    image: e5,
    title: "Oxidized Earrings",
    price: "$32"
  },
  {
    id: 6,
    image: e6,
    title: "Pearl Stone Earrings",
    price: "$40"
  }
];
function Earrings() {
  return (
   <div className="grid-page">
  {earrings.map((item, index) => (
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

export default Earrings;