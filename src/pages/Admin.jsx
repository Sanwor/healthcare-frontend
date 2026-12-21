import { useEffect, useState } from "react";
import { api } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

const STATUSES = ["Pending", "Confirmed", "Cancelled", "Completed"];

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    Promise.all([api("/api/stats"), api("/api/appointments"), api("/api/doctors")])
      .then(([s, a, d]) => {
        setStats(s);
        setAppointments(a);
        setDoctors(d);
      })
      .catch((err) => setError(err.message));
  }, [reloadKey]);

  async function updateStatus(id, status) {
    setError("");
    try {
      await api(`/api/appointments/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setReloadKey((k) => k + 1); // fetch everything again
    } catch (err) {
      setError(err.message);
    }
  }

  if (!stats) return error ? <p className="error">{error}</p> : <p>Loading...</p>;

  const cards = [
    ["Doctors", stats.total_doctors],
    ["Appointments", stats.total_appointments],
    ["Pending", stats.Pending],
    ["Confirmed", stats.Confirmed],
    ["Cancelled", stats.Cancelled],
    ["Completed", stats.Completed],
  ];

  // Newest bookings first
  const newestFirst = [...appointments].sort((a, b) => b.id - a.id);
  const rows = showAll ? newestFirst : newestFirst.slice(0, 5);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      {error && <p className="error">{error}</p>}

      <div className="stats">
        {cards.map(([label, value]) => (
          <div className="card stat" key={label}>
            <div className="stat-number">{value}</div>
            <div className="muted">{label}</div>
          </div>
        ))}
      </div>

      <h2>{showAll ? "All appointments" : "Recent appointments"}</h2>
      {rows.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Change status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => (
                <tr key={a.id}>
                  <td>#{a.id}</td>
                  <td>{a.patient_name}</td>
                  <td>{a.doctor}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td>
                    <select value={a.status} onChange={(e) => updateStatus(a.id, e.target.value)}>
                      {STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {appointments.length > 5 && (
        <p>
          <button className="btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show recent only" : "Show all appointments"}
          </button>
        </p>
      )}

      <h2>Doctor availability</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Days</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
                <td>{d.available_days.join(", ")}</td>
                <td>
                  <span className={d.availability === "available" ? "badge ok" : "badge off"}>
                    {d.availability === "available" ? "Available" : "Unavailable"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}