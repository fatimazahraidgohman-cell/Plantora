import { Link, NavLink } from "react-router-dom";
import Icon from "./Icon.jsx";
import { useStore } from "../store.jsx";

export default function Navbar() {
  const { count } = useStore();
  return (
    <header className="navbar">
      <Link to="/" className="logo"><Icon name="leaf" size={26} /> Plantora</Link>
      <nav className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/catalogue">Catalogue</NavLink>
        <NavLink to="/cart">Cart{count > 0 && <span className="pill">{count}</span>}</NavLink>
        <NavLink to="/account">Account</NavLink>
      </nav>
    </header>
  );
}