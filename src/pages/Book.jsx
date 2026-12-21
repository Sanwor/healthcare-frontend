import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api.js";

const emptyForm = {
  patient_name: "",
  email: "",
  phone: "",
  department: "",
  doctor_id: "",
  appointment_date: "",
  appointment_time: "",
  reason: "",
};

// Label + input + error message, written once and reused for every field
function Field({ label, error, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <small className="error">{error}</small>}
    </label>
  );
}

export default function Book() {
  const [params] = useSearchParams();
  const preselected = params.get("doctor");

  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    api("/api/doctors")
      .then((list) => {
        const available = list.filter((d) => d.availability === "available");
        setDoctors(available);
        const chosen = available.find((d) => String(d.id) === preselected);
        if (chosen) {
          setForm((f) => ({
            ...f,
            department: chosen.specialization,
            doctor_id: String(chosen.id),
          }));
        }
      })
      .catch((err) => setMessage(err.message));
  }, [preselected]);

  const departments = [...new Set(doctors.map((d) => d.specialization))];
  const departmentDoctors = doctors.filter((d) => d.specialization === form.department);
  const selectedDoctor = doctors.find((d) => String(d.id) === form.doctor_id);
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => {
      const next = { ...f, [name]: value };
      if (name === "department") {
        next.doctor_id = "";
        next.appointment_time = "";
      }
      if (name === "doctor_id") next.appointment_time = "";
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setMessage("");
    try {
      const created = await api("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setConfirmation(created);
      setForm(emptyForm);
    } catch (err) {
      setFieldErrors(err.details || {});
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="card">
        <h1>✅ Appointment booked</h1>
        <p>
          Thank you, <strong>{confirmation.patient_name}</strong>. Your appointment is
          registered with status <strong>{confirmation.status}</strong>.
        </p>
        <ul>
          <li>Appointment ID: #{confirmation.id}</li>
          <li>Doctor: {confirmation.doctor} ({confirmation.specialization})</li>
          <li>Date: {confirmation.date}</li>
          <li>Time: {confirmation.time}</li>
          <li>Reason: {confirmation.reason}</li>
        </ul>
        <div className="actions">
          <Link className="btn" to="/appointments">View my appointments</Link>
          <button className="btn" onClick={() => setConfirmation(null)}>Book another</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1>Book an Appointment</h1>
      {message && <p className="error">{message}</p>}

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <Field label="Patient name" error={fieldErrors.patient_name}>
          <input name="patient_name" value={form.patient_name} onChange={handleChange} />
        </Field>

        <Field label="Email address" error={fieldErrors.email}>
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </Field>

        <Field label="Phone number" error={fieldErrors.phone}>
          <input name="phone" value={form.phone} onChange={handleChange} />
        </Field>

        <Field label="Department">
          <select name="department" value={form.department} onChange={handleChange}>
            <option value="">Select a department</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </Field>

        <Field label="Doctor" error={fieldErrors.doctor_id}>
          <select
            name="doctor_id"
            value={form.doctor_id}
            onChange={handleChange}
            disabled={!form.department}
          >
            <option value="">Select a doctor</option>
            {departmentDoctors.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          {selectedDoctor && (
            <small className="muted">
              Works on: {selectedDoctor.available_days.join(", ")} · Fee: Rs.{" "}
              {selectedDoctor.consultation_fee}
            </small>
          )}
        </Field>

        <Field label="Appointment date" error={fieldErrors.appointment_date}>
          <input
            name="appointment_date"
            type="date"
            min={today}
            value={form.appointment_date}
            onChange={handleChange}
          />
        </Field>

        <Field label="Appointment time" error={fieldErrors.appointment_time}>
          <select
            name="appointment_time"
            value={form.appointment_time}
            onChange={handleChange}
            disabled={!selectedDoctor}
          >
            <option value="">Select a time</option>
            {selectedDoctor?.time_slots.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>

        <Field label="Reason for appointment" error={fieldErrors.reason}>
          <textarea name="reason" rows="3" value={form.reason} onChange={handleChange} />
        </Field>

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Booking..." : "Book appointment"}
        </button>
      </form>
    </div>
  );
}