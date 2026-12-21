import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const available = doctor.availability === "available";

  return (
    <div className="card">
      <h3>{doctor.name}</h3>
      <p className="muted">
        {doctor.specialization} · {doctor.experience} years experience
      </p>
      <p>Consultation fee: Rs. {doctor.consultation_fee}</p>
      <span className={available ? "badge ok" : "badge off"}>
        {available ? "Available" : "Unavailable"}
      </span>
      <div className="actions">
        <Link to={`/doctors/${doctor.id}`}>View profile</Link>
        {available && (
          <Link className="btn" to={`/book?doctor=${doctor.id}`}>
            Book
          </Link>
        )}
      </div>
    </div>
  );
}