import React, { useState } from "react";

function Header() {
  return (
    <header style={{padding: "10px 0"}}>
      <h2>Bu Header komponenti</h2>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{padding: "10px 0", marginTop: "20px"}}>
    </footer>
  );
}

function Salom({ name }) {
  return <p>Salom, {name}!</p>;
}

export default function App() {
  const [matn, setMatn] = useState("salom");

  const [items] = useState([
    { id: 1, title: "React" },
    { id: 2, title: "JSX" },
    { id: 3, title: "Props" },
  ]);

  const toggleMatn = () => {
    setMatn((old) => (old === "salom" ? "hayr" : "salom"));
  };

  return (
    <div>

      <h1>React ga xush kelibsiz!</h1>

      <Header />

      <section style={{ marginTop: 20 }}>
        <h3>Props orqali salomlar:</h3>
        <Salom name="Ali" />
        <Salom name="Laylo" />
        <Salom name="Otabek" />
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>useState bilan matn almashtirish:</h3>
        <p>Joriy matn: <strong>{matn}</strong></p>
        <button onClick={toggleMatn}>Matnni almashtirish</button>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>Obyektlar ro'yxati (map):</h3>
        <ul>
          {items.map((it) => (
            <li key={it.id}>
              {it.id}. {it.title}
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </div>
  );
}