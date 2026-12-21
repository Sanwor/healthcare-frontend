import { Link } from "react-router-dom";

const services = [
  { title: "Cardiology", text: "Heart checkups, ECG and long-term care." },
  { title: "Dermatology", text: "Skin, hair and allergy treatment." },
  { title: "Pediatrics", text: "Gentle healthcare for infants and children." },
  { title: "Orthopedics", text: "Bone, joint and sports injury care." },
];

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Caring for you, every day</h1>
        <p>Find a doctor and book your appointment online in minutes.</p>
        <Link className="btn" to="/book">Book an appointment</Link>
      </section>

      <h2>Our services</h2>
      <div className="grid">
        {services.map((s) => (
          <div className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}