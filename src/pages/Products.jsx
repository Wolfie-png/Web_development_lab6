import { useState, useEffect } from "react";

function Products() {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    fetch("/products.json")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  if (!products) return <p>Loading...</p>;

  return (
    <div>
      <h2>Products</h2>

      {products.map(product => (
        <div key={product.id} className="product">
          <span>{product.name}</span>
          <b>{product.price} EGP</b>
        </div>
      ))}
    </div>
  );
}

export default Products;
