import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api.js";

export default function DoctorDetails() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/api/doctors/${id}`)
      .then(setDoctor)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!doctor) return <p>Loading...</p>;

  const available = doctor.availability === "available";

  return (
    <div className="card">
      <h1>{doctor.name}</h1>
      <p className="muted">
        {doctor.specialization} · {doctor.experience} years experience
      </p>
      <p>Consultation fee: Rs. {doctor.consultation_fee}</p>

      <h3>Available days</h3>
      <div>
        {doctor.available_days.map((day) => (
          <span className="chip" key={day}>{day}</span>
        ))}
      </div>

      <h3>Time slots</h3>
      <div>
        {doctor.time_slots.map((slot) => (
          <span className="chip" key={slot}>{slot}</span>
        ))}
      </div>

      <div className="actions">
        <Link to="/doctors">← All doctors</Link>
        {available ? (
          <Link className="btn" to={`/book?doctor=${doctor.id}`}>Book appointment</Link>
        ) : (
          <span className="badge off">Currently unavailable</span>
        )}
      </div>
    </div>
  );
}