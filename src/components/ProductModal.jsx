import { useEffect } from "react";
import Icon from "./Icon.jsx";
import PlantArt from "./PlantArt.jsx";
import Stars from "./Stars.jsx";
import { money } from "../data.js";
import { useStore } from "../store.jsx";

// Fenêtre (popup) de détails produit, affichée au-dessus de la page Catalogue
export default function ProductModal({ p, onClose }) {
  const { add } = useStore();
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        <div className="modal-art">
          {p.image ? <img className="photo" src={p.image} alt={p.name} /> : <PlantArt shape={p.shape} color={p.color} size={240} />}
        </div>
        <div className="modal-info">
          <span className="tag">{p.category}</span>
          <h2>{p.name}</h2>
          <Stars rating={p.rating} reviews={p.reviews} />
          <div className="price big">{money(p.price)}</div>
          <p className="muted">{p.desc}</p>
          <div className="facts">
            <div><b>Light</b>{p.light}</div>
            <div><b>Watering</b>{p.water}</div>
            <div><b>Difficulty</b>{p.difficulty}</div>
          </div>
          <h4>How to care</h4>
          <ul>{p.care.map((c) => <li key={c}>{c}</li>)}</ul>
          <button className="btn full" onClick={() => { add(p.id); onClose(); }}>Add to Cart · {money(p.price)}</button>
        </div>
      </div>
    </div>
  );
}
