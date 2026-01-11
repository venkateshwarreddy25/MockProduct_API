import { useEffect, useState } from "react";
import "./App.css";

export default function FakeApiShopping() {
  const [getProduct1, SetProduct] = useState([]);
  const [getProduct2, GSetProduct] = useState(10);
  const [Error, SetError] = useState("");

  useEffect(() => {
    async function FakeApi() {
      try {
        const Api = await fetch("https://fakestoreapi.com/products");
        const response = await Api.json();
        SetProduct(response);
      } catch (e) {
        SetError(e.message);
      }
    }
    FakeApi();
  }, []);

  const GetProducts = getProduct1.slice(0, getProduct2);

  return (
    <div className="container">
      <h1>Modern React Shopping App</h1>

      {Error && <p className="error">{Error}</p>}

      <div className="products">
        {GetProducts.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p className="category">{p.category}</p>
            <p className="price">${p.price}</p>
          </div>
        ))}
      </div>

      {getProduct2 < getProduct1.length && (
        <button className="load-btn" onClick={() => GSetProduct(v => v + 10)}>
          Get More
        </button>
      )}
    </div>
  );
}
