
import "./Search.css";
import { useState } from "react";

import ProductCard from "../components/ProductCard";
import products from "../data/Products";

function Search() {
  const [search, setSearch] = useState("");
  

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="search-page">

      <h1>Search Products</h1>

      <input
        type="text"
        placeholder="Search earrings, bags or watches..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="grid-page">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
              type="cart"
            />
          ))
        ) : (
          <h2>No products found.</h2>
        )}

      </div>

    </section>
  );
}

export default Search;

