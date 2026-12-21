import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Doctors from "./pages/Doctors.jsx";
import DoctorDetails from "./pages/DoctorDetails.jsx";
import Departments from "./pages/Departments.jsx";
import Book from "./pages/Book.jsx";
import MyAppointments from "./pages/MyAppointments.jsx";

const links = [
  ["/", "Home"],
  ["/doctors", "Doctors"],
  ["/departments", "Departments"],
  ["/book", "Book Appointment"],
  ["/appointments", "My Appointments"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function App() {
  return (
    <>
      <header className="header">
        <div className="brand">
          <span className="logo">+</span> CareWell Hospital
        </div>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<DoctorDetails />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/book" element={<Book />} />
          <Route path="/appointments" element={<MyAppointments />} />
          <Route path="/about" element={<p>About page coming in 6C.</p>} />
          <Route path="/contact" element={<p>Contact page coming in 6C.</p>} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>

      <footer className="footer">CareWell Hospital · Fictional demo project</footer>
    </>
  );
}