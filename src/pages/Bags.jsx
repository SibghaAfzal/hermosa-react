import ProductCard from "../components/ProductCard";

import b1 from "../assets/Bags/b1.webp";
import b2 from "../assets/Bags/b2.webp";
import b3 from "../assets/Bags/b3.webp";
import b4 from "../assets/Bags/b4.webp";
import b5 from "../assets/Bags/b5.avif";
import b6 from "../assets/Bags/b6.jpg";
const bags = [
  {
    id: 13,
    image: b1,
    title: "HandBag",
    price: "$80"
  },
  {
    id: 14,
    image: b2,
    title: "Beige Hobo Bag",
    price: "$30"
  },
  {
    id: 15,
    image: b3,
    title: "Chocolate Brown SideBag",
    price: "$135"
  },
  {
    id: 16,
    image: b4,
    title: "Armpit Bag",
    price: "$98"
  },
  {
    id: 17,
    image: b5,
    title: "Shoulder Bag",
    price: "$132"
  },
  {
    id: 18,
    image: b6,
    title: " Bag with keychain",
    price: "$240"
  }
];
function Bags() {
  return (
    <div className="grid-page">
  {bags.map((item, index) => (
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

export default Bags;