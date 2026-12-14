import { useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import ProductModal from "../components/ProductModal.jsx";
import { PRODUCTS } from "../data.js";

export default function Catalogue() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("popularity");
  const [sel, setSel] = useState(null);

  const list = PRODUCTS
    .filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : b.reviews - a.reviews);

  return (
    <div className="page">
      <h1>Our Plants</h1>
      <div className="toolbar" style={{ marginTop: 18 }}>
        <input placeholder="Search for plants..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="popularity">Sort by: Popularity</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
      {list.length === 0 ? <p className="muted">No plants found.</p> : (
        <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} onOpen={setSel} />)}</div>
      )}
      {sel && <ProductModal p={sel} onClose={() => setSel(null)} />}
    </div>
  );
}