import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Bring nature into your everyday space</h1>
          <p>Thoughtfully selected indoor plants with clear care guidance, delivered simply and with care.</p>
          <div className="hero-cta">
            <Link to="/catalogue" className="btn">Find Your Plant</Link>
          </div>
        </div>
      </section>

      <section className="section features">
        {[["Easy care guides", "Every plant comes with simple, clear instructions."], ["Safe delivery", "Packed carefully so your plant arrives healthy."], ["Fair prices", "Quality plants without the extra cost."]].map(([t, d]) => (
          <div key={t}><h3>{t}</h3><p>{d}</p></div>
        ))}
      </section>
    </>
  );
}