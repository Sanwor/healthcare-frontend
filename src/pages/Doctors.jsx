import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import DoctorCard from "../components/DoctorCard.jsx";

export default function Doctors() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("specialization") || "");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    api(`/api/doctors?specialization=${encodeURIComponent(search)}`)
      .then((data) => {
        setDoctors(data);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div>
      <h1>Our Doctors</h1>
      <input
        className="input"
        placeholder="Search by specialization (e.g. cardio)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && doctors.length === 0 && <p>No doctors match your search.</p>}

      <div className="grid">
        {doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </div>
    </div>
  );
}