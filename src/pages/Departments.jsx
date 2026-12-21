import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/departments")
      .then(setDepartments)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h1>Departments</h1>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {departments.map((name) => (
          <Link
            key={name}
            className="card dept"
            to={`/doctors?specialization=${encodeURIComponent(name)}`}
          >
            <h3>{name}</h3>
            <p className="muted">View doctors →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}