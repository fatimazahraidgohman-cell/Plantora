import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div>
        <div className="logo light"><Icon name="leaf" size={26} /> Plantora</div>
        <p>Bring Nature Into Your Space</p>
        <p className="small">hello@plantora.com · +212 600 000 000</p>
      </div>
      <div><h4>Quick Links</h4><Link to="/">Home</Link><Link to="/catalogue">Catalogue</Link><a href="#contact">Contact</a></div>
      <div><h4>Customer Care</h4><span>FAQ</span><span>Shipping</span><span>Returns</span></div>
    </footer>
  );
}
