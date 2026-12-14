import { Link } from "react-router-dom";
import { useState } from "react";
import PlantArt from "../components/PlantArt.jsx";
import Icon from "../components/Icon.jsx";
import { PRODUCTS, money } from "../data.js";
import { useStore } from "../store.jsx";

function validate(f) {
  const e = {};
  if (f.name.trim().length < 3) e.name = "Enter your full name";
  if (!/^(\+212|0)[5-7]\d{8}$/.test(f.phone.replace(/\s/g, ""))) e.phone = "Invalid phone (ex: 0612345678)";
  if (f.address.trim().length < 6) e.address = "Enter your full address";
  if (f.city.trim().length < 2) e.city = "Enter your city";
  if (!/^\d{16}$/.test(f.card.replace(/\s/g, ""))) e.card = "Card number must have 16 digits";
  const m = f.expiry.match(/^(\d{2})\/(\d{2})$/);
  if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) e.expiry = "Use format MM/YY";
  else if (new Date(2000 + Number(m[2]), Number(m[1]), 0, 23, 59) < new Date()) e.expiry = "Card expired";
  if (!/^\d{3}$/.test(f.cvv)) e.cvv = "CVV must be 3 digits";
  return e;
}

export default function Cart() {
  const { cart, setQty, remove, clear, setOrders, profile, setProfile } = useStore();
  const [done, setDone] = useState(false);
  const [err, setErr] = useState({});
  const [f, setF] = useState({
    name: profile.name === "Plantora Lover" ? "" : profile.name || "",
    phone: profile.phone || "", address: profile.address || "", city: profile.city || "",
    card: "", expiry: "", cvv: "",
  });

  const items = cart.map((i) => ({ ...PRODUCTS.find((p) => p.id === i.id), qty: i.qty }));
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = 0;

  const set = (k, v) => {
    if (k === "card") v = v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    if (k === "expiry") { v = v.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); }
    if (k === "cvv") v = v.replace(/\D/g, "").slice(0, 3);
    setF({ ...f, [k]: v });
  };

  const submit = (e) => {
    e.preventDefault();
    const er = validate(f);
    setErr(er);
    if (Object.keys(er).length) return;
    setOrders((o) => [{ id: Date.now(), date: new Date().toLocaleDateString(), total: subtotal + shipping, items: items.reduce((s, i) => s + i.qty, 0), city: f.city }, ...o]);
    setProfile({ ...profile, name: f.name, phone: f.phone, address: f.address, city: f.city }); 
    clear();
    setDone(true);
  };

  const field = (k, label, props = {}, wide = false) => (
    <label className={"fld" + (wide ? " wide" : "")}>{label}
      <input value={f[k]} onChange={(e) => set(k, e.target.value)} {...props} />
      {err[k] && <small className="err">{err[k]}</small>}
    </label>
  );

  if (done) return <div className="page center"><h1>Thank you!</h1><p className="muted">Your order has been confirmed. It is saved in your account.</p><Link to="/catalogue" className="btn">Continue shopping</Link></div>;
  if (!items.length) return <div className="page center"><h1>Your cart is empty</h1><Link to="/catalogue" className="btn">Browse plants</Link></div>;

  return (
    <div className="page">
      <h1>Your Cart</h1>
      <form className="cart" onSubmit={submit} noValidate>
        <div className="cart-left">
          <table>
            <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th><th></th></tr></thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id}>
                  <td className="prod">
                    <span className="mini">{i.image ? <img className="photo" src={i.image} alt="" width="46" height="46" /> : <PlantArt shape={i.shape} color={i.color} size={46} />}</span>{i.name}
                  </td>
                  <td>{money(i.price)}</td>
                  <td><div className="qty"><button type="button" onClick={() => setQty(i.id, i.qty - 1)}>−</button><span>{i.qty}</span><button type="button" onClick={() => setQty(i.id, i.qty + 1)}>+</button></div></td>
                  <td>{money(i.price * i.qty)}</td>
                  <td><button type="button" className="icon-btn" aria-label="Remove" onClick={() => remove(i.id)}><Icon name="trash" size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="checkout">
            <h3>Delivery information</h3>
            <div className="fields">
              {field("name", "Full name", { placeholder: "Your name" })}
              {field("phone", "Phone", { placeholder: "06 12 34 56 78", inputMode: "tel" })}
              {field("address", "Address", { placeholder: "Street, number, neighborhood" }, true)}
              {field("city", "City", { placeholder: "Agadir" })}
            </div>
            <h3 style={{ marginTop: 24 }}>Payment</h3>
            <div className="fields">
              {field("card", "Card number", { placeholder: "1234 5678 9012 3456", inputMode: "numeric", autoComplete: "off" }, true)}
              {field("expiry", "Expiry date", { placeholder: "MM/YY", inputMode: "numeric", autoComplete: "off" })}
              {field("cvv", "CVV", { placeholder: "123", inputMode: "numeric", autoComplete: "off" })}
            </div>
            <p className="note">Demo only: no real payment is made and the card number is never saved.</p>
          </div>
        </div>

        <aside className="summary">
          <div className="line"><span>Subtotal</span><b>{money(subtotal)}</b></div>
          <div className="line"><span>Shipping</span><b>Free</b></div>
          <div className="line total"><span>Total</span><b>{money(subtotal + shipping)}</b></div>
          <button type="submit" className="btn full">Validate Order</button>
        </aside>
      </form>
    </div>
  );
}
