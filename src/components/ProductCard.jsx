import Icon from "./Icon.jsx";
import PlantArt from "./PlantArt.jsx";
import Stars from "./Stars.jsx";
import { money } from "../data.js";
import { useStore } from "../store.jsx";

export default function ProductCard({ p, onOpen }) {
  const { add, favs, toggleFav } = useStore();
  const fav = favs.includes(p.id);
  return (
    <article className="card">
      <button className={"heart" + (fav ? " on" : "")} aria-label="Favorite" onClick={() => toggleFav(p.id)}>
        <Icon name="heart" size={18} fill={fav ? "currentColor" : "none"} />
      </button>
      {/* 📷 PHOTO DU PRODUIT: elle vient de  image  dans data.js */}
      <div className="thumb" onClick={() => onOpen(p)}>
        {p.image ? <img className="photo" src={p.image} alt={p.name} /> : <PlantArt shape={p.shape} color={p.color} size={130} />}
      </div>
      <h3 onClick={() => onOpen(p)}>{p.name}</h3>
      <Stars rating={p.rating} />
      <div className="price">{money(p.price)}</div>
      <button className="btn full" onClick={() => add(p.id)}>Add to Cart</button>
    </article>
  );
}