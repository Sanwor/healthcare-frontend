import { useEffect, useState } from "react";

function DoctorCard({ doctor }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12, margin: 8, borderRadius: 8 }}>
      <h3>{doctor.name}</h3>
      <p>
        {doctor.specialization} · {doctor.experience} years
      </p>
      <p>Fee: Rs. {doctor.consultation_fee}</p>
    </div>
  );
}

export default function App() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/doctors")
      .then((res) => {
        if (!res.ok) throw new Error("Server returned " + res.status);
        return res.json();
      })
      .then((data) => setDoctors(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Doctors</h1>
      {doctors.map((d) => (
        <DoctorCard key={d.id} doctor={d} />
      ))}
    </div>
  );
}