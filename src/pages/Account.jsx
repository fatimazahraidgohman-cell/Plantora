import { useState } from "react";
import PlantArt from "../components/PlantArt.jsx";
import { money } from "../data.js";
import { useStore } from "../store.jsx";

export default function Account() {
  const { profile, setProfile, orders } = useStore();
  const [tab, setTab] = useState("account");
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(profile);
  const val = (k) => form[k] || "";
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const save = () => { setProfile({ ...profile, name: form.name, email: form.email, phone: form.phone, address: form.address, city: form.city }); setEdit(false); };
  const toggle = (k) => setProfile({ ...profile, [k]: !profile[k] });

  return (
    <div className="catalogue">
      <aside className="sidebar">
        <button className={"cat" + (tab === "account" ? " active" : "")} onClick={() => setTab("account")}>My Account</button>
        <button className={"cat" + (tab === "orders" ? " active" : "")} onClick={() => setTab("orders")}>Order History</button>
      </aside>
      <section className="results">
        {tab === "account" ? (
          <>
            <h1>My Account</h1>
            <div className="profile">
              <div className="avatar"><PlantArt shape="broad" color="#3d7a4a" size={80} /></div>
              {edit ? (
                <div className="form">
                  <input placeholder="Full name" value={val("name")} onChange={upd("name")} />
                  <input placeholder="Email" value={val("email")} onChange={upd("email")} />
                  <input placeholder="Phone" value={val("phone")} onChange={upd("phone")} />
                  <input placeholder="Address" value={val("address")} onChange={upd("address")} />
                  <input placeholder="City" value={val("city")} onChange={upd("city")} />
                  <button className="btn" onClick={save}>Save</button>
                </div>
              ) : (
                <div>
                  <h3>Hello, {profile.name}!</h3>
                  <p className="muted">{profile.email}</p>
                  <p className="muted">{profile.phone || "No phone yet"}</p>
                  <p className="muted">{profile.address ? `${profile.address}, ${profile.city || ""}` : "No delivery address yet"}</p>
                  <button className="btn ghost" style={{ marginTop: 8 }} onClick={() => { setForm(profile); setEdit(true); }}>Edit Profile</button>
                </div>
              )}
            </div>
            <h3>Account Settings</h3>
            {[["notif", "Email Notifications"], ["marketing", "Marketing Updates"]].map(([k, label]) => (
              <label key={k} className="switch-row">{label}
                <input type="checkbox" checked={profile[k]} onChange={() => toggle(k)} />
              </label>
            ))}
          </>
        ) : (
          <>
            <h1>Order History</h1>
            {orders.length === 0 ? <p className="muted">No orders yet.</p> : orders.map((o) => (
              <div key={o.id} className="order"><span>{o.date}</span><span>{o.items} item(s)</span><b>{money(o.total)}</b>
              </div>
            ))}
          </>
        )}
      </section>
    </div>
  );
}
