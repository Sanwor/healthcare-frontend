import { useEffect, useState } from "react";
import { api } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (date) query.set("date", date);
    if (status) query.set("status", status);

    setLoading(true);
    api(`/api/appointments?${query}`)
      .then((data) => {
        setAppointments(data);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, date, status]);

  return (
    <div>
      <h1>My Appointments</h1>

      <div className="filters">
        <input
          className="input"
          placeholder="Search by patient name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          className="input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Cancelled</option>
          <option>Completed</option>
        </select>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && appointments.length === 0 && <p>No appointments found.</p>}

      {appointments.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>#{a.id}</td>
                  <td>
                    {a.patient_name}
                    <br />
                    <small className="muted">{a.email}</small>
                  </td>
                  <td>{a.doctor}</td>
                  <td>{a.specialization}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}